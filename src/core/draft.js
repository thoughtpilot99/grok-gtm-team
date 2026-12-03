// Drafts a public reply and a DM for each lead. Uses only the post, the lead's profile, and the operator's own offer/proof.
import { createResponse, extractJson, outputText, tokenUsage } from "./xai.js";

export function draftPrompt(leads, config) {
  const rows = leads.map((l, i) => ({
    n: i + 1,
    post_url: l.post_url,
    author: l.author_name || l.author_handle,
    title: l.title,
    company: l.company,
    posted: l.text,
    need: l.need,
    intent: l.intent,
  }));
  return [
    `Write first-touch drafts for ${config.company}. A human will review and send them. Never send anything.`,
    `What ${config.company} sells: ${config.offer}`,
    config.proof.length ? `Proof you may use (and nothing else): ${config.proof.join("; ")}` : `No proof points were supplied. Do not claim results, numbers, clients or case studies.`,
    config.voice ? `Voice: ${config.voice}` : "",
    ``,
    `For each lead write:`,
    `1. "reply": a public reply to their post, under 240 characters. Lead with something genuinely useful for their exact need (a tip, a question that sharpens their choice, or a fair shortlist criterion). Do not pitch in public unless they explicitly asked for vendors, and even then mention ${config.company} at most once, plainly.`,
    `2. "dm": a short direct message, under 400 characters. Reference their post in plain words, offer one specific useful thing, one soft ask. No fake familiarity, no invented mutuals, no "saw you were looking at".`,
    `Rules: no em dashes, no hashtags, no emojis, no exclamation marks. Never invent facts about them or about ${config.company}.`,
    ``,
    `Leads:`,
    JSON.stringify(rows, null, 1),
    ``,
    `Return ONLY a JSON array: [{"n":1,"reply":"...","dm":"..."}]`,
  ]
    .filter((l) => l !== "")
    .join("\n");
}

const EM_DASH = /\s*[—–]\s*/g;

export async function draftReplies(leads, config, { apiKey, fetchImpl }) {
  if (!leads.length) return { drafts: [], usage: { input: 0, output: 0 } };
  const resp = await createResponse({
    apiKey,
    fetchImpl,
    body: { model: config.draft_model, input: [{ role: "user", content: draftPrompt(leads, config) }] },
  });
  const parsed = extractJson(outputText(resp));
  const arr = Array.isArray(parsed) ? parsed : [];
  const drafts = leads.map((_, i) => {
    const d = arr.find((x) => Number(x?.n) === i + 1) ?? {};
    return {
      reply: typeof d.reply === "string" ? d.reply.replace(EM_DASH, ", ").trim() : null,
      dm: typeof d.dm === "string" ? d.dm.replace(EM_DASH, ", ").trim() : null,
    };
  });
  return { drafts, usage: tokenUsage(resp) };
}
