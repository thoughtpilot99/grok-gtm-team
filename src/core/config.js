// Loads and validates a radar config. One config = one company's ICP, category and competitors.
import { readFile } from "node:fs/promises";

export const DEFAULTS = {
  model: "grok-4.3",
  draft_model: "grok-4.3",
  lookback_hours: 24,
  max_leads: 8,
  max_candidates_per_search: 15,
  min_score: 45,
  intents: ["ask", "switch", "pain"],
};

const LIST_FIELDS = ["category", "problems", "competitors", "proof", "exclude_handles"];

export async function loadConfig(path) {
  let raw;
  try {
    raw = await readFile(path, "utf8");
  } catch {
    throw new Error(`Config not found at ${path}. Copy config/radar.example.json to ${path} and fill it in.`);
  }
  let parsed;
  try {
    parsed = JSON.parse(raw);
  } catch (err) {
    throw new Error(`Config at ${path} is not valid JSON: ${err.message}`);
  }
  return normalizeConfig(parsed);
}

/** Fill defaults, trim lists, and fail loudly on anything the radar cannot run without. */
export function normalizeConfig(input) {
  const c = { ...DEFAULTS, ...input };
  for (const f of LIST_FIELDS) c[f] = cleanList(c[f]);
  c.icp = {
    titles: cleanList(c.icp?.titles),
    exclude_terms: cleanList(c.icp?.exclude_terms),
    locations: cleanList(c.icp?.locations),
  };
  c.exclude_handles = c.exclude_handles.map((h) => h.replace(/^@/, "")).slice(0, 20);
  c.intents = cleanList(c.intents).filter((i) => ["ask", "switch", "pain"].includes(i));

  const errors = [];
  if (!c.company || typeof c.company !== "string") errors.push("`company` is required (your company name).");
  if (!c.offer || typeof c.offer !== "string") errors.push("`offer` is required (one sentence: what you sell).");
  if (!c.category.length) errors.push("`category` needs at least one entry (e.g. \"outbound agency\").");
  if (c.intents.includes("switch") && !c.competitors.length) {
    c.intents = c.intents.filter((i) => i !== "switch");
  }
  if (!c.intents.length) errors.push("No runnable intents. Add `competitors` or keep \"ask\"/\"pain\" in `intents`.");
  for (const k of ["lookback_hours", "max_leads", "max_candidates_per_search", "min_score"]) {
    if (!Number.isFinite(Number(c[k])) || Number(c[k]) < 0) errors.push(`\`${k}\` must be a positive number.`);
    c[k] = Number(c[k]);
  }
  if (c.lookback_hours > 24 * 30) errors.push("`lookback_hours` is capped at 720 (30 days).");
  if (errors.length) throw new Error(`Config problems:\n- ${errors.join("\n- ")}`);
  return c;
}

function cleanList(v) {
  if (!v) return [];
  const arr = Array.isArray(v) ? v : String(v).split(",");
  return [...new Set(arr.map((s) => String(s).trim()).filter(Boolean))];
}
