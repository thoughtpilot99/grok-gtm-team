// Minimal client for xAI's Responses API (https://docs.grok.com). No SDK, just fetch.

const XAI_URL = () => `${(process.env.XAI_BASE_URL || "https://api.x.ai/v1").replace(/\/$/, "")}/responses`;

/** USD per 1M tokens [input, output], plus x_search at $5 per 1k posts returned. Source: docs.grok.com/docs/models, Dec 2026. */
export const PRICES = {
  "grok-4.7": [2, 6],
  "grok-4.6": [2, 6],
  "grok-4.5": [2, 6],
  "grok-4.3": [1.25, 2.5],
  "grok-4.20-0309-reasoning": [1.25, 2.5],
  "grok-4.20-0309-non-reasoning": [1.25, 2.5],
};
export const X_SEARCH_USD_PER_POST = 5 / 1000;

export async function createResponse({ apiKey, body, fetchImpl = fetch, timeoutMs = 240_000 }) {
  if (!apiKey) throw new Error("XAI_API_KEY is not set. Get one at console.x.ai and export it.");
  const res = await fetchImpl(XAI_URL(), {
    method: "POST",
    headers: { "content-type": "application/json", authorization: `Bearer ${apiKey}` },
    body: JSON.stringify(body),
    signal: AbortSignal.timeout(timeoutMs),
  });
  const text = await res.text();
  if (!res.ok) {
    throw new Error(`xAI API ${res.status}: ${text.slice(0, 400)}`);
  }
  try {
    return JSON.parse(text);
  } catch {
    throw new Error(`xAI API returned non-JSON: ${text.slice(0, 200)}`);
  }
}

/** All assistant text in a Responses API payload. */
export function outputText(resp) {
  if (typeof resp?.output_text === "string" && resp.output_text) return resp.output_text;
  const parts = [];
  for (const item of resp?.output ?? []) {
    if (item.type !== "message") continue;
    for (const c of item.content ?? []) {
      if (typeof c.text === "string") parts.push(c.text);
    }
  }
  return parts.join("\n");
}

/** Every URL the model actually retrieved: annotations on output text plus any top-level citations list. */
export function citedUrls(resp) {
  const urls = new Set();
  for (const u of resp?.citations ?? []) urls.add(typeof u === "string" ? u : u?.url);
  for (const item of resp?.output ?? []) {
    for (const c of item.content ?? []) {
      for (const a of c.annotations ?? []) if (a?.url) urls.add(a.url);
    }
  }
  urls.delete(undefined);
  return [...urls];
}

/** X post id from any x.com / twitter.com status URL, else null. */
export function postId(url) {
  const m = /(?:x|twitter)\.com\/(?:[^/]+\/)?(?:i\/web\/)?status(?:es)?\/(\d{5,25})/i.exec(String(url ?? ""));
  return m ? m[1] : null;
}

/** Count of X server-side tool calls if the API reports it. */
export function toolCalls(resp) {
  const u = resp?.usage?.server_side_tool_usage_details ?? resp?.usage?.server_side_tool_usage;
  if (u && typeof u === "object") {
    const n = Object.entries(u).filter(([k]) => /x_search|x/i.test(k)).reduce((s, [, v]) => s + (Number(v) || 0), 0);
    if (n) return n;
  }
  return (resp?.output ?? []).filter((i) => /x_search/i.test(i.type ?? "") || /x_search/i.test(i.name ?? "")).length;
}

export function tokenUsage(resp) {
  const u = resp?.usage ?? {};
  return {
    input: Number(u.input_tokens ?? u.prompt_tokens ?? 0),
    output: Number(u.output_tokens ?? u.completion_tokens ?? 0),
  };
}

export function tokenCostUsd(model, usage) {
  const [pin, pout] = PRICES[model] ?? PRICES["grok-4.3"];
  return (usage.input * pin + usage.output * pout) / 1_000_000;
}

/** Pull the first JSON array or object out of model text, tolerating code fences and stray prose. */
export function extractJson(text) {
  if (!text) return null;
  const fenced = /```(?:json)?\s*([\s\S]*?)```/i.exec(text);
  const candidates = [fenced?.[1], text];
  for (const c of candidates) {
    if (!c) continue;
    const t = c.trim();
    try {
      return JSON.parse(t);
    } catch {}
    for (const [open, close] of [["[", "]"], ["{", "}"]]) {
      const s = t.indexOf(open);
      const e = t.lastIndexOf(close);
      if (s !== -1 && e > s) {
        try {
          return JSON.parse(t.slice(s, e + 1));
        } catch {}
      }
    }
  }
  return null;
}
