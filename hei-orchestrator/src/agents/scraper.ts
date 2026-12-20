import { LinkPickSchema, SchoolUrlPickSchema } from "../schemas.js";
import type { Deps } from "../deps.js";
import type { Page, S } from "../state.js";
import { sameSite } from "../tools/web.js";
import { linkScore } from "../tools/text.js";

const MAX_ROUNDS = 3;

async function resolveUrl(deps: Deps, name: string): Promise<string> {
  if (!deps.search) throw new Error("No URL supplied and no search tool configured.");
  const results = await deps.search(`${name} Philippines official website admissions`);
  const pick = await deps.llm.generate({
    role: "scraper",
    name: "school_url_pick",
    schema: SchoolUrlPickSchema,
    system: "Pick the OFFICIAL website homepage of the named Philippine higher education institution. Never pick Wikipedia, social media, news, or aggregator sites. Return null if unsure.",
    user: `School: ${name}\n\nResults:\n${results.map((r) => `- ${r.url} | ${r.title} | ${r.snippet}`).join("\n")}`,
  });
  if (!pick.url) throw new Error(`Could not identify the official site for "${name}". Pass --url.`);
  return pick.url;
}

export const scraperNode = (deps: Deps) => async (s: S): Promise<Partial<S>> => {
  const log: string[] = [];
  const maxPages = deps.maxPages ?? Number(process.env.MAX_PAGES_PER_SCHOOL ?? 12);
  const retryHint = s.feedback.scraper;
  const budget = maxPages + (retryHint ? 6 : 0);

  const known = new Map<string, Page>(s.pages.map((p) => [p.url, p]));
  let start = s.schoolUrl;
  if (!start && !known.size) {
    start = await resolveUrl(deps, s.schoolName);
    log.push(`scraper: resolved ${s.schoolName} -> ${start}`);
  }

  const fresh: Page[] = [];
  const tried = new Set(known.keys());
  const fetchAll = async (urls: string[]) => {
    const pages = await Promise.all(urls.map((u) => deps.fetchPage(u)));
    for (const [idx, p] of pages.entries()) {
      tried.add(urls[idx]);
      if (p && !known.has(p.url)) { known.set(p.url, p); fresh.push(p); }
    }
  };

  if (start && !known.size) {
    await fetchAll([start]);
    if (!known.size && deps.search) {
      // the CSV website may be dead or outdated: try finding the current official site
      try {
        const found = await resolveUrl(deps, s.schoolName);
        log.push(`scraper: ${start} unreachable, searched instead -> ${found}`);
        start = found;
        await fetchAll([found]);
      } catch { /* fall through to the error below */ }
    }
  }
  const base = start ?? [...known.keys()][0];

  for (let round = 0; round < MAX_ROUNDS && known.size < budget; round++) {
    const seeds = round === 0 ? [...known.values()] : fresh.slice(-6);
    const candidates = new Map<string, string>();
    for (const p of seeds)
      for (const l of p.links)
        if (!tried.has(l.url) && sameSite(l.url, base)) candidates.set(l.url, l.text);
    if (!candidates.size) break;

    const ranked = [...candidates].sort((a, b) => linkScore(b[0], b[1]) - linkScore(a[0], a[1])).slice(0, 80);
    const room = Math.min(5, budget - known.size);
    let picks: string[];
    try {
      const res = await deps.llm.generate({
        role: "scraper",
        name: "link_pick",
        schema: LinkPickSchema,
        system:
          "You choose which pages of a Philippine college/university website to read next. Goal: find scholarships (names, benefits, eligibility, required documents, how to apply, deadlines), tuition/fees, admission requirements, and programs offered. Return only URLs from the list, best first.",
        user:
          `School: ${s.schoolName}\nPick up to ${room} URLs.\n` +
          (retryHint ? `A reviewer says we are missing: ${retryHint}\n` : "") +
          `Already read: ${[...known.keys()].join(", ")}\n\nCandidates:\n${ranked.map(([u, t]) => `${u} | ${t}`).join("\n")}`,
      });
      picks = res.urls.filter((u) => candidates.has(u)).slice(0, room);
    } catch {
      picks = [];
    }
    if (!picks.length) picks = ranked.filter(([u, t]) => linkScore(u, t) > 0).slice(0, room).map(([u]) => u);
    if (!picks.length) break;
    await fetchAll(picks);
  }

  log.push(`scraper: ${fresh.length} new pages, ${known.size} total`);
  if (!known.size) throw new Error(`Scraper could not fetch any page for ${s.schoolName} (robots.txt, JS-only site, or network).`);
  return { pages: fresh, schoolUrl: base, log };
};
