import { htmlToPage, politeGate } from "./web.js";
import type { Page } from "../state.js";

// Playwright is loaded lazily so the rest of the project works without it.
// One-time setup: npx playwright install chromium
let browserP: Promise<any> | undefined;
const getBrowser = () =>
  (browserP ??= import("playwright").then((pw) => pw.chromium.launch({ headless: process.env.HEADFUL !== "1" })));

export async function closeBrowser() {
  if (!browserP) return;
  const b = await browserP;
  browserP = undefined;
  await b.close();
}

async function withPage<T>(fn: (page: any) => Promise<T>): Promise<T> {
  const ctx = await (await getBrowser()).newContext({ userAgent: process.env.USER_AGENT || undefined, locale: "en-PH" });
  try {
    return await fn(await ctx.newPage());
  } finally {
    await ctx.close();
  }
}

/** Renders the page with JS, then reuses the same HTML->text/links extraction as the static fetcher. */
export async function browserFetchPage(rawUrl: string): Promise<Page | null> {
  try {
    if (!(await politeGate(new URL(rawUrl)))) return null;
    return await withPage(async (page) => {
      const res = await page.goto(rawUrl, { waitUntil: "networkidle", timeout: 30000 });
      if (!res || !res.ok()) return null;
      return htmlToPage(page.url(), await page.content());
    });
  } catch {
    return null;
  }
}

/** Free search fallback. Fragile by nature: DuckDuckGo may show a CAPTCHA, in which case we return []. */
export async function browserSearch(query: string) {
  return withPage(async (page) => {
    await page.goto(`https://html.duckduckgo.com/html/?q=${encodeURIComponent(query)}`, { timeout: 30000 });
    return (await page.$$eval("a.result__a", (as: any[]) =>
      as.slice(0, 6).map((a) => ({ title: a.textContent?.trim() ?? "", href: a.getAttribute("href") ?? "" })),
    ))
      .map((r: { title: string; href: string }) => {
        try {
          const u = new URL(r.href, "https://duckduckgo.com");
          return { title: r.title, url: u.searchParams.get("uddg") ?? u.toString(), snippet: "" };
        } catch {
          return null;
        }
      })
      .filter(Boolean) as { title: string; url: string; snippet: string }[];
  });
}
