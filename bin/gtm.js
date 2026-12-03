#!/usr/bin/env node
// 8 Grok Bots That Run Your Whole GTM: CLI.
//   gtm setup --url https://yourcompany.com [--x yourhandle]   Day 1: Playbook, live buyers, sequence, post ideas, personalized bot pack
//   gtm radar [--config radar.config.json]                    Daily: the Signal Bot's X radar (same flags as before)
import { parseArgs } from "node:util";
import { mkdir, readFile, writeFile } from "node:fs/promises";
import { existsSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const HERE = dirname(fileURLToPath(import.meta.url));
const ROOT = join(HERE, "..");
const BOTS_DIR = join(ROOT, "bots");

// Load ./.env if present (git ignores it), so XAI_API_KEY can live in a file instead of the shell.
if (existsSync(join(ROOT, ".env"))) process.loadEnvFile(join(ROOT, ".env"));

const HELP = `8 Grok bots that run your whole GTM.

  gtm setup --url <website> [--x <handle>] [--apply] [--out out] [--days 14] [--dry-run]
      Reads your site, writes your GTM Playbook, finds live buyers on X, writes a first
      sequence and 5 post ideas, and builds your personalized 8-bot Grok pack.
      --apply also writes PLAYBOOK.md (for your bots) and radar.config.json (for the daily Action) at the repo root.

  gtm board [--out board]
      Builds the GTM Board: GTM-Board.xlsx (upload to Google Drive, it opens with all 6 tabs)
      plus one CSV per tab. Columns come straight from bots/SETUP.md.

  gtm check [--playbook PLAYBOOK.md]
      Checks your Playbook section by section and says what each bot is still missing.

  gtm radar [--config radar.config.json] [...]
      The Signal Bot's daily X radar. Run "gtm radar --help" for its flags.

Env: XAI_API_KEY for setup and radar (shell, or a .env file in the repo root)`;

const [cmd, ...rest] = process.argv.slice(2);

if (cmd === "radar") {
  process.argv = [process.argv[0], process.argv[1], ...rest];
  await import("./radar.js");
} else if (cmd === "board" || cmd === "check") {
  await (cmd === "board" ? board : check)(rest).catch((err) => {
    console.error(`✗ ${err.message}`);
    process.exit(1);
  });
} else if (cmd === "setup") {
  await setup(rest).catch((err) => {
    console.error(`✗ ${err.message}`);
    process.exit(1);
  });
} else {
  console.log(HELP);
  if (cmd && cmd !== "--help" && cmd !== "help") process.exit(1);
}

async function setup(argv) {
  const { values: a } = parseArgs({
    args: argv,
    options: {
      url: { type: "string" },
      x: { type: "string" },
      out: { type: "string", default: "out" },
      days: { type: "string", default: "14" },
      "dry-run": { type: "boolean", default: false },
      apply: { type: "boolean", default: false },
      help: { type: "boolean", default: false },
    },
  });
  if (a.help || !a.url) return console.log(HELP);

  const { normalizeWebsite, normalizeHandle, playbookPrompt } = await import("../src/handler/playbook.js");
  const website = normalizeWebsite(a.url);
  const xHandle = a.x ? normalizeHandle(a.x) : null;
  if (a.x && !xHandle) throw new Error(`"${a.x}" is not a valid X handle.`);

  if (a["dry-run"]) {
    console.log(`=== Playbook prompt (web_search${xHandle ? " + x_search" : ""})\n${playbookPrompt({ website, xHandle })}`);
    console.log(`\nThen, in parallel: the X radar (ask / switch / pain, last ${a.days} days), a 3-email sequence, and 5 post ideas from X.`);
    return;
  }
  if (!process.env.XAI_API_KEY) throw new Error("XAI_API_KEY is not set. Create one at https://console.x.ai, then: export XAI_API_KEY=xai-...\n  (Try --dry-run to see what it will do without a key.)");

  const { runSetup } = await import("../src/handler/setup.js");
  const { loadPack, personalizePack, zipPack, slug } = await import("../src/handler/pack.js");
  const { buyersMd, postsMd, sequenceMd, usd } = await import("../src/handler/render.js");
  const { toCsv } = await import("../src/core/output.js");

  const started = Date.now();
  const r = await runSetup({ website, xHandle, apiKey: process.env.XAI_API_KEY, lookbackHours: Number(a.days) * 24, onProgress: (m) => console.error(`· ${m}`) });
  const p = r.playbook;
  const dir = join(a.out, slug(p.company));
  const files = personalizePack(await loadPack(BOTS_DIR), p);

  for (const [path, text] of Object.entries(files)) {
    const full = join(dir, "bots", path);
    await mkdir(dirname(full), { recursive: true });
    await writeFile(full, text);
  }
  await writeFile(join(dir, "PLAYBOOK.md"), files["PLAYBOOK.md"]);
  if (a.apply) {
    const { toRadarConfig } = await import("../src/handler/toRadarConfig.js");
    const { DEFAULTS } = await import("../src/core/config.js");
    const rc = toRadarConfig(p);
    const keep = ["company", "offer", "proof", "voice", "category", "problems", "competitors", "icp", "exclude_handles", ...Object.keys(DEFAULTS)];
    await writeFile(join(HERE, "..", "PLAYBOOK.md"), files["PLAYBOOK.md"]);
    await writeFile(join(HERE, "..", "radar.config.json"), JSON.stringify(Object.fromEntries(keep.map((k) => [k, rc[k]])), null, 2) + "\n");
  }
  await writeFile(join(dir, "playbook.json"), JSON.stringify(p, null, 2));
  await writeFile(join(dir, "buyers.md"), buyersMd(r.buyers, p.company));
  if (r.buyers?.leads.length) await writeFile(join(dir, "buyers.csv"), toCsv(r.buyers.leads));
  await writeFile(join(dir, "sequence.md"), sequenceMd(r.sequence, p.company));
  await writeFile(join(dir, "posts.md"), postsMd(r.posts, p.company));
  await writeFile(join(dir, "setup.json"), JSON.stringify(r, null, 2));
  await writeFile(join(dir, `${slug(p.company)}-gtm-team.zip`), zipPack(files));

  console.log(`\n${p.company}: Playbook ready.`);
  console.log(`  Buyers on X:   ${r.buyers ? r.buyers.leads.length : "failed"}`);
  console.log(`  Sequence:      ${r.sequence ? `${r.sequence.length} emails` : "failed"}`);
  console.log(`  Post ideas:    ${r.posts ? r.posts.ideas.length : "failed"}`);
  console.log(`  Proof kept:    ${p.proof.length} (dropped ${r.playbook_dropped.filter((d) => d.kind === "proof").length} unverifiable)`);
  console.log(`  Est. cost:     ${usd(r.cost.total_usd_est)}`);
  if (r.errors.length) console.log(`  Errors:        ${r.errors.map((e) => `${e.part}: ${e.error}`).join("; ")}`);
  console.error(`· Done in ${Math.round((Date.now() - started) / 1000)}s. Files in ${dir}`);
}

async function board(argv) {
  const { values: a } = parseArgs({ args: argv, options: { out: { type: "string", default: join(ROOT, "board") } } });
  const { buildBoardXlsx, boardCsvs } = await import("../src/kit/board.js");
  const setupMd = await readFile(join(BOTS_DIR, "SETUP.md"), "utf8");
  await mkdir(join(a.out, "csv"), { recursive: true });
  await writeFile(join(a.out, "GTM-Board.xlsx"), buildBoardXlsx(setupMd));
  for (const [name, text] of Object.entries(boardCsvs(setupMd))) await writeFile(join(a.out, "csv", name), text);
  console.log(`GTM Board written to ${a.out}/GTM-Board.xlsx (+ csv/). Upload it to Google Drive, open with Google Sheets, share it with your bots' account, and paste the link into PLAYBOOK.md.`);
}

async function check(argv) {
  const { values: a } = parseArgs({ args: argv, options: { playbook: { type: "string", default: join(ROOT, "PLAYBOOK.md") } } });
  const { checkPlaybook, formatCheck } = await import("../src/kit/check.js");
  const md = await readFile(a.playbook, "utf8").catch(() => {
    throw new Error(`No Playbook at ${a.playbook}.`);
  });
  const r = checkPlaybook(md);
  console.log(`Playbook check: ${a.playbook}\n`);
  console.log(formatCheck(r));
  if (!r.ready) process.exitCode = 2;
}
