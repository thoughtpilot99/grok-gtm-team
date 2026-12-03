// Personalizes the 8-bot pack: fills every [YOUR ...] token from the Playbook and zips it.
import { readdir, readFile } from "node:fs/promises";
import { join, relative, sep } from "node:path";
import { strToU8, zipSync } from "fflate";
import { signalById } from "../catalog/signals.js";
import { playbookMd } from "./render.js";

export const TOKENS = [
  "[YOUR COMPANY]",
  "[YOUR OFFER]",
  "[YOUR WEBSITE]",
  "[YOUR ICP TITLES]",
  "[YOUR ICP INDUSTRIES]",
  "[YOUR ICP COMPANY SIZE]",
  "[YOUR CATEGORY WORDS]",
  "[YOUR COMPETITORS]",
  "[YOUR PAINS]",
  "[YOUR PROOF]",
  "[YOUR TOP SIGNALS]",
  "[YOUR EXCLUDE HANDLES]",
  "[YOUR X HANDLE]",
  "[YOUR PLAYBOOK URL]",
  "[YOUR GTM BOARD URL]",
];

const MISSING = "(not found on your site yet: add it to the Playbook)";
const join_ = (arr) => (arr?.length ? arr.join(", ") : MISSING);

export function tokenValues(p) {
  return {
    "[YOUR COMPANY]": p.company,
    "[YOUR OFFER]": p.offer,
    "[YOUR WEBSITE]": p.website,
    "[YOUR ICP TITLES]": join_(p.icp.titles),
    "[YOUR ICP INDUSTRIES]": join_(p.icp.industries),
    "[YOUR ICP COMPANY SIZE]": p.icp.company_size || MISSING,
    "[YOUR CATEGORY WORDS]": join_(p.category_words),
    "[YOUR COMPETITORS]": join_(p.competitors),
    "[YOUR PAINS]": join_(p.pains),
    "[YOUR PROOF]": p.proof.length ? p.proof.map((x) => x.claim).join("; ") : "(none yet: claim no results until you add proof to the Playbook)",
    "[YOUR TOP SIGNALS]": p.top_signals.length ? p.top_signals.map((s) => signalById(s.id)?.name ?? s.id).join("; ") : MISSING,
    "[YOUR EXCLUDE HANDLES]": p.exclude_handles.length ? p.exclude_handles.map((h) => `@${h}`).join(", ") : "(add your team's handles)",
    "[YOUR X HANDLE]": p.x_handle ? `@${p.x_handle}` : "(not set)",
    "[YOUR PLAYBOOK URL]": "/workspace/gtm-team/PLAYBOOK.md",
    "[YOUR GTM BOARD URL]": "your GTM Board sheet (its link is in /workspace/gtm-team/PLAYBOOK.md)",
  };
}

export function fill(text, values) {
  let out = text;
  for (const [token, value] of Object.entries(values)) out = out.split(token).join(value);
  return out;
}

async function walk(dir) {
  const out = [];
  for (const e of await readdir(dir, { withFileTypes: true })) {
    const p = join(dir, e.name);
    if (e.isDirectory()) out.push(...(await walk(p)));
    else if (/\.(md|json|csv|txt)$/i.test(e.name)) out.push(p);
  }
  return out;
}

/** Read the pack template from disk: { "02-signal-bot/PROFILE.md": "..." } */
export async function loadPack(botsDir) {
  const files = {};
  for (const p of await walk(botsDir)) files[relative(botsDir, p).split(sep).join("/")] = await readFile(p, "utf8");
  return files;
}

/** Personalized copy of the pack, plus the filled Playbook at the top. */
export function personalizePack(template, playbook) {
  const values = tokenValues(playbook);
  const files = {};
  for (const [path, text] of Object.entries(template)) files[path] = fill(text, values);
  files["PLAYBOOK.md"] = playbookMd(playbook);
  return files;
}

export function leftoverTokens(files) {
  const left = [];
  for (const [path, text] of Object.entries(files)) {
    for (const m of text.matchAll(/\[YOUR [A-Z ]+\]/g)) left.push(`${path}: ${m[0]}`);
  }
  return left;
}

export function zipPack(files, folder = "gtm-team") {
  const entries = {};
  for (const [path, text] of Object.entries(files)) entries[`${folder}/${path}`] = strToU8(text);
  return zipSync(entries, { level: 6 });
}

export const slug = (s) => String(s || "company").toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "").slice(0, 40) || "company";
