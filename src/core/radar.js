// The whole run: search X per intent -> verify every link was really retrieved -> score -> dedupe -> cap -> draft.
import { buildMissions, missionPrompt } from "./queries.js";
import {
  X_SEARCH_USD_PER_POST,
  citedUrls,
  createResponse,
  extractJson,
  outputText,
  postId,
  tokenCostUsd,
  tokenUsage,
  toolCalls,
} from "./xai.js";
import { scoreLead } from "./score.js";
import { draftReplies } from "./draft.js";

/** Run one intent search against Grok's x_search tool. */
export async function huntMission(mission, config, { apiKey, fetchImpl }) {
  const tool = { type: "x_search", from_date: mission.from_date, to_date: mission.to_date };
  if (config.exclude_handles.length) tool.excluded_x_handles = config.exclude_handles;
  const resp = await createResponse({
    apiKey,
    fetchImpl,
    body: { model: config.model, input: [{ role: "user", content: missionPrompt(mission, config) }], tools: [tool] },
  });

  const cited = citedUrls(resp);
  const citedIds = new Set(cited.map(postId).filter(Boolean));
  const parsed = extractJson(outputText(resp));
  const rows = Array.isArray(parsed) ? parsed : [];
  const candidates = rows
    .filter((r) => r && typeof r === "object")
    .map((r) => {
      const id = postId(r.post_url);
      return {
        ...r,
        intent: mission.intent,
        post_id: id,
        post_url: id ? `https://x.com/${String(r.author_handle ?? "i").replace(/^@/, "")}/status/${id}` : r.post_url,
        // If the API returned citations, every lead must be one of them. If it returned none at all, we can't check: flag, don't drop.
        verified: citedIds.size ? citedIds.has(id) : null,
      };
    });
  return {
    intent: mission.intent,
    candidates,
    parsed_ok: Array.isArray(parsed),
    cited_posts: citedIds.size,
    tool_calls: toolCalls(resp),
    usage: tokenUsage(resp),
  };
}

/**
 * @param {object} opts
 * @param {object} opts.config normalized config
 * @param {string} opts.apiKey
 * @param {(id:string)=>boolean} [opts.isNew] return false for posts already surfaced
 * @param {boolean} [opts.drafts=true]
 * @param {number} [opts.draftTop] how many leads get drafts (default: all kept)
 */
export async function runRadar({ config, apiKey, now = new Date(), isNew = () => true, drafts = true, draftTop, fetchImpl = fetch, onProgress = () => {} }) {
  const missions = buildMissions(config, now);
  onProgress(`Searching X for ${missions.length} intents: ${missions.map((m) => m.intent).join(", ")}`);
  const settled = await Promise.allSettled(missions.map((m) => huntMission(m, config, { apiKey, fetchImpl })));

  const results = [];
  const errors = [];
  settled.forEach((s, i) => {
    if (s.status === "fulfilled") results.push(s.value);
    else errors.push({ intent: missions[i].intent, error: s.reason?.message ?? String(s.reason) });
  });
  if (!results.length) throw new Error(`Every search failed:\n${errors.map((e) => `- ${e.intent}: ${e.error}`).join("\n")}`);

  // Merge across intents; one post can show up under two intents, keep the stronger one.
  const byPost = new Map();
  const dropped = [];
  for (const r of results) {
    for (const c of r.candidates) {
      const verdict = scoreLead(c, config, now);
      if (!verdict.keep) {
        dropped.push({ post_url: c.post_url, author_handle: c.author_handle, intent: c.intent, reason: verdict.reason });
        continue;
      }
      const lead = { ...c, score: verdict.score, tier: verdict.tier, reasons: verdict.reasons };
      const prev = byPost.get(c.post_id);
      if (!prev || prev.score < lead.score) byPost.set(c.post_id, lead);
    }
  }

  const ranked = [...byPost.values()].sort((a, b) => b.score - a.score || Date.parse(b.posted_at ?? 0) - Date.parse(a.posted_at ?? 0));
  // One lead per author: the strongest post wins.
  const seenAuthors = new Set();
  const perAuthor = ranked.filter((l) => {
    const k = String(l.author_handle ?? "").toLowerCase();
    if (seenAuthors.has(k)) return false;
    seenAuthors.add(k);
    return true;
  });
  const fresh = perAuthor.filter((l) => isNew(l.post_id));
  const leads = fresh.slice(0, config.max_leads).map((l, i) => ({ ...l, rank: i + 1 }));

  let draftUsage = { input: 0, output: 0 };
  if (drafts && leads.length) {
    const n = Math.min(draftTop ?? leads.length, leads.length);
    onProgress(`Drafting replies for the top ${n}`);
    try {
      const out = await draftReplies(leads.slice(0, n), config, { apiKey, fetchImpl });
      out.drafts.forEach((d, i) => Object.assign(leads[i], d));
      draftUsage = out.usage;
    } catch (err) {
      errors.push({ intent: "drafts", error: err.message });
    }
  }

  const searchUsage = results.reduce((a, r) => ({ input: a.input + r.usage.input, output: a.output + r.usage.output }), { input: 0, output: 0 });
  const citedPosts = results.reduce((a, r) => a + r.cited_posts, 0);
  const cost = {
    search_tokens_usd: tokenCostUsd(config.model, searchUsage),
    draft_tokens_usd: tokenCostUsd(config.draft_model, draftUsage),
    // Lower bound: xAI bills every post x_search returns; we only see the ones it cited.
    x_posts_usd_min: citedPosts * X_SEARCH_USD_PER_POST,
  };
  cost.total_usd_est = cost.search_tokens_usd + cost.draft_tokens_usd + cost.x_posts_usd_min;

  return {
    ran_at: now.toISOString(),
    company: config.company,
    window: { since: missions[0]?.since, lookback_hours: config.lookback_hours },
    leads,
    stats: {
      intents: results.map((r) => ({ intent: r.intent, candidates: r.candidates.length, cited_posts: r.cited_posts, tool_calls: r.tool_calls, parsed_ok: r.parsed_ok })),
      candidates: results.reduce((a, r) => a + r.candidates.length, 0),
      qualified: perAuthor.length,
      already_seen: perAuthor.length - fresh.length,
      dropped: dropped.length,
      unverified: leads.filter((l) => l.verified === null).length,
    },
    dropped,
    errors,
    usage: { search: searchUsage, drafts: draftUsage },
    cost,
  };
}
