// Turns a config into search "missions": one per buying intent.
// The phrase banks are the same ones in queries/phrase-bank.md, so the Grok Bot pack and the script hunt the same posts.

export const PHRASES = {
  ask: [
    "anyone recommend",
    "can anyone recommend",
    "any recommendations for",
    "looking for a",
    "looking for an",
    "who do you use for",
    "what do you use for",
    "need a good",
    "best {category}",
    "suggestions for",
  ],
  switch: [
    "alternative to {competitor}",
    "alternatives to {competitor}",
    "switching from {competitor}",
    "moving off {competitor}",
    "leaving {competitor}",
    "replacing {competitor}",
    "cancelled {competitor}",
    "done with {competitor}",
  ],
  pain: [
    "{problem}",
    "frustrated with {competitor}",
    "{competitor} is down",
    "{competitor} support",
    "{competitor} keeps",
    "burned by",
    "wasted money on",
  ],
};

export const INTENT_LABELS = {
  ask: "Asking for a recommendation",
  switch: "Switching off a competitor",
  pain: "Complaining about the problem you solve",
};

const INTENT_BRIEF = {
  ask: "people publicly asking for a recommendation, a vendor, a tool, an agency, or for help or tips with the problem this company solves. They are buyers raising their hand, even if they asked for a tool and this company sells a service.",
  switch: "people saying they are leaving, replacing, cancelling or looking for an alternative to one of the named competitors.",
  pain: "people complaining, in their own words, about the exact problem this company solves or about a named competitor letting them down.",
};

const q = (s) => `"${s.replace(/"/g, "")}"`;
const any = (arr) => (arr.length === 1 ? q(arr[0]) : `(${arr.map(q).join(" OR ")})`);

/** Build X advanced-search query strings Grok can run inside x_search. */
export function buildSearchQueries(intent, config) {
  const cats = config.category.slice(0, 6);
  const comps = config.competitors.slice(0, 6);
  const problems = config.problems.slice(0, 6);
  const tail = "-is:retweet";
  const out = [];
  if (intent === "ask") {
    const asks = PHRASES.ask.filter((p) => !p.includes("{"));
    out.push(`${any(asks)} ${any(cats)} ${tail}`);
    out.push(`${any(cats.map((c) => `best ${c}`))} ? ${tail}`);
    if (problems.length) out.push(`${any(["who do you use for", "how do you", "any tips"])} ${any(problems)} ${tail}`);
    // Plain-language searches: X search matches loosely, and buyers rarely type our exact category words.
    for (const c of cats.slice(0, 3)) out.push(`recommend ${c}`);
    for (const p of problems.slice(0, 3)) out.push(`need help ${p}`);
  }
  if (intent === "switch" && comps.length) {
    for (const comp of comps) {
      const phrases = PHRASES.switch.map((p) => p.replace("{competitor}", comp));
      out.push(`${any(phrases)} ${tail}`);
    }
  }
  if (intent === "pain") {
    if (problems.length) out.push(`${any(problems)} ${tail}`);
    for (const p of problems.slice(0, 3)) out.push(p);
    if (comps.length) {
      const pains = comps.flatMap((c) => [`frustrated with ${c}`, `${c} is down`, `${c} support`]);
      out.push(`${any(pains.slice(0, 12))} ${tail}`);
    }
  }
  return out;
}

export function isoDate(d) {
  return d.toISOString().slice(0, 10);
}

/** One mission per enabled intent, with the x_search date window (to_date is exclusive). */
export function buildMissions(config, now = new Date()) {
  const from = new Date(now.getTime() - config.lookback_hours * 3600_000);
  const to = new Date(now.getTime() + 24 * 3600_000);
  return config.intents
    .map((intent) => ({
      intent,
      label: INTENT_LABELS[intent],
      brief: INTENT_BRIEF[intent],
      queries: buildSearchQueries(intent, config),
      from_date: isoDate(from),
      to_date: isoDate(to),
      since: from.toISOString(),
    }))
    .filter((m) => m.queries.length);
}

/** The prompt Grok runs for one mission. It must return JSON only, with the real post URL for every row. */
export function missionPrompt(mission, config) {
  return [
    `You are a B2B buying-signal researcher. Use the x_search tool to find ${mission.brief}`,
    ``,
    `Company you are hunting for: ${config.company}. What they sell: ${config.offer}`,
    `Category: ${config.category.join(", ")}.`,
    config.competitors.length ? `Named competitors: ${config.competitors.join(", ")}.` : "",
    config.problems.length ? `Problems they solve: ${config.problems.join("; ")}.` : "",
    config.icp.titles.length ? `Ideal buyer titles: ${config.icp.titles.join(", ")}.` : "",
    ``,
    `Only posts published after ${mission.since}. Run at least 6 X searches (Latest). Start with these, then add your own short variations in the words buyers really use:`,
    ...mission.queries.map((s) => `- ${s}`),
    ``,
    `Most results will be noise (vendors, news, unrelated posts). Ignore them and keep searching. Keep a post only if the AUTHOR is a potential buyer with a real need right now: a person or company that would pay to solve this.`,
    `Reject: vendors or agencies promoting themselves, people replying to sell, job posts, jokes, giveaways, bots, news reposts, and posts where the need is already solved.`,
    `Read the author's profile (bio) to fill title and company. If unknown, write null. Never guess or invent.`,
    ``,
    `Return ONLY a JSON array (no prose, no markdown fence), at most ${config.max_candidates_per_search} items, best first:`,
    `[{"post_url":"https://x.com/<handle>/status/<id>","author_handle":"<handle without @>","author_name":"...","author_bio":"... or null","title":"job title or null","company":"company or null","posted_at":"ISO-8601","text":"the post text, verbatim","need":"one sentence: what they need, in plain words","competitor":"named competitor or null","intent_strength":"high|medium|low"}]`,
    `If nothing qualifies, return []`,
  ]
    .filter((l) => l !== "")
    .join("\n");
}
