import { test } from "node:test";
import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import { execFileSync } from "node:child_process";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { strFromU8, unzipSync } from "fflate";
import { TAB_ORDER, boardCsvs, buildBoardXlsx, parseBoardColumns, parseStatuses } from "../src/kit/board.js";
import { checkPlaybook } from "../src/kit/check.js";

const ROOT = join(dirname(fileURLToPath(import.meta.url)), "..");
const read = (p) => readFile(join(ROOT, p), "utf8");

test("board: columns and statuses parse from SETUP.md", async () => {
  const setup = await read("bots/SETUP.md");
  const tabs = parseBoardColumns(setup);
  assert.deepEqual(Object.keys(tabs).filter((t) => TAB_ORDER.includes(t)), TAB_ORDER);
  for (const t of ["Signals", "Accounts", "Contacts", "Drafts", "Replies"]) assert.equal(tabs[t][0], "id", `${t} starts with id`);
  assert.ok(tabs.Drafts.includes("status") && tabs.Drafts.includes("grade"));
  const st = parseStatuses(setup);
  assert.ok(st.Drafts.includes("needs approval"));
  assert.ok(st.Contacts.includes("ready"));
});

test("board: committed GTM-Board.xlsx and CSVs match SETUP.md (rebuild with `gtm board`)", async () => {
  const setup = await read("bots/SETUP.md");
  const committed = new Uint8Array(await readFile(join(ROOT, "board", "GTM-Board.xlsx")));
  assert.deepEqual(committed, buildBoardXlsx(setup), "board/GTM-Board.xlsx is stale: run `node bin/gtm.js board`");
  for (const [name, text] of Object.entries(boardCsvs(setup))) assert.equal(await read(`board/csv/${name}`), text, `${name} is stale`);
  const files = unzipSync(committed);
  const wb = strFromU8(files["xl/workbook.xml"]);
  for (const t of ["Start here", ...TAB_ORDER]) assert.ok(wb.includes(`name="${t}"`), `tab ${t}`);
  assert.ok(strFromU8(files["xl/worksheets/sheet5.xml"]).includes(">draft_answer<") === false); // sheet5 = Drafts
  assert.ok(strFromU8(files["xl/worksheets/sheet5.xml"]).includes(">needs") === false);
  assert.ok(strFromU8(files["xl/worksheets/sheet6.xml"]).includes(">draft_answer<")); // sheet6 = Replies
});

test("check: the blank template is not ready, the example Playbook is", async () => {
  const blank = checkPlaybook(await read("PLAYBOOK.md"));
  assert.equal(blank.ready, false);
  assert.ok(blank.missingRequired.some((r) => r.heading === "What we sell"));
  assert.ok(blank.results.find((r) => r.heading.startsWith("Top signals")).note === "no signal keys picked");

  const example = checkPlaybook(await read("examples/acme/PLAYBOOK.md"));
  assert.equal(example.ready, true, JSON.stringify(example.missingRequired));
});

test("check: unknown signal keys are flagged", () => {
  const md = "## Top signals (Signal Bot watches these)\n1. `funding` new budget\n2. `mind-reading` nope\n";
  const r = checkPlaybook(md).results.find((x) => x.heading.startsWith("Top signals"));
  assert.equal(r.ok, false);
  assert.match(r.note, /mind-reading/);
});

test("cli: every command loads and prints help without an API key", () => {
  const run = (...args) => execFileSync(process.execPath, [join(ROOT, "bin", "gtm.js"), ...args], { encoding: "utf8", env: { ...process.env, XAI_API_KEY: "" } });
  assert.match(run("--help"), /gtm board/);
  assert.match(run("setup", "--url", "acme.example", "--dry-run"), /Playbook prompt/);
  assert.match(run("check", "--playbook", join(ROOT, "examples", "acme", "PLAYBOOK.md")), /Ready/);
});
