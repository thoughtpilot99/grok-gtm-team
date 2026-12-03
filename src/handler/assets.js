// Day-1 assets: a first 3-email sequence and 5 post ideas from what buyers are saying on X this week.
// The sequence uses only Playbook facts. Every post idea must link to an X post Grok actually retrieved.
import { createResponse, citedUrls, extractJson, outputText, postId, tokenUsage, X_SEARCH_USD_PER_POST } from "../core/xai.js";

const EM_DASH = /\s*[—–]\s*/g;
const clean = (v, max = 1200) => String(v ?? "").replace(EM_DASH, ", ").trim().slice(0, max);

const ymd = (d) => d.toISOString().slice(0, 10);

export function sequencePrompt(playbook) {
  return [
    `Write a 3-email cold sequence for ${playbook.company}. A human will review it. Never send.`,
    `What they sell: ${playbook.offer}`,
    `Buyers: ${playbook.icp.titles.join(", ") || "decision makers"}${playbook.icp.industries.length ? ` in ${playbook.icp.industries.join(", ")}` : ""}${playbook.icp.company_size ? `, ${playbook.icp.company_size}` : ""}.`,
    `Their pains, in their words: ${playbook.pains.join("; ") || "not given"}.`,
    playbook.proof.length ? `Proof you may use, and nothing else: ${playbook.proof.map((p) => p.claim).join("; ")}` : `No proof was found. Do not claim any results, numbers or clients.`,
    playbook.top_signals.length ? `Open email 1 from this trigger, as a {{signal}} variable the sender fills in: ${playbook.top_signals[0].id}.` : "",
    ``,
    `Rules (from Frontal's outbound skills):`,
    `- Email 1: under 90 words. A first line about them ({{first_line}}), the problem, one proof point if there is one, one soft question as the ask.`,
    `- Email 2 (day 3): under 70 words. A new angle on the same pain, no "just following up".`,
    `- Email 3 (day 7): under 50 words. A polite close-the-loop.`,
    `- Write for the person's problem, not the product. One ask per email. No hype words, no exclamation marks, no em dashes.`,
    `- Subject lines: 2 to 4 words, lowercase, no clickbait.`,
    `- Use {{first_name}}, {{company}}, {{first_line}} and {{signal}} variables. Invent nothing about the recipient.`,
    ``,
    `Return ONLY JSON: [{"step":1,"day":0,"subject":"","body":""},{"step":2,"day":3,...},{"step":3,"day":7,...}]`,
  ]
    .filter((l) => l !== "")
    .join("\n");
}

export function postsPrompt(playbook, sinceDate) {
  return [
    `Find what buyers of ${playbook.company} are talking about on X since ${sinceDate}.`,
    `Search X for posts about: ${[...playbook.category_words, ...playbook.pains].slice(0, 10).join(", ")}.`,
    `Pick the 5 strongest topics (most replies, real questions, real frustration). Ignore vendors promoting themselves.`,
    `For each, write a post idea ${playbook.company}'s founder could publish, in this voice: ${playbook.voice || "plain and direct"}.`,
    playbook.proof.length ? `Proof they may cite, and nothing else: ${playbook.proof.map((p) => p.claim).join("; ")}` : `No proof is available: do not claim results or numbers.`,
    `Each idea: "topic" (one line), "hook" (the first line of the post, under 120 characters), "angle" (2 sentences on what the post says), "source_posts" (1 to 3 x.com status URLs you actually found).`,
    `No em dashes, no hashtags.`,
    ``,
    `Return ONLY JSON: [{"topic":"","hook":"","angle":"","source_posts":[""]}]`,
  ].join("\n");
}

export async function writeSequence(playbook, { apiKey, model = "grok-4.3", fetchImpl = fetch }) {
  const resp = await createResponse({ apiKey, fetchImpl, body: { model, input: [{ role: "user", content: sequencePrompt(playbook) }] } });
  const parsed = extractJson(outputText(resp));
  const steps = (Array.isArray(parsed) ? parsed : [])
    .filter((s) => s && typeof s === "object" && s.body)
    .slice(0, 3)
    .map((s, i) => ({ step: i + 1, day: Number(s.day ?? [0, 3, 7][i]) || [0, 3, 7][i], subject: clean(s.subject, 80), body: clean(s.body) }));
  if (!steps.length) throw new Error("Grok returned no usable sequence.");
  return { steps, usage: tokenUsage(resp) };
}

export async function findPostIdeas(playbook, { apiKey, model = "grok-4.3", fetchImpl = fetch, now = new Date(), days = 7 }) {
  const since = new Date(now.getTime() - days * 86_400_000);
  const tool = { type: "x_search", from_date: ymd(since), to_date: ymd(new Date(now.getTime() + 86_400_000)) };
  if (playbook.exclude_handles.length) tool.excluded_x_handles = playbook.exclude_handles.slice(0, 20);
  const resp = await createResponse({ apiKey, fetchImpl, body: { model, input: [{ role: "user", content: postsPrompt(playbook, ymd(since)) }], tools: [tool] } });
  const citedIds = new Set(citedUrls(resp).map(postId).filter(Boolean));
  const parsed = extractJson(outputText(resp));
  const ideas = [];
  let dropped = 0;
  for (const p of Array.isArray(parsed) ? parsed : []) {
    if (!p || typeof p !== "object" || !p.hook) continue;
    const sources = (Array.isArray(p.source_posts) ? p.source_posts : []).filter((u) => postId(u));
    // Same rule as the radar: if Grok returned citations, each idea needs at least one source it really retrieved.
    const verifiedSources = citedIds.size ? sources.filter((u) => citedIds.has(postId(u))) : sources;
    if (!verifiedSources.length) {
      dropped++;
      continue;
    }
    ideas.push({ topic: clean(p.topic, 160), hook: clean(p.hook, 160), angle: clean(p.angle, 500), source_posts: verifiedSources.slice(0, 3), verified: citedIds.size ? true : null });
  }
  return { ideas: ideas.slice(0, 5), dropped, cited_posts: citedIds.size, x_posts_usd_min: citedIds.size * X_SEARCH_USD_PER_POST, usage: tokenUsage(resp) };
}
