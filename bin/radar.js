#!/usr/bin/env node
// Hand-Raiser Radar CLI. Usage: XAI_API_KEY=... node bin/radar.js [--config radar.config.json] [--out out] [--dry-run]
import { parseArgs } from "node:util";
import { mkdir, writeFile } from "node:fs/promises";
import { join } from "node:path";
import { loadConfig } from "../src/core/config.js";
import { buildMissions, missionPrompt } from "../src/core/queries.js";
import { runRadar } from "../src/core/radar.js";
import { isSeen, loadSeen, markSeen, saveSeen } from "../src/core/state.js";
import { QUIET_LINE, routinePrompt, toCsv, toMarkdown } from "../src/core/output.js";
import { existsSync } from "node:fs";
import { fileURLToPath } from "node:url";

// Load the repo's .env (git-ignored) so XAI_API_KEY works without exporting it.
const ENV_FILE = fileURLToPath(new URL("../.env", import.meta.url));
if (!process.env.XAI_API_KEY && existsSync(ENV_FILE)) process.loadEnvFile(ENV_FILE);

const HELP = `Hand-Raiser Radar: finds buyers asking for what you sell on X, ranks them, drafts replies.

  --config <path>        config file (default: radar.config.json)
  --out <dir>            where digests go (default: out)
  --state <path>         memory of surfaced posts (default: .radar/seen.json)
  --lookback-hours <n>   override the config window
  --no-drafts            skip reply/DM drafting
  --reset-state          forget previously surfaced posts first
  --dry-run              print the searches and prompts, call nothing
  --routine              print the zero-code Grok routine for this config
  --help

Env: XAI_API_KEY (required), SLACK_WEBHOOK_URL (optional: post the digest to Slack)`;

const { values: args } = parseArgs({
  options: {
    config: { type: "string", default: "radar.config.json" },
    out: { type: "string", default: "out" },
    state: { type: "string", default: ".radar/seen.json" },
    "lookback-hours": { type: "string" },
    "no-drafts": { type: "boolean", default: false },
    "reset-state": { type: "boolean", default: false },
    "dry-run": { type: "boolean", default: false },
    routine: { type: "boolean", default: false },
    help: { type: "boolean", default: false },
  },
});

async function main() {
  if (args.help) return console.log(HELP);
  const config = await loadConfig(args.config);
  if (args["lookback-hours"]) config.lookback_hours = Number(args["lookback-hours"]);

  if (args.routine) return console.log(routinePrompt(config));
  if (args["dry-run"]) {
    for (const m of buildMissions(config)) {
      console.log(`\n=== ${m.intent} (${m.from_date} → ${m.to_date})\n${missionPrompt(m, config)}`);
    }
    return;
  }

  if (!process.env.XAI_API_KEY) {
    throw new Error("XAI_API_KEY is not set. Create one at https://console.x.ai, then: export XAI_API_KEY=xai-...\n  (Try --dry-run or --routine to see what it will do without a key.)");
  }
  const seen = args["reset-state"] ? { posts: {} } : await loadSeen(args.state);
  const started = Date.now();
  const run = await runRadar({
    config,
    apiKey: process.env.XAI_API_KEY,
    isNew: (id) => !isSeen(seen, id),
    drafts: !args["no-drafts"],
    onProgress: (m) => console.error(`· ${m}`),
  });

  const md = toMarkdown(run);
  const stamp = run.ran_at.slice(0, 16).replace(/[:T]/g, "-");
  await mkdir(args.out, { recursive: true });
  await writeFile(join(args.out, `radar-${stamp}.md`), md);
  await writeFile(join(args.out, `radar-${stamp}.json`), JSON.stringify(run, null, 2));
  if (run.leads.length) await writeFile(join(args.out, `radar-${stamp}.csv`), toCsv(run.leads));

  markSeen(seen, run.leads);
  await saveSeen(args.state, seen);

  console.log(md);
  console.error(`· Done in ${Math.round((Date.now() - started) / 1000)}s. Files in ${args.out}/radar-${stamp}.*`);

  if (process.env.SLACK_WEBHOOK_URL) await postSlack(process.env.SLACK_WEBHOOK_URL, run, md);
}

async function postSlack(url, run, md) {
  const text = run.leads.length ? md.slice(0, 38000) : QUIET_LINE;
  const res = await fetch(url, { method: "POST", headers: { "content-type": "application/json" }, body: JSON.stringify({ text }) });
  if (!res.ok) console.error(`· Slack post failed: ${res.status}`);
}

main().catch((err) => {
  console.error(`✗ ${err.message}`);
  process.exit(1);
});
