import { test } from "node:test";
import assert from "node:assert/strict";
import { join, dirname } from "node:path";
import { fileURLToPath } from "node:url";
import { unzipSync, strFromU8 } from "fflate";
import { cleanPlaybook, normalizeHandle, normalizeWebsite, normUrl } from "../src/handler/playbook.js";
import { pickSignals, SIGNALS } from "../src/catalog/signals.js";
import { toRadarConfig } from "../src/handler/toRadarConfig.js";
import { runSetup } from "../src/handler/setup.js";
import { TOKENS, leftoverTokens, loadPack, personalizePack, zipPack } from "../src/handler/pack.js";

const HERE = dirname(fileURLToPath(import.meta.url));
const BOTS = join(HERE, "..", "bots");
const NOW = new Date("2026-12-03T12:00:00Z");

const RAW = {
  company: "Acme Outbound",
  offer: "We run outbound for B2B SaaS — signal lists, cold email and LinkedIn.",
  icp: { titles: ["Founder", "VP Sales"], industries: ["B2B SaaS"], company_size: "10-200 employees" },
  category_words: ["outbound agency", "cold email agency"],
  competitors: ["Belkins"],
  pains: ["cold email not working"],
  proof: [
    { claim: "Built outbound for 120 SaaS companies", source_url: "https://www.acme.io/customers/" },
    { claim: "Booked 10,000 meetings", source_url: "https://acme.io/made-up-page" },
    { claim: "Best agency on earth", source_url: "https://somereview.com/acme" },
  ],
  voice: "Plain and direct.",
  top_signals: [{ id: "x-ask", reason: "buyers ask in public" }, { id: "funding", reason: "new budget" }, { id: "telepathy", reason: "nope" }, "x-ask"],
  exclude_handles: ["@acme", "not a handle!!"],
};

test("signals: catalog ids are unique and pickSignals drops unknown ids", () => {
  assert.equal(new Set(SIGNALS.map((s) => s.id)).size, SIGNALS.length);
  const { kept, unknown } = pickSignals(["x-ask", "FUNDING", "nope", "x-ask"]);
  assert.deepEqual(kept, ["x-ask", "funding"]);
  assert.deepEqual(unknown, ["nope"]);
});

test("playbook: inputs are normalized", () => {
  assert.equal(normalizeWebsite("www.Acme.io/pricing"), "https://acme.io");
  assert.throws(() => normalizeWebsite("not a site"));
  assert.equal(normalizeHandle("https://x.com/itsalexvacca"), "itsalexvacca");
  assert.equal(normalizeHandle("@bad handle"), null);
  assert.equal(normUrl("https://www.acme.io/customers/?a=1#x"), "acme.io/customers");
});

test("playbook: proof must be on the company's own site AND retrieved; unknown signals dropped; em dashes stripped", () => {
  const { playbook, dropped } = cleanPlaybook(RAW, { website: "https://acme.io", xHandle: "acmefounder", cited: ["https://acme.io/customers"] });
  assert.deepEqual(playbook.proof.map((p) => p.claim), ["Built outbound for 120 SaaS companies"]);
  assert.equal(playbook.proof[0].verified, true);
  assert.deepEqual(playbook.top_signals.map((s) => s.id), ["x-ask", "funding"]);
  assert.deepEqual(playbook.exclude_handles, ["acme", "acmefounder"]);
  assert.ok(!playbook.offer.includes("—"));
  const reasons = dropped.map((d) => d.reason).join("|");
  assert.match(reasons, /not actually retrieved/);
  assert.match(reasons, /not the company's own site/);
  assert.match(reasons, /not in the signal catalog/);
});

test("playbook: no citations at all keeps on-site proof but flags it unverified", () => {
  const { playbook } = cleanPlaybook(RAW, { website: "https://acme.io", cited: [] });
  assert.equal(playbook.proof.length, 2);
  assert.ok(playbook.proof.every((p) => p.verified === null));
});

test("playbook: fails loudly when the site gave too little", () => {
  assert.throws(() => cleanPlaybook({ company: "X" }, { website: "https://x.io" }), /missing: what they sell, category words/);
});

test("toRadarConfig: a Playbook is a valid radar config", () => {
  const { playbook } = cleanPlaybook(RAW, { website: "https://acme.io", cited: [] });
  const c = toRadarConfig(playbook, { lookback_hours: 168 });
  assert.equal(c.company, "Acme Outbound");
  assert.deepEqual(c.category, ["outbound agency", "cold email agency"]);
  assert.deepEqual(c.intents, ["ask", "switch", "pain"]);
  assert.equal(c.lookback_hours, 168);
});

function fakeSetupFetch() {
  const calls = [];
  const reply = (text, annotations = []) =>
    new Response(JSON.stringify({ output: [{ type: "message", content: [{ type: "output_text", text, annotations }] }], usage: { input_tokens: 2000, output_tokens: 500 } }), { status: 200 });
  const fn = async (_url, init) => {
    const body = JSON.parse(init.body);
    calls.push(body);
    const p = body.input[0].content;
    if (p.includes("go-to-market Playbook")) return reply(JSON.stringify(RAW), [{ url: "https://acme.io/customers" }]);
    if (p.includes("3-email cold sequence"))
      return reply(JSON.stringify([{ step: 1, day: 0, subject: "outbound", body: "Hi {{first_name}} — quick one." }, { step: 2, day: 3, subject: "re", body: "b2" }, { step: 3, day: 7, subject: "close", body: "b3" }]));
    if (p.includes("Find what buyers of"))
      return reply(
        JSON.stringify([
          { topic: "Agencies ghosting", hook: "Most agencies stop at the list.", angle: "a", source_posts: ["https://x.com/jane/status/1111111111111"] },
          { topic: "Invented", hook: "h", angle: "a", source_posts: ["https://x.com/nobody/status/7777777777777"] },
        ]),
        [{ url: "https://x.com/jane/status/1111111111111" }],
      );
    if (p.includes("asking for a recommendation"))
      return reply(
        JSON.stringify([{ post_url: "https://x.com/jane/status/1111111111111", author_handle: "jane", author_name: "Jane", title: "Founder", company: "Beta", posted_at: "2026-12-02T09:00:00Z", text: "Can anyone recommend an outbound agency?", need: "outbound agency", intent_strength: "high" }]),
        [{ url: "https://x.com/jane/status/1111111111111" }],
      );
    if (p.includes("first-touch drafts")) return reply(JSON.stringify([{ n: 1, reply: "tip", dm: "dm" }]));
    if (p.includes("leaving, replacing")) return new Response("rate limited", { status: 429 });
    return reply("[]");
  };
  return { fn, calls };
}

test("runSetup: playbook first, then buyers + sequence + posts; partial failures reported, not hidden", async () => {
  const { fn, calls } = fakeSetupFetch();
  const r = await runSetup({ website: "acme.io", xHandle: "acmefounder", apiKey: "k", now: NOW, fetchImpl: fn });
  assert.ok(calls[0].input[0].content.includes("go-to-market Playbook"));
  assert.deepEqual(calls[0].tools.map((t) => t.type), ["web_search", "x_search"]);
  assert.equal(r.playbook.company, "Acme Outbound");
  assert.deepEqual(r.buyers.leads.map((l) => l.author_handle), ["jane"]);
  assert.equal(r.buyers.leads[0].reply, "tip");
  assert.equal(r.sequence.length, 3);
  assert.ok(!r.sequence[0].body.includes("—"));
  assert.deepEqual(r.posts.ideas.map((i) => i.topic), ["Agencies ghosting"]);
  assert.equal(r.posts.dropped, 1);
  assert.ok(r.errors.some((e) => e.part === "buyers:switch" && /429/.test(e.error)));
  assert.ok(r.cost.total_usd_est > 0);
});

test("pack: every bot file is personalized, no token left, no old brand, no em dashes, zip opens", async () => {
  const template = await loadPack(BOTS);
  const folders = new Set(Object.keys(template).map((p) => p.split("/")[0]).filter((f) => /^\d\d-/.test(f)));
  assert.equal(folders.size, 8, `expected 8 bot folders, got ${[...folders].join(", ")}`);
  for (const f of folders) assert.ok(template[`${f}/PROFILE.md`], `${f} has no PROFILE.md`);

  for (const [path, text] of Object.entries(template)) {
    assert.ok(!new RegExp("cold" + "iq", "i").test(text), `${path} names the old sister company`);
    assert.ok(!text.includes("—"), `${path} has an em dash`);
    for (const m of text.matchAll(/\[YOUR [A-Z ]+\]/g)) assert.ok(TOKENS.includes(m[0]), `${path} uses unknown token ${m[0]}`);
  }

  const { playbook } = cleanPlaybook(RAW, { website: "https://acme.io", cited: [] });
  const files = personalizePack(template, playbook);
  assert.deepEqual(leftoverTokens(files), []);
  assert.ok(files["PLAYBOOK.md"].includes("Acme Outbound"));
  const unzipped = unzipSync(zipPack(files));
  assert.ok(strFromU8(unzipped["gtm-team/02-signal-bot/PROFILE.md"]).length > 100);
});
