// Deterministic scoring. Grok finds the posts; this code decides who is worth a first touch.
// Adapted from the tier rubric in thoughtpilot99/sable lib/policy.ts (0-100, three tiers).

const BUYER = /\b(founder|co-?founder|ceo|cro|coo|cmo|chief|vp\b|v\.p\.|vice president|head of|owner|director|gm\b|general manager|partner)\b/i;
const SELLER = /\b(we help|i help|dm me|book a call|link in (my )?bio|our agency|my agency helps|hire us|we build|i build)\b/i;

const INTENT_BASE = { ask: 40, switch: 38, pain: 26 };
const STRENGTH = { high: 12, medium: 6, low: 0 };

export function hoursSince(iso, now = new Date()) {
  const t = Date.parse(iso ?? "");
  if (Number.isNaN(t)) return null;
  return (now.getTime() - t) / 3600_000;
}

export function titleFit(title, targets) {
  if (!title || !targets.length) return 0;
  const hay = title.toLowerCase();
  let best = 0;
  for (const target of targets) {
    const words = target.toLowerCase().split(/[^a-z0-9]+/).filter((w) => w.length > 2 && !["and", "the", "for"].includes(w));
    if (!words.length) continue;
    best = Math.max(best, words.filter((w) => hay.includes(w)).length / words.length);
  }
  return best;
}

/**
 * Returns { keep: false, reason } or { keep: true, score, tier, reasons[] }.
 * `lead` is a candidate from a mission, already carrying `intent` and `verified`.
 */
export function scoreLead(lead, config, now = new Date()) {
  const handle = String(lead.author_handle ?? "").replace(/^@/, "").toLowerCase();
  const text = String(lead.text ?? "");
  const bio = String(lead.author_bio ?? "");
  const age = hoursSince(lead.posted_at, now);

  if (!lead.post_id) return { keep: false, reason: "no valid X post link" };
  if (lead.verified === false) return { keep: false, reason: "post link not in Grok's retrieved sources" };
  if (config.exclude_handles.some((h) => h.toLowerCase() === handle)) return { keep: false, reason: "excluded handle" };
  if (age !== null && age > config.lookback_hours + 1) return { keep: false, reason: "older than lookback window" };
  if (age !== null && age < -1) return { keep: false, reason: "posted_at is in the future" };
  if (SELLER.test(text)) return { keep: false, reason: "author is selling, not buying" };
  const excluded = config.icp.exclude_terms.find((t) => `${text} ${bio}`.toLowerCase().includes(t.toLowerCase()));
  if (excluded) return { keep: false, reason: `matches exclude term "${excluded}"` };

  const reasons = [];
  let score = INTENT_BASE[lead.intent] ?? 20;
  reasons.push(`${lead.intent} intent +${score}`);

  const s = STRENGTH[String(lead.intent_strength ?? "").toLowerCase()] ?? 0;
  if (s) reasons.push(`${lead.intent_strength} strength +${s}`);
  score += s;

  if (age !== null) {
    const r = age <= 6 ? 14 : age <= 24 ? 10 : age <= 72 ? 5 : 0;
    if (r) reasons.push(`posted ${Math.max(0, Math.round(age))}h ago +${r}`);
    score += r;
  }

  const who = `${lead.title ?? ""} ${bio}`;
  if (BUYER.test(who)) {
    score += 12;
    reasons.push("buyer seniority +12");
  }
  const fit = titleFit(who, config.icp.titles);
  if (fit > 0) {
    const pts = Math.round(fit * 12);
    score += pts;
    reasons.push(`ICP title fit +${pts}`);
  }
  if (lead.company) {
    score += 5;
    reasons.push("company known +5");
  }
  if (lead.competitor && config.competitors.some((c) => c.toLowerCase() === String(lead.competitor).toLowerCase())) {
    score += 4;
    reasons.push(`names ${lead.competitor} +4`);
  }
  if (lead.intent === "ask" && text.includes("?")) {
    score += 3;
    reasons.push("direct question +3");
  }
  if (config.icp.locations.length && config.icp.locations.some((l) => bio.toLowerCase().includes(l.toLowerCase()))) {
    score += 3;
    reasons.push("location match +3");
  }

  score = Math.max(0, Math.min(100, score));
  if (score < config.min_score) return { keep: false, reason: `score ${score} below min_score ${config.min_score}` };
  const tier = score >= 75 ? "A" : score >= 55 ? "B" : "C";
  return { keep: true, score, tier, reasons };
}
