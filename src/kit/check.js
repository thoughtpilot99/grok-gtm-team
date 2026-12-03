// `gtm check`: reads PLAYBOOK.md and says, section by section, whether the bots have what they need.
// A bot with an empty Playbook section either stops or asks; this finds the gaps before the first run.
import { SIGNAL_IDS } from "../catalog/signals.js";

// Section heading (as written by day-one-setup / render.js) -> who needs it and how bad a gap is.
export const SECTIONS = [
  { heading: "What we sell", bots: "all", level: "required" },
  { heading: "Who we sell to", bots: "Signal, List, Outbound", level: "required" },
  { heading: "Words buyers use for us", bots: "Signal, Content", level: "required" },
  { heading: "Their pains, in their words", bots: "Signal, Outbound, Content", level: "required" },
  { heading: "Competitors", bots: "Signal, Outbound", level: "recommended" },
  { heading: "Proof we may cite (and nothing else)", bots: "Outbound, Content, Sales", level: "recommended" },
  { heading: "Voice", bots: "Outbound, Content, Sales", level: "recommended" },
  { heading: "Top signals (Signal Bot watches these)", bots: "Signal, GTM Chief", level: "required" },
  { heading: "Never prospect", bots: "Signal, List", level: "required" },
  { heading: "Champions and past customers (for job-change signals)", bots: "Signal (job-change play)", level: "optional" },
  { heading: "LinkedIn watchlist (Signal Bot pulls engagers from these)", bots: "Signal (LinkedIn engagers)", level: "optional" },
  { heading: "GTM Board", bots: "all", level: "required" },
];

// Text the template and the generator leave behind when nothing real was filled in.
const PLACEHOLDER = /^\s*(?:[-*]\s*|\d+\.\s*)?(?:\(.*\)|_.*_|add (?:them|it)\.?|.*: (?:add (?:them|it)|\(e\.g\..*\))|\| *\| *\| *\|.*)\s*$/i;

export function splitSections(md) {
  const out = {};
  let cur = null;
  for (const line of md.split(/\r?\n/)) {
    const h = /^##\s+(.+?)\s*$/.exec(line);
    if (h) {
      cur = h[1];
      out[cur] = [];
    } else if (cur) out[cur].push(line);
  }
  return out;
}

const realLines = (lines) => lines.filter((l) => l.trim() && !PLACEHOLDER.test(l) && !/^\|[-| ]+\|$/.test(l.trim()));

export function checkPlaybook(md) {
  const sections = splitSections(md);
  const results = [];
  for (const s of SECTIONS) {
    const lines = sections[s.heading];
    if (!lines) {
      results.push({ ...s, ok: false, note: "section is missing" });
      continue;
    }
    const real = realLines(lines);
    let ok = real.length > 0;
    let note = ok ? `${real.length} line${real.length === 1 ? "" : "s"}` : "still the template text";

    if (s.heading === "Who we sell to") {
      const titles = lines.find((l) => /\*\*Titles:\*\*/.test(l)) ?? "";
      ok = /\*\*Titles:\*\*\s*(?!\(|add)\S/.test(titles);
      note = ok ? "titles set" : "buyer titles missing";
    }
    if (s.heading.startsWith("Top signals")) {
      // Real entries look like "1. `funding` Raised a priced round: why". The template line is "(...)" and is skipped.
      const keys = [...real.join("\n").matchAll(/^\s*\d+\.\s*`([a-z][a-z-]+)`/gm)].map((m) => m[1]).filter((k) => k !== "key");
      const unknown = keys.filter((k) => !SIGNAL_IDS.has(k));
      ok = keys.length > 0 && unknown.length === 0;
      note = !keys.length ? "no signal keys picked" : unknown.length ? `unknown keys: ${unknown.join(", ")}` : `${keys.length} signals`;
    }
    if (s.heading.startsWith("LinkedIn watchlist")) {
      const urls = lines.filter((l) => /https:\/\/(?:www\.)?linkedin\.com\/(?:in|company)\//.test(l)).length;
      ok = urls > 0;
      note = ok ? `${urls} profile${urls === 1 ? "" : "s"}` : "no LinkedIn URLs yet (LinkedIn engagers stay off)";
    }
    if (s.heading === "GTM Board") {
      ok = lines.some((l) => /https:\/\/docs\.google\.com\/spreadsheets\//.test(l));
      note = ok ? "sheet linked" : "no Google Sheets link yet (run `gtm board`, upload it, paste the link)";
    }
    results.push({ ...s, ok, note });
  }
  const missingRequired = results.filter((r) => !r.ok && r.level === "required");
  return { results, ready: missingRequired.length === 0, missingRequired };
}

export function formatCheck({ results, ready }) {
  const mark = (r) => (r.ok ? "ok  " : r.level === "required" ? "MISS" : "todo");
  const lines = results.map((r) => `  ${mark(r)}  ${r.heading.padEnd(58)} ${r.note}${r.ok ? "" : `  (needed by: ${r.bots})`}`);
  lines.push("");
  lines.push(ready ? "Ready: every required section is filled. Tell the GTM Chief: Dry run the whole team for today, no writes." : "Not ready: fill the MISS sections, or tell the GTM Chief: Run day-one-setup for https://yourcompany.com");
  return lines.join("\n");
}
