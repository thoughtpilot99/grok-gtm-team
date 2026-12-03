// Renders a run as a markdown digest, a Clay-ready CSV, and the Grok routine prompt.
import { INTENT_LABELS, buildSearchQueries } from "./queries.js";

export const QUIET_LINE = "No new hand-raisers since the last digest.";

const usd = (n) => `$${n.toFixed(n < 1 ? 3 : 2)}`;

export function toMarkdown(run) {
  if (!run.leads.length) {
    return `${QUIET_LINE}\n\n_${run.stats.candidates} posts checked, ${run.stats.dropped} dropped, ${run.stats.already_seen} already surfaced. Est. cost ${usd(run.cost.total_usd_est)}._\n`;
  }
  const lines = [
    `# Hand-Raiser Radar: ${run.company}`,
    `${run.leads.length} new buyers raising their hand on X in the last ${run.window.lookback_hours}h. Drafts only, a human sends.`,
    "",
  ];
  for (const l of run.leads) {
    lines.push(`## ${l.rank}. ${l.author_name ?? l.author_handle} (@${l.author_handle}) · Tier ${l.tier} · ${l.score}/100`);
    lines.push(`**${[l.title, l.company].filter(Boolean).join(", ") || "Title/company unknown"}** · ${INTENT_LABELS[l.intent] ?? l.intent}${l.verified === null ? " · ⚠ link not verified" : ""}`);
    lines.push("");
    lines.push(`> ${String(l.text ?? "").replace(/\n+/g, " ").trim()}`);
    lines.push("");
    if (l.need) lines.push(`**Need:** ${l.need}`);
    lines.push(`**Post:** ${l.post_url}`);
    lines.push(`**Why ranked:** ${l.reasons.join(", ")}`);
    if (l.reply) lines.push(`\n**Public reply (draft):**\n${l.reply}`);
    if (l.dm) lines.push(`\n**DM (draft):**\n${l.dm}`);
    lines.push("");
  }
  lines.push("---");
  lines.push(
    `_${run.stats.candidates} posts checked → ${run.stats.qualified} qualified → ${run.leads.length} new. Est. cost ${usd(run.cost.total_usd_est)} (tokens ${usd(run.cost.search_tokens_usd + run.cost.draft_tokens_usd)} + X posts ≥${usd(run.cost.x_posts_usd_min)})._`,
  );
  if (run.errors.length) lines.push(`_Errors: ${run.errors.map((e) => `${e.intent}: ${e.error}`).join("; ")}_`);
  return lines.join("\n") + "\n";
}

const CSV_COLS = ["rank", "tier", "score", "intent", "author_name", "author_handle", "x_profile_url", "title", "company", "posted_at", "post_url", "text", "need", "competitor", "reply", "dm", "verified"];

function csvCell(v) {
  if (v === null || v === undefined) return "";
  const s = String(v);
  return /[",\n\r]/.test(s) ? `"${s.replace(/"/g, '""')}"` : s;
}

/** Columns map straight onto a Clay table: enrich on x_profile_url / author_name + company. */
export function toCsv(leads) {
  const rows = leads.map((l) => CSV_COLS.map((c) => csvCell(c === "x_profile_url" ? `https://x.com/${l.author_handle}` : l[c])).join(","));
  return [CSV_COLS.join(","), ...rows].join("\n") + "\n";
}

/** The exact routine to paste into Grok Bot (or a Grok Automation) to run this daily with zero code. */
export function routinePrompt(config) {
  const intents = config.intents.map((i) => `- ${INTENT_LABELS[i]}: ${buildSearchQueries(i, config).join("  |  ")}`);
  return [
    `Every weekday at 8:00 AM, run Hand-Raiser Radar${config.company === "our company" ? "" : ` for ${config.company}`}.`,
    ``,
    `What we sell: ${config.offer}`,
    config.icp.titles.length ? `Ideal buyers: ${config.icp.titles.join(", ")}.` : "",
    ``,
    `1. Search X (Latest) for posts from the last 24 hours with these searches:`,
    ...intents,
    `2. Keep only authors who are buyers with a real need now. Drop vendors selling, job posts, jokes, bots, and anything already solved.`,
    `3. Score each 0-100: intent (ask 40, switch 38, pain 26), +up to 14 for recency, +12 for founder/VP/head-of seniority, +12 for matching our buyer titles, +5 if the company is known.`,
    `4. Skip anyone you surfaced in a previous digest. If nothing new, reply exactly: "No new hand-raisers since the last digest." and stop.`,
    `5. Post the top 8 as a numbered list: name, @handle, title, company, the post quoted, the link, score and why.`,
    `6. For the top 3, find a verified work email with Prospeo or LeadMagic, then draft a helpful public reply (no pitch) and a short DM. Use only facts from the post and from what we sell.`,
    `Never send, post, reply or DM. Drafts only. A human sends.`,
  ]
    .filter((l) => l !== "")
    .join("\n");
}
