// Day 1 of the GTM Handler: read a company's website (and X account) and write its GTM Playbook.
// Proof is only kept when Grok actually retrieved the page it came from. Signals must come from the catalog.
import { createResponse, citedUrls, extractJson, outputText, tokenUsage } from "../core/xai.js";
import { SIGNALS, pickSignals } from "../catalog/signals.js";

const EM_DASH = /\s*[—–]\s*/g;

/** "https://www.Frontal.so/x?y" -> "frontal.so". Null for anything that is not a web URL. */
export function hostOf(url) {
  try {
    const u = new URL(/^https?:\/\//i.test(url) ? url : `https://${url}`);
    return u.hostname.toLowerCase().replace(/^www\./, "");
  } catch {
    return null;
  }
}

/** Comparable form of a URL: host + path, no protocol, www, query, hash or trailing slash. */
export function normUrl(url) {
  try {
    const u = new URL(/^https?:\/\//i.test(url) ? url : `https://${url}`);
    return `${u.hostname.toLowerCase().replace(/^www\./, "")}${u.pathname.replace(/\/+$/, "")}`;
  } catch {
    return null;
  }
}

export function normalizeWebsite(input) {
  const raw = String(input ?? "").trim();
  if (!raw) throw new Error("A website URL is required.");
  const host = hostOf(raw);
  if (!host || !host.includes(".")) throw new Error(`"${raw}" does not look like a website.`);
  return `https://${host}`;
}

export function normalizeHandle(input) {
  const h = String(input ?? "").trim().replace(/^https?:\/\/(www\.)?(x|twitter)\.com\//i, "").replace(/^@/, "").split(/[/?#]/)[0];
  return /^[A-Za-z0-9_]{1,15}$/.test(h) ? h : null;
}

export function playbookPrompt({ website, xHandle }) {
  const catalog = SIGNALS.map((s) => `${s.id}: ${s.name}`).join("\n");
  return [
    `You are setting up the go-to-market Playbook for the company at ${website}.`,
    `Use web search to read its website (home, product or services, pricing, customers or case studies, about).`,
    xHandle ? `Use X search to read the last 30 days of posts from @${xHandle} to learn the founder's voice and topics.` : `No X handle was given; leave "voice" short and based on the website copy.`,
    `Then use web search once more to find its closest competitors.`,
    ``,
    `Rules:`,
    `- Only state what the sources say. If something is not on the site, leave it empty. Never invent customers, numbers or results.`,
    `- "proof" is only facts the company itself publishes (client names, results, counts), each with the exact page URL it came from. Copy the claim close to word for word.`,
    `- "category_words" are 2 to 3 word phrases a buyer would type when asking for this on X (e.g. "outbound agency", "Clay expert", "lead gen agency"), not the company's slogans. Prefer the common words over the precise ones.`,
    `- "pains" are the problems in the buyer's own words, 2 to 5 words each, the way they would actually type them on X (e.g. "cold emails going to spam", "outbound not working", "no pipeline"). These are used as X searches, so keep them short and common.`,
    `- "top_signals" are the 10 signals from this list that best predict a buyer for this company, most important first. Use the ids exactly:`,
    catalog,
    `- "exclude_handles": the company's own X accounts and its team's, so we never prospect ourselves. Max 10.`,
    `- No em dashes anywhere.`,
    ``,
    `Return ONLY JSON:`,
    `{"company":"","offer":"one sentence: what they sell and to whom","icp":{"titles":[],"industries":[],"company_size":""},`,
    `"category_words":[],"competitors":[],"pains":[],"proof":[{"claim":"","source_url":""}],"voice":"2-3 sentences on how they write",`,
    `"top_signals":[{"id":"","reason":""}],"exclude_handles":[],"x_handle":""}`,
  ].join("\n");
}

const list = (v, max) => [...new Set((Array.isArray(v) ? v : []).map((s) => String(s ?? "").replace(EM_DASH, ", ").trim()).filter(Boolean))].slice(0, max);
const text = (v, max = 400) => String(v ?? "").replace(EM_DASH, ", ").trim().slice(0, max);

/**
 * Turn Grok's raw JSON into a Playbook we trust.
 * - proof survives only if its URL is on the company's own domain AND (when citations exist) was actually retrieved
 * - signals survive only if they are in the catalog
 */
export function cleanPlaybook(raw, { website, xHandle, cited = [] }) {
  if (!raw || typeof raw !== "object") throw new Error("Grok did not return a Playbook. Try again in a minute.");
  const site = hostOf(website);
  const citedSet = new Set(cited.map(normUrl).filter(Boolean));
  const dropped = [];

  const proof = [];
  for (const p of Array.isArray(raw.proof) ? raw.proof : []) {
    const claim = text(p?.claim, 240);
    const src = String(p?.source_url ?? "");
    if (!claim) continue;
    const host = hostOf(src);
    if (!host || !(host === site || host.endsWith(`.${site}`))) {
      dropped.push({ kind: "proof", item: claim, reason: "source is not the company's own site" });
      continue;
    }
    if (citedSet.size && !citedSet.has(normUrl(src))) {
      dropped.push({ kind: "proof", item: claim, reason: "source page was not actually retrieved" });
      continue;
    }
    proof.push({ claim, source_url: src, verified: citedSet.size ? true : null });
  }

  const rawSignals = Array.isArray(raw.top_signals) ? raw.top_signals : [];
  const { kept, unknown } = pickSignals(rawSignals.map((s) => (typeof s === "string" ? s : s?.id)));
  for (const id of unknown) dropped.push({ kind: "signal", item: id, reason: "not in the signal catalog" });
  const reasonFor = (id) => text(rawSignals.find((s) => (typeof s === "string" ? s : s?.id)?.toLowerCase?.() === id)?.reason, 200);
  const top_signals = kept.map((id) => ({ id, reason: reasonFor(id) }));

  const playbook = {
    company: text(raw.company, 80),
    website,
    offer: text(raw.offer, 300),
    icp: {
      titles: list(raw.icp?.titles, 8),
      industries: list(raw.icp?.industries, 8),
      company_size: text(raw.icp?.company_size, 80),
    },
    category_words: list(raw.category_words, 8),
    competitors: list(raw.competitors, 6),
    pains: list(raw.pains, 6),
    proof: proof.slice(0, 8),
    voice: text(raw.voice, 500),
    top_signals,
    exclude_handles: list([...(Array.isArray(raw.exclude_handles) ? raw.exclude_handles : []), xHandle].map(normalizeHandle).filter(Boolean), 10),
    x_handle: xHandle || normalizeHandle(raw.x_handle) || "",
  };

  const errors = [];
  if (!playbook.company) errors.push("company name");
  if (!playbook.offer) errors.push("what they sell");
  if (!playbook.category_words.length) errors.push("category words");
  if (errors.length) throw new Error(`Could not read enough from ${website} (missing: ${errors.join(", ")}). Is the site public?`);
  return { playbook, dropped };
}

export async function buildPlaybook({ website, xHandle, apiKey, model = "grok-4.3", fetchImpl = fetch }) {
  const site = normalizeWebsite(website);
  const handle = xHandle ? normalizeHandle(xHandle) : null;
  if (xHandle && !handle) throw new Error(`"${xHandle}" is not a valid X handle.`);
  const tools = [{ type: "web_search" }];
  if (handle) tools.push({ type: "x_search", allowed_x_handles: [handle] });
  const resp = await createResponse({
    apiKey,
    fetchImpl,
    body: { model, input: [{ role: "user", content: playbookPrompt({ website: site, xHandle: handle }) }], tools },
  });
  const cited = citedUrls(resp);
  const { playbook, dropped } = cleanPlaybook(extractJson(outputText(resp)), { website: site, xHandle: handle, cited });
  return { playbook, dropped, cited: cited.length, web_searches: webSearchCalls(resp), usage: tokenUsage(resp) };
}

/** Web search calls, if the API reports them (billed at $5 per 1,000). */
export function webSearchCalls(resp) {
  const u = resp?.usage?.server_side_tool_usage_details ?? resp?.usage?.server_side_tool_usage;
  if (u && typeof u === "object") {
    const n = Object.entries(u).filter(([k]) => /web_search/i.test(k)).reduce((s, [, v]) => s + (Number(v) || 0), 0);
    if (n) return n;
  }
  return (resp?.output ?? []).filter((i) => /web_search/i.test(i.type ?? "") || /web_search/i.test(i.name ?? "")).length;
}
