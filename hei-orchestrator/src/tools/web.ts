import * as cheerio from "cheerio";
import type { Page } from "../state.js";

const UA = () => process.env.USER_AGENT || "HEIListingBot/0.1";
const sleep = (ms: number) => new Promise((r) => setTimeout(r, ms));
const robotsCache = new Map<string, string[]>();
let lastHit = 0;

export function rootDomain(host: string): string {
  const parts = host.replace(/^www\./, "").split(".");
  const phSecond = ["edu", "com", "org", "gov", "net"];
  const n = parts[parts.length - 1] === "ph" && phSecond.includes(parts[parts.length - 2]) ? 3 : 2;
  return parts.slice(-n).join(".");
}

export function sameSite(a: string, b: string): boolean {
  try {
    return rootDomain(new URL(a).hostname) === rootDomain(new URL(b).hostname);
  } catch {
    return false;
  }
}

async function disallowed(url: URL): Promise<string[]> {
  const key = url.origin;
  if (robotsCache.has(key)) return robotsCache.get(key)!;
  let rules: string[] = [];
  try {
    const res = await fetch(`${key}/robots.txt`, { headers: { "user-agent": UA() }, signal: AbortSignal.timeout(8000) });
    if (res.ok) {
      let applies = false;
      for (const raw of (await res.text()).split("\n")) {
        const line = raw.split("#")[0].trim();
        const [k, ...v] = line.split(":");
        const val = v.join(":").trim();
        if (/^user-agent$/i.test(k)) applies = val === "*";
        else if (applies && /^disallow$/i.test(k) && val) rules.push(val);
      }
    }
  } catch {
    /* no robots.txt reachable: treat as allowed */
  }
  robotsCache.set(key, rules);
  return rules;
}

export function htmlToPage(url: string, html: string): Page {
  const $ = cheerio.load(html);
  const title = $("title").first().text().trim() || url;

  const links: Page["links"] = [];
  const seen = new Set<string>();
  $("a[href]").each((_, el) => {
    try {
      const u = new URL($(el).attr("href")!, url);
      u.hash = "";
      if (!/^https?:$/.test(u.protocol)) return;
      if (/\.(jpg|jpeg|png|gif|svg|webp|zip|docx?|xlsx?|pptx?|mp4|mp3)$/i.test(u.pathname)) return;
      const href = u.toString();
      if (seen.has(href)) return;
      seen.add(href);
      links.push({ url: href, text: $(el).text().replace(/\s+/g, " ").trim().slice(0, 80) });
    } catch {
      /* bad href */
    }
  });

  $("script,style,noscript,svg,iframe,form").remove();
  $("br").replaceWith("\n");
  $("p,li,h1,h2,h3,h4,h5,h6,tr,div,section,article").append("\n");
  const lines = $("body").text().split("\n").map((l) => l.replace(/\s+/g, " ").trim()).filter(Boolean);
  const dedup = lines.filter((l, i) => l !== lines[i - 1]);
  return { url, title, text: dedup.join("\n"), links: links.slice(0, 200) };
}

/** robots.txt + per-process rate limit. Shared by the static and browser fetchers. */
export async function politeGate(url: URL): Promise<boolean> {
  const rules = await disallowed(url);
  if (rules.some((r) => url.pathname.startsWith(r))) return false;
  const wait = Number(process.env.CRAWL_DELAY_MS ?? 1000) - (Date.now() - lastHit);
  if (wait > 0) await sleep(wait);
  lastHit = Date.now();
  return true;
}

const MIN_TEXT = 400; // below this we assume the page is JS-rendered

/**
 * Polite fetch: honors robots.txt, rate-limits, skips non-HTML.
 * With USE_BROWSER=1, pages that come back nearly empty are re-read in a real browser (Playwright).
 */
export async function fetchPage(rawUrl: string): Promise<Page | null> {
  let page: Page | null = null;
  try {
    const url = new URL(rawUrl);
    if (!(await politeGate(url))) return null;
    const res = await fetch(url, {
      headers: { "user-agent": UA(), accept: "text/html" },
      redirect: "follow",
      signal: AbortSignal.timeout(20000),
    });
    if (res.ok && (res.headers.get("content-type") || "").includes("text/html"))
      page = htmlToPage(res.url || rawUrl, await res.text());
  } catch {
    /* fall through to browser if enabled */
  }
  if ((!page || page.text.length < MIN_TEXT) && process.env.USE_BROWSER === "1") {
    const { browserFetchPage } = await import("./browser.js");
    return (await browserFetchPage(rawUrl)) ?? page;
  }
  return page;
}

export async function tavilySearch(query: string) {
  const key = process.env.TAVILY_API_KEY;
  if (!key) throw new Error("No URL given and TAVILY_API_KEY is not set. Pass --url or set TAVILY_API_KEY.");
  const res = await fetch("https://api.tavily.com/search", {
    method: "POST",
    headers: { "content-type": "application/json", authorization: `Bearer ${key}` },
    body: JSON.stringify({ query, max_results: 6 }),
  });
  if (!res.ok) throw new Error(`Tavily search failed: ${res.status}`);
  const data = (await res.json()) as { results: { title: string; url: string; content: string }[] };
  return data.results.map((r) => ({ title: r.title, url: r.url, snippet: r.content.slice(0, 200) }));
}

/** Tavily when a key is set; otherwise a Playwright DuckDuckGo fallback if USE_BROWSER=1. */
export async function searchWeb(query: string) {
  if (process.env.TAVILY_API_KEY) return tavilySearch(query);
  if (process.env.USE_BROWSER === "1") {
    const { browserSearch } = await import("./browser.js");
    return browserSearch(query);
  }
  throw new Error("No URL given. Set TAVILY_API_KEY, or USE_BROWSER=1 for the browser fallback, or pass --url.");
}
