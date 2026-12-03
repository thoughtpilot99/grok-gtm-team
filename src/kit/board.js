// Builds the GTM Board as a real .xlsx (6 tabs + a "Start here" tab), straight from bots/SETUP.md,
// so the sheet the bots write to can never drift from the columns they were told to use.
// Upload it to Google Drive and it opens as a Google Sheet with every tab ready.
import { strToU8, zipSync } from "fflate";

export const TAB_ORDER = ["Signals", "Accounts", "Contacts", "Drafts", "Replies", "Scoreboard"];

/** Parse the "| Tab | Columns |" table in SETUP.md into { Signals: [...], ... }. */
export function parseBoardColumns(setupMd) {
  const start = setupMd.indexOf("| Tab | Columns |");
  if (start === -1) throw new Error("SETUP.md has no '| Tab | Columns |' table.");
  const tabs = {};
  for (const line of setupMd.slice(start).split(/\r?\n/).slice(2)) {
    if (!line.startsWith("|")) break;
    const [, tab, cols] = line.split("|").map((s) => s.trim());
    tabs[tab] = cols.split(",").map((c) => c.trim()).filter(Boolean);
  }
  for (const t of TAB_ORDER) if (!tabs[t]?.length) throw new Error(`SETUP.md is missing columns for the ${t} tab.`);
  return tabs;
}

/** Parse "Status values, by tab" bullets: { Signals: ["new", ...], ... } */
export function parseStatuses(setupMd) {
  const out = {};
  for (const m of setupMd.matchAll(/^- \*\*(\w+):\*\* (.+)$/gm)) {
    if (!TAB_ORDER.includes(m[1])) continue;
    out[m[1]] = m[2].split(".")[0].split(",").map((s) => s.replace(/\(.*?\)/g, "").trim()).filter(Boolean);
  }
  return out;
}

const esc = (s) => String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
const colName = (i) => {
  let n = i + 1;
  let s = "";
  while (n > 0) {
    const r = (n - 1) % 26;
    s = String.fromCharCode(65 + r) + s;
    n = Math.floor((n - 1) / 26);
  }
  return s;
};

function sheetXml(rows, { header = true, widths = [] } = {}) {
  const cols = widths.length ? `<cols>${widths.map((w, i) => `<col min="${i + 1}" max="${i + 1}" width="${w}" customWidth="1"/>`).join("")}</cols>` : "";
  const pane = header ? `<sheetViews><sheetView workbookViewId="0"><pane ySplit="1" topLeftCell="A2" activePane="bottomLeft" state="frozen"/></sheetView></sheetViews>` : "";
  const body = rows
    .map((row, r) => `<row r="${r + 1}">${row.map((v, c) => `<c r="${colName(c)}${r + 1}" t="inlineStr"${header && r === 0 ? ' s="1"' : ""}><is><t xml:space="preserve">${esc(v)}</t></is></c>`).join("")}</row>`)
    .join("");
  return `<?xml version="1.0" encoding="UTF-8" standalone="yes"?><worksheet xmlns="http://schemas.openxmlformats.org/spreadsheetml/2006/main">${pane}${cols}<sheetData>${body}</sheetData></worksheet>`;
}

export function startHereRows(tabs, statuses) {
  const rows = [
    ["GTM Board: the shared sheet your 8 Grok bots read and write"],
    [""],
    ["How to use it"],
    ["1. Upload this file to Google Drive and open it with Google Sheets (File > Save as Google Sheets)."],
    ["2. Share it with the Google account your Grok bots use, as Editor."],
    ["3. Paste its link into PLAYBOOK.md under '## GTM Board'."],
    ["4. Do not rename tabs or columns. The bots read them by name. Do not add sample rows."],
    [""],
    ["Tab", "Written by", "Read by", "Status values"],
  ];
  const who = {
    Signals: ["Signal Bot", "List Bot, GTM Chief"],
    Accounts: ["List Bot", "Outbound Bot, Ads Bot, RevOps Bot"],
    Contacts: ["List Bot", "Outbound Bot, Sales Bot"],
    Drafts: ["Signal, Outbound, Content, Ads, Sales, RevOps", "GTM Chief (8:00 approval list)"],
    Replies: ["Sales Bot", "GTM Chief, RevOps Bot"],
    Scoreboard: ["RevOps Bot", "You, GTM Chief"],
  };
  for (const t of TAB_ORDER) rows.push([t, ...who[t], (statuses[t] ?? []).join(", ")]);
  rows.push([""], ["Columns"]);
  for (const t of TAB_ORDER) rows.push([t, tabs[t].join(", ")]);
  return rows;
}

export function buildBoardXlsx(setupMd) {
  const tabs = parseBoardColumns(setupMd);
  const statuses = parseStatuses(setupMd);
  const sheets = [
    { name: "Start here", xml: sheetXml(startHereRows(tabs, statuses), { header: false, widths: [14, 46, 36, 70] }) },
    ...TAB_ORDER.map((t) => ({ name: t, xml: sheetXml([tabs[t]], { widths: tabs[t].map((c) => Math.max(12, Math.min(40, c.length + 6))) }) })),
  ];
  const files = {
    "[Content_Types].xml": `<?xml version="1.0" encoding="UTF-8" standalone="yes"?><Types xmlns="http://schemas.openxmlformats.org/package/2006/content-types"><Default Extension="rels" ContentType="application/vnd.openxmlformats-package.relationships+xml"/><Default Extension="xml" ContentType="application/xml"/><Override PartName="/xl/workbook.xml" ContentType="application/vnd.openxmlformats-officedocument.spreadsheetml.sheet.main+xml"/><Override PartName="/xl/styles.xml" ContentType="application/vnd.openxmlformats-officedocument.spreadsheetml.styles+xml"/>${sheets.map((_, i) => `<Override PartName="/xl/worksheets/sheet${i + 1}.xml" ContentType="application/vnd.openxmlformats-officedocument.spreadsheetml.worksheet+xml"/>`).join("")}</Types>`,
    "_rels/.rels": `<?xml version="1.0" encoding="UTF-8" standalone="yes"?><Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships"><Relationship Id="rId1" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/officeDocument" Target="xl/workbook.xml"/></Relationships>`,
    "xl/workbook.xml": `<?xml version="1.0" encoding="UTF-8" standalone="yes"?><workbook xmlns="http://schemas.openxmlformats.org/spreadsheetml/2006/main" xmlns:r="http://schemas.openxmlformats.org/officeDocument/2006/relationships"><sheets>${sheets.map((s, i) => `<sheet name="${esc(s.name)}" sheetId="${i + 1}" r:id="rId${i + 1}"/>`).join("")}</sheets></workbook>`,
    "xl/_rels/workbook.xml.rels": `<?xml version="1.0" encoding="UTF-8" standalone="yes"?><Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships">${sheets.map((_, i) => `<Relationship Id="rId${i + 1}" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/worksheet" Target="worksheets/sheet${i + 1}.xml"/>`).join("")}<Relationship Id="rId${sheets.length + 1}" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/styles" Target="styles.xml"/></Relationships>`,
    "xl/styles.xml": `<?xml version="1.0" encoding="UTF-8" standalone="yes"?><styleSheet xmlns="http://schemas.openxmlformats.org/spreadsheetml/2006/main"><fonts count="2"><font><sz val="11"/><name val="Calibri"/></font><font><b/><sz val="11"/><name val="Calibri"/></font></fonts><fills count="2"><fill><patternFill patternType="none"/></fill><fill><patternFill patternType="gray125"/></fill></fills><borders count="1"><border/></borders><cellStyleXfs count="1"><xf/></cellStyleXfs><cellXfs count="2"><xf xfId="0"/><xf xfId="0" fontId="1" applyFont="1"/></cellXfs><cellStyles count="1"><cellStyle name="Normal" xfId="0" builtinId="0"/></cellStyles></styleSheet>`,
  };
  sheets.forEach((s, i) => (files[`xl/worksheets/sheet${i + 1}.xml`] = s.xml));
  const entries = {};
  // Fixed mtime so the file is byte-identical on every rebuild (the test compares it).
  for (const [p, x] of Object.entries(files)) entries[p] = [strToU8(x), { mtime: new Date("2026-01-01T00:00:00Z") }];
  return zipSync(entries, { level: 6 });
}

/** One CSV per tab (header row only), for people who prefer File > Import. */
export function boardCsvs(setupMd) {
  const tabs = parseBoardColumns(setupMd);
  return Object.fromEntries(TAB_ORDER.map((t) => [`${t.toLowerCase()}.csv`, tabs[t].join(",") + "\n"]));
}
