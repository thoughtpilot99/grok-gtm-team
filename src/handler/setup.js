// The whole Day 1: website -> Playbook -> (live X buyers + first sequence + post ideas, in parallel).
// One failed part never hides the others: it is reported in `errors`.
import { buildPlaybook } from "./playbook.js";
import { toRadarConfig } from "./toRadarConfig.js";
import { findPostIdeas, writeSequence } from "./assets.js";
import { runRadar } from "../core/radar.js";
import { tokenCostUsd } from "../core/xai.js";

export const WEB_SEARCH_USD_PER_CALL = 5 / 1000;

export async function runSetup({
  website,
  xHandle,
  apiKey,
  now = new Date(),
  model = "grok-4.3",
  lookbackHours = 168,
  maxLeads = 8,
  draftTop = 3,
  fetchImpl = fetch,
  onProgress = () => {},
}) {
  onProgress(`Reading ${website}${xHandle ? ` and @${String(xHandle).replace(/^@/, "")}` : ""} to write the Playbook`);
  const pb = await buildPlaybook({ website, xHandle, apiKey, model, fetchImpl });
  const { playbook } = pb;

  const radarConfig = toRadarConfig(playbook, {
    model,
    draft_model: model,
    lookback_hours: lookbackHours,
    max_leads: maxLeads,
    max_candidates_per_search: 10,
    min_score: 40,
  });

  onProgress(`Playbook ready for ${playbook.company}. Now: live buyers on X, first sequence, post ideas`);
  const [radar, sequence, posts] = await Promise.allSettled([
    runRadar({ config: radarConfig, apiKey, now, draftTop, fetchImpl, onProgress }),
    writeSequence(playbook, { apiKey, model, fetchImpl }),
    findPostIdeas(playbook, { apiKey, model, fetchImpl, now }),
  ]);

  const errors = [];
  const val = (s, part) => {
    if (s.status === "fulfilled") return s.value;
    errors.push({ part, error: s.reason?.message ?? String(s.reason) });
    return null;
  };
  const r = val(radar, "buyers");
  const seq = val(sequence, "sequence");
  const ps = val(posts, "posts");
  if (r?.errors?.length) errors.push(...r.errors.map((e) => ({ part: `buyers:${e.intent}`, error: e.error })));

  const tokens = (u) => (u ? tokenCostUsd(model, u) : 0);
  const cost = {
    playbook_usd: tokens(pb.usage) + pb.web_searches * WEB_SEARCH_USD_PER_CALL,
    buyers_usd: r?.cost?.total_usd_est ?? 0,
    sequence_usd: tokens(seq?.usage),
    posts_usd: tokens(ps?.usage) + (ps?.x_posts_usd_min ?? 0),
  };
  cost.total_usd_est = Object.values(cost).reduce((a, b) => a + b, 0);

  return {
    ran_at: now.toISOString(),
    playbook,
    playbook_dropped: pb.dropped,
    buyers: r ? { leads: r.leads, stats: r.stats, window: r.window } : null,
    sequence: seq?.steps ?? null,
    posts: ps ? { ideas: ps.ideas, dropped: ps.dropped } : null,
    errors,
    cost,
  };
}
