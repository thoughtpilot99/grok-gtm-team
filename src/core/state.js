// Remembers which posts were already surfaced, so the daily digest only shows new hand-raisers.
import { readFile, writeFile, mkdir } from "node:fs/promises";
import { dirname } from "node:path";

const KEEP_DAYS = 45;

export async function loadSeen(path) {
  try {
    const data = JSON.parse(await readFile(path, "utf8"));
    return data && typeof data === "object" && data.posts ? data : { posts: {} };
  } catch {
    return { posts: {} };
  }
}

export async function saveSeen(path, seen, now = new Date()) {
  const cutoff = now.getTime() - KEEP_DAYS * 86400_000;
  for (const [id, iso] of Object.entries(seen.posts)) {
    if (Date.parse(iso) < cutoff) delete seen.posts[id];
  }
  await mkdir(dirname(path), { recursive: true });
  await writeFile(path, JSON.stringify(seen, null, 2));
}

export function markSeen(seen, leads, now = new Date()) {
  for (const l of leads) seen.posts[l.post_id] = now.toISOString();
  return seen;
}

export function isSeen(seen, postId) {
  return Boolean(seen?.posts?.[postId]);
}
