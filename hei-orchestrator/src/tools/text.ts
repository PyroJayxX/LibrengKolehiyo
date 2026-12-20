import type { Page } from "../state.js";

export const norm = (s: string) =>
  s.toLowerCase().replace(/[^\p{L}\p{N}\s]/gu, " ").replace(/\s+/g, " ").trim();

/** Evidence must appear in the page text (exact after normalization, or >=70% of 4-word shingles). */
export function isGrounded(evidence: string, pageText: string): boolean {
  const e = norm(evidence);
  if (e.length < 8) return false;
  const t = norm(pageText);
  if (t.includes(e)) return true;
  const w = e.split(" ");
  if (w.length < 5) return false;
  const shingles = new Set<string>();
  for (let i = 0; i + 4 <= w.length; i++) shingles.add(w.slice(i, i + 4).join(" "));
  let hit = 0;
  for (const s of shingles) if (t.includes(s)) hit++;
  return hit / shingles.size >= 0.7;
}

const PRIORITY = /scholar|financial|grant|aid|tuition|fee|admission|apply|discount|sponsor/i;

export const linkScore = (url: string, text: string) => {
  const hay = `${url} ${text}`;
  let s = 0;
  if (/scholar|financial[-_ ]?aid|grant/i.test(hay)) s += 5;
  if (/tuition|fees?/i.test(hay)) s += 3;
  if (/admission|apply|requirement/i.test(hay)) s += 3;
  if (/program|course|college|academics|about/i.test(hay)) s += 1;
  if (/news|event|alumni|login|career|jobs|privacy|facebook|twitter|instagram|youtube/i.test(hay)) s -= 3;
  return s;
};

/** Concatenate pages into a prompt corpus within a char budget, scholarship-ish pages first. */
export function buildCorpus(pages: Page[], budget = 80_000, perPage = 12_000): string {
  const ordered = [...pages].sort(
    (a, b) => Number(PRIORITY.test(b.url + b.title)) - Number(PRIORITY.test(a.url + a.title)),
  );
  let out = "";
  for (const p of ordered) {
    const chunk = `\n=== PAGE: ${p.url}\nTITLE: ${p.title}\n${p.text.slice(0, perPage)}\n`;
    if (out.length + chunk.length > budget) break;
    out += chunk;
  }
  return out;
}
