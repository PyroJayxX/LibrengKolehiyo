import { parse } from "csv-parse/sync";
import { norm } from "./tools/text.js";

export interface SchoolRow {
  name: string;
  type?: "public" | "private";
  url?: string;
  meta: { region?: string; province?: string; city?: string; phone?: string };
}

const EMPTY = /^(n\/?a|none|no website|-+|\.|null)?$/i;

/** "abe.edu.ph" -> "https://abe.edu.ph". Returns undefined for blanks/garbage. */
export function normalizeUrl(raw: string | undefined): string | undefined {
  const first = (raw ?? "").trim().split(/[\s,;]+/)[0] ?? "";
  if (EMPTY.test(first)) return undefined;
  try {
    const u = new URL(/^https?:\/\//i.test(first) ? first : `https://${first}`);
    return u.hostname.includes(".") ? u.toString() : undefined;
  } catch {
    return undefined;
  }
}

/** Parses the CHED-style list: REGION, INSTITUTION NAME, INSTITUTION TYPE, PROVINCE, MUNICIPALITY/CITY, WEBSITE ADDRESS, FAX/TELEPHONE NO. */
export function parseSchoolsCsv(text: string): SchoolRow[] {
  const rows: Record<string, string>[] = parse(text, {
    columns: (h: string[]) => h.map((x) => x.trim().toUpperCase()),
    bom: true, skip_empty_lines: true, relax_column_count: true, trim: true,
  });
  const seen = new Set<string>();
  const out: SchoolRow[] = [];
  for (const r of rows) {
    const name = r["INSTITUTION NAME"];
    if (!name) continue;
    const key = norm(name) + "|" + norm(r["MUNICIPALITY/CITY"] ?? "");
    if (seen.has(key)) continue; // same school listed twice
    seen.add(key);
    const t = r["INSTITUTION TYPE"] ?? "";
    out.push({
      name,
      // CHED lists "Private" vs SUC/LUC/Public variants
      type: /private/i.test(t) ? "private" : t ? "public" : undefined,
      url: normalizeUrl(r["WEBSITE ADDRESS"]),
      meta: {
        region: r["REGION"] || undefined, province: r["PROVINCE"] || undefined,
        city: r["MUNICIPALITY/CITY"] || undefined, phone: r["FAX/TELEPHONE NO."] || undefined,
      },
    });
  }
  return out;
}
