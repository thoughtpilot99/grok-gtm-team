// The signal list every Playbook picks its top 10 from. Same keys as Signal Bot's skills:
// x-ask / x-switch / x-pain run in `hand-raiser-hunt`; li-* run in `linkedin-engagers`; everything else runs in `signal-sweep`.
// Built from Frontal's 70 Signals and 37 Sales Triggers. `x` = Grok can spot it in public X posts.

export const SIGNALS = [
  { id: "x-ask", group: "Intent on X", name: "Asking on X for a recommendation in our category", why_now: "They are choosing a vendor this week.", source: "x_search", skill: "hand-raiser-hunt", x: true },
  { id: "x-switch", group: "Intent on X", name: "Leaving or replacing a competitor, said on X", why_now: "Budget exists and the incumbent is losing.", source: "x_search", skill: "hand-raiser-hunt", x: true },
  { id: "x-pain", group: "Intent on X", name: "Complaining on X about the problem we solve", why_now: "The pain is loud enough to post about.", source: "x_search", skill: "hand-raiser-hunt", x: true },
  { id: "li-ask", group: "Intent on LinkedIn", name: "Posting on LinkedIn for a recommendation or alternative in our category", why_now: "They are choosing a vendor this week.", source: "linkedin_tool", skill: "linkedin-engagers", x: false },
  { id: "li-competitor-engager", group: "Intent on LinkedIn", name: "Commented on or liked a competitor's LinkedIn post", why_now: "They are looking at the category right now.", source: "linkedin_tool", skill: "linkedin-engagers", x: false },
  { id: "li-engager", group: "Intent on LinkedIn", name: "Commented on or liked our or a category voice's LinkedIn post", why_now: "The topic matters to them this week, and they know our name.", source: "linkedin_tool", skill: "linkedin-engagers", x: false },
  { id: "competitor-complaint", group: "Intent on X", name: "Someone at an ICP account complains about a competitor", why_now: "Unhappy customers look for alternatives.", source: "x_search", skill: "signal-sweep", x: true },
  { id: "funding", group: "Money", name: "Raised a priced round in the last 90 days", why_now: "New budget and new growth targets.", source: "predictleads", skill: "signal-sweep", x: true },
  { id: "expansion", group: "Money", name: "New region, office, product line or acquisition", why_now: "They need pipeline where they have none.", source: "predictleads", skill: "signal-sweep", x: true },
  { id: "new-product", group: "Money", name: "Launched a new product or service", why_now: "A new offer needs a go-to-market motion.", source: "x_search", skill: "signal-sweep", x: true },
  { id: "hiring-sales", group: "Hiring", name: "Hiring SDRs, BDRs, AEs or growth roles", why_now: "They are investing in pipeline right now.", source: "theirstack", skill: "signal-sweep", x: false },
  { id: "hiring-function", group: "Hiring", name: "Hiring in the function our offer supports", why_now: "The team is growing and the gap is visible.", source: "theirstack", skill: "signal-sweep", x: false },
  { id: "new-exec", group: "People", name: "New leader in our buyer function (last 90 days)", why_now: "New leaders change vendors early.", source: "predictleads", skill: "signal-sweep", x: true },
  { id: "job-change", group: "People", name: "A champion or past customer moved to an ICP account", why_now: "They already trust us and have a new budget.", source: "apollo", skill: "signal-sweep", x: true },
  { id: "tech-adoption", group: "Stack", name: "Started using a tool next to ours", why_now: "They just bought into the category next to ours.", source: "theirstack", skill: "signal-sweep", x: true },
  { id: "tech-removal", group: "Stack", name: "Dropped a competitor or a tool we replace", why_now: "The seat is empty.", source: "theirstack", skill: "signal-sweep", x: false },
  { id: "website-change", group: "Stack", name: "Relaunched the website, pricing or positioning", why_now: "A repositioning usually comes with new GTM spend.", source: "firecrawl", skill: "signal-sweep", x: true },
  { id: "layoffs", group: "Pressure", name: "Layoffs or restructuring", why_now: "Fewer people, same targets: they need leverage.", source: "x_search", skill: "signal-sweep", x: true },
  { id: "event", group: "Engagement", name: "Speaking at or attending an event in our category", why_now: "A natural reason to meet.", source: "x_search", skill: "signal-sweep", x: true },
];

export const SIGNAL_IDS = new Set(SIGNALS.map((s) => s.id));
export const signalById = (id) => SIGNALS.find((s) => s.id === id) ?? null;

/** Keep only known signal ids, deduped, in order, capped. Unknown ids are reported, not guessed. */
export function pickSignals(ids, max = 10) {
  const kept = [];
  const unknown = [];
  for (const raw of Array.isArray(ids) ? ids : []) {
    const id = String(raw ?? "").trim().toLowerCase();
    if (!id) continue;
    if (!SIGNAL_IDS.has(id)) unknown.push(id);
    else if (!kept.includes(id)) kept.push(id);
  }
  return { kept: kept.slice(0, max), unknown };
}
