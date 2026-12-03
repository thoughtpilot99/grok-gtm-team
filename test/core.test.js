import { test } from "node:test";
import assert from "node:assert/strict";
import { normalizeConfig } from "../src/core/config.js";
import { buildMissions, buildSearchQueries, missionPrompt } from "../src/core/queries.js";
import { scoreLead, titleFit } from "../src/core/score.js";
import { citedUrls, extractJson, outputText, postId } from "../src/core/xai.js";
import { toCsv, toMarkdown, routinePrompt, QUIET_LINE } from "../src/core/output.js";
import { runRadar } from "../src/core/radar.js";

const NOW = new Date("2026-12-03T12:00:00Z");
const base = () =>
  normalizeConfig({
    company: "Frontal",
    offer: "Outbound systems for B2B.",
    category: ["outbound agency", "Clay agency"],
    problems: ["cold email not working"],
    competitors: ["Belkins", "Instantly"],
    icp: { titles: ["founder", "head of growth"], exclude_terms: ["we're hiring"] },
    exclude_handles: ["@Frontal_AI"],
  });

test("config: fills defaults, strips @, rejects missing basics", () => {
  const c = base();
  assert.equal(c.max_leads, 8);
  assert.deepEqual(c.exclude_handles, ["Frontal_AI"]);
  assert.throws(() => normalizeConfig({ offer: "x", category: ["a"] }), /company/);
  assert.throws(() => normalizeConfig({ company: "x", offer: "y", category: [] }), /category/);
});

test("config: switch intent is dropped when there are no competitors", () => {
  const c = normalizeConfig({ company: "A", offer: "B", category: ["c"] });
  assert.deepEqual(c.intents, ["ask", "pain"]);
});

test("queries: X operators, quoted phrases, no retweets", () => {
  const ask = buildSearchQueries("ask", base());
  assert.ok(ask[0].includes('"anyone recommend"'));
  assert.ok(ask[0].includes('"outbound agency"'));
  // Boolean searches exclude retweets; plain-language searches ("recommend outbound agency") are added for loose matching.
  assert.ok(ask.filter((q) => q.includes(" OR ")).every((q) => q.endsWith("-is:retweet")));
  assert.ok(ask.includes("recommend outbound agency"));
  const sw = buildSearchQueries("switch", base());
  assert.equal(sw.length, 2);
  assert.ok(sw[0].includes('"alternative to Belkins"'));
});

test("missions: date window covers lookback, to_date exclusive next day", () => {
  const m = buildMissions(base(), NOW);
  assert.deepEqual(m.map((x) => x.intent), ["ask", "switch", "pain"]);
  assert.equal(m[0].from_date, "2026-12-02");
  assert.equal(m[0].to_date, "2026-12-04");
  assert.match(missionPrompt(m[0], base()), /Return ONLY a JSON array/);
});

test("postId: handles x.com, twitter.com and i/web links", () => {
  assert.equal(postId("https://x.com/jane/status/1234567890123"), "1234567890123");
  assert.equal(postId("https://twitter.com/jane/status/1234567890123?s=20"), "1234567890123");
  assert.equal(postId("https://x.com/i/web/status/1234567890123"), "1234567890123");
  assert.equal(postId("https://x.com/jane"), null);
});

test("extractJson: tolerates fences and prose", () => {
  assert.deepEqual(extractJson('```json\n[{"a":1}]\n```'), [{ a: 1 }]);
  assert.deepEqual(extractJson('Here you go: [{"a":1}] hope it helps'), [{ a: 1 }]);
  assert.equal(extractJson("nothing here"), null);
});

const lead = (over = {}) => ({
  post_id: "1111111111111",
  post_url: "https://x.com/jane/status/1111111111111",
  author_handle: "jane",
  author_bio: "Founder @ Acme. B2B SaaS.",
  title: "Founder",
  company: "Acme",
  posted_at: "2026-12-03T09:00:00Z",
  text: "Can anyone recommend an outbound agency? Our cold email is dead.",
  intent: "ask",
  intent_strength: "high",
  verified: true,
  ...over,
});

test("score: strong founder ask lands in tier A with reasons", () => {
  const v = scoreLead(lead(), base(), NOW);
  assert.equal(v.keep, true);
  assert.equal(v.tier, "A");
  assert.ok(v.score >= 75);
  assert.ok(v.reasons.some((r) => r.includes("buyer seniority")));
});

test("score: drops sellers, unverified links, excluded handles, stale posts, exclude terms", () => {
  const c = base();
  assert.equal(scoreLead(lead({ text: "We help SaaS book meetings, DM me" }), c, NOW).keep, false);
  assert.equal(scoreLead(lead({ verified: false }), c, NOW).keep, false);
  assert.equal(scoreLead(lead({ author_handle: "frontal_ai" }), c, NOW).keep, false);
  assert.equal(scoreLead(lead({ posted_at: "2026-11-20T09:00:00Z" }), c, NOW).keep, false);
  assert.equal(scoreLead(lead({ text: "we're hiring an SDR, anyone recommend?" }), c, NOW).keep, false);
  assert.equal(scoreLead(lead({ post_id: null }), c, NOW).keep, false);
});

test("score: unverifiable (null) is kept, not dropped", () => {
  assert.equal(scoreLead(lead({ verified: null }), base(), NOW).keep, true);
});

test("titleFit: partial word overlap", () => {
  assert.equal(titleFit("Head of Growth at Acme", ["head of growth"]), 1);
  assert.equal(titleFit("Engineer", ["head of growth"]), 0);
});

test("output: csv escapes quotes/newlines; quiet digest when empty", () => {
  const csv = toCsv([{ rank: 1, author_handle: "jane", text: 'said "hi",\nthen left' }]);
  assert.ok(csv.includes('"said ""hi"",\nthen left"'));
  assert.ok(csv.includes("https://x.com/jane"));
  const md = toMarkdown({ leads: [], stats: { candidates: 4, dropped: 4, already_seen: 0 }, cost: { total_usd_est: 0.05 } });
  assert.ok(md.startsWith(QUIET_LINE));
  assert.match(routinePrompt(base()), /Never send/);
});

test("xai helpers: text and citations from a Responses payload", () => {
  const resp = {
    output: [
      { type: "x_search_call" },
      { type: "message", content: [{ type: "output_text", text: "[]", annotations: [{ type: "url_citation", url: "https://x.com/a/status/2222222222222" }] }] },
    ],
    citations: ["https://x.com/b/status/3333333333333"],
  };
  assert.equal(outputText(resp), "[]");
  assert.equal(citedUrls(resp).length, 2);
});

// ---- end-to-end with a fake xAI API ----
function fakeFetch() {
  const calls = [];
  const fn = async (url, init) => {
    const body = JSON.parse(init.body);
    calls.push(body);
    const prompt = body.input[0].content;
    let text;
    let annotations = [];
    if (!body.tools) {
      text = JSON.stringify([{ n: 1, reply: "short list tip — ask for reply rates", dm: "saw your post. happy to share our checklist?" }, { n: 2, reply: "r2", dm: "d2" }]);
    } else if (prompt.includes("asking for a recommendation")) {
      text = JSON.stringify([
        { post_url: "https://x.com/jane/status/1111111111111", author_handle: "jane", author_name: "Jane", author_bio: "Founder @ Acme", title: "Founder", company: "Acme", posted_at: "2026-12-03T09:00:00Z", text: "Can anyone recommend an outbound agency?", need: "an outbound agency", competitor: null, intent_strength: "high" },
        { post_url: "https://x.com/ghost/status/9999999999999", author_handle: "ghost", author_name: "Ghost", posted_at: "2026-12-03T09:00:00Z", text: "invented post", intent_strength: "high" },
        { post_url: "https://x.com/seller/status/4444444444444", author_handle: "seller", posted_at: "2026-12-03T08:00:00Z", text: "we help founders book calls, DM me", intent_strength: "high" },
      ]);
      annotations = [{ url: "https://x.com/jane/status/1111111111111" }, { url: "https://x.com/seller/status/4444444444444" }];
    } else if (prompt.includes("leaving, replacing")) {
      text = "```json\n" + JSON.stringify([{ post_url: "https://x.com/bob/status/5555555555555", author_handle: "bob", author_name: "Bob", title: "Head of Growth", company: "Beta", posted_at: "2026-12-02T20:00:00Z", text: "Looking for an alternative to Belkins", need: "replace agency", competitor: "Belkins", intent_strength: "medium" }]) + "\n```";
      annotations = [{ url: "https://twitter.com/bob/status/5555555555555" }];
    } else {
      text = "[]";
    }
    return new Response(
      JSON.stringify({ output: [{ type: "message", content: [{ type: "output_text", text, annotations }] }], usage: { input_tokens: 1000, output_tokens: 200 } }),
      { status: 200 },
    );
  };
  return { fn, calls };
}

test("runRadar: verifies citations, drops sellers, ranks, drafts, strips em dashes", async () => {
  const { fn, calls } = fakeFetch();
  const run = await runRadar({ config: base(), apiKey: "k", now: NOW, fetchImpl: fn });
  assert.equal(calls.length, 4); // 3 intents + 1 draft call
  assert.ok(calls[0].tools[0].type === "x_search" && calls[0].tools[0].excluded_x_handles[0] === "Frontal_AI");
  assert.deepEqual(run.leads.map((l) => l.author_handle), ["jane", "bob"]);
  assert.equal(run.leads[0].rank, 1);
  assert.ok(!run.leads[0].reply.includes("—"));
  const reasons = run.dropped.map((d) => d.reason).join("|");
  assert.match(reasons, /not in Grok's retrieved sources/);
  assert.match(reasons, /selling/);
  assert.ok(run.cost.total_usd_est > 0);
});

test("runRadar: already-seen posts are skipped, giving a quiet digest", async () => {
  const { fn } = fakeFetch();
  const run = await runRadar({ config: base(), apiKey: "k", now: NOW, fetchImpl: fn, isNew: () => false });
  assert.equal(run.leads.length, 0);
  assert.equal(run.stats.already_seen, 2);
  assert.ok(toMarkdown(run).startsWith(QUIET_LINE));
});

test("runRadar: one failing intent does not kill the run", async () => {
  const { fn } = fakeFetch();
  let n = 0;
  const flaky = async (u, i) => (n++ === 2 ? new Response("boom", { status: 500 }) : fn(u, i));
  const run = await runRadar({ config: base(), apiKey: "k", now: NOW, fetchImpl: flaky, drafts: false });
  assert.equal(run.errors.length, 1);
  assert.ok(run.leads.length >= 1);
});
