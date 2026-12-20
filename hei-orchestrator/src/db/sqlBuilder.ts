import type { Extracted, Listing } from "../schemas.js";
import { norm } from "../tools/text.js";

/** Tables the pipeline is allowed to touch. QC enforces this. */
export const ALLOWED_TABLES = ["institutions", "scholarships"];

export const slugify = (s: string) =>
  s.toLowerCase().normalize("NFKD").replace(/[\u0300-\u036f]/g, "").replace(/[^a-z0-9]+/g, "-").replace(/^-+|-+$/g, "");

const str = (v: string | null | undefined) => (v == null || v === "" ? "NULL" : `'${v.replace(/\0/g, "").replace(/'/g, "''")}'`);
const json = (v: unknown) => str(JSON.stringify(v));
const now = () => `'${new Date().toISOString()}'`;

const upsert = (table: string, cols: Record<string, string>, conflict: string[], noUpdate: string[] = []) => {
  const names = Object.keys(cols);
  const set = names.filter((c) => !conflict.includes(c) && !noUpdate.includes(c)).map((c) => `${c} = excluded.${c}`);
  return (
    `INSERT INTO ${table} (${names.join(", ")})\nVALUES (${names.map((n) => cols[n]).join(", ")})\n` +
    `ON CONFLICT(${conflict.join(", ")}) DO UPDATE SET ${set.join(", ")};`
  );
};

/**
 * Deterministic SQL compiler. The LLM never writes raw SQL: it produces validated JSON,
 * and this function turns it into escaped, idempotent upserts.
 */
export function buildSql(extracted: Extracted, listing: Listing, sourceUrls: string[]): string {
  const i = extracted.institution;
  const slug = slugify(i.name);
  const out: string[] = [`-- ${i.name} (${slug}) generated ${new Date().toISOString()}`];

  out.push(
    upsert(
      "institutions",
      {
        slug: str(slug), name: str(i.name), short_name: str(i.shortName), type: str(i.type),
        category: str(i.category), city: str(i.city), province: str(i.province), region: str(i.region),
        website: str(i.website), description: str(i.description), programs_json: json(i.programs),
        tuition_note: str(i.tuitionNote), contact_email: str(i.contactEmail), contact_phone: str(i.contactPhone),
        address: str(i.address), headline: str(listing.headline), summary: str(listing.summary),
        highlights_json: json(listing.highlights), scholarships_overview: str(listing.scholarshipsOverview),
        disclaimer: str(listing.disclaimer), source_urls_json: json(sourceUrls), updated_at: now(),
      },
      ["slug"],
    ),
  );

  const instId = `(SELECT id FROM institutions WHERE slug = ${str(slug)})`;
  const guides = new Map(listing.scholarshipGuides.map((g) => [norm(g.scholarshipName), g]));
  const keepSlugs: string[] = [];

  for (const s of extracted.scholarships) {
    const g = guides.get(norm(s.name));
    const sSlug = slugify(s.name);
    keepSlugs.push(str(sSlug));
    out.push(
      upsert(
        "scholarships",
        {
          institution_id: instId, slug: str(sSlug), name: str(s.name), provider: str(s.provider), type: str(s.type),
          benefits: str(s.benefits), eligibility_json: json(s.eligibility),
          required_documents_json: json(s.requiredDocuments), how_to_apply_json: json(s.howToApply),
          deadline: str(s.deadline), source_url: str(s.sourceUrl),
          overview: str(g?.overview), who_can_apply_json: json(g?.whoCanApply ?? []),
          tips_json: json(g?.tips ?? []), deadline_note: str(g?.deadlineNote),
          is_active: "1", updated_at: now(),
        },
        ["institution_id", "slug"],
      ),
    );
  }

  // soft-delete scholarships that no longer appear on the school's site (never a hard DELETE)
  out.push(
    `UPDATE scholarships SET is_active = 0, updated_at = ${now()} WHERE institution_id = ${instId}` +
      (keepSlugs.length ? ` AND slug NOT IN (${keepSlugs.join(", ")});` : ";"),
  );
  return out.join("\n\n") + "\n";
}

/** Split SQL into statements, ignoring ';' and comments inside strings. Returns string literals masked. */
export function splitStatements(sql: string): string[] {
  const stmts: string[] = [];
  let cur = "";
  let inStr = false;
  for (let k = 0; k < sql.length; k++) {
    const c = sql[k];
    if (inStr) {
      if (c === "'" && sql[k + 1] === "'") { k++; continue; }
      if (c === "'") { inStr = false; cur += "'"; }
      continue; // masked
    }
    if (c === "'") { inStr = true; cur += "'"; continue; }
    if (c === "-" && sql[k + 1] === "-") { while (k < sql.length && sql[k] !== "\n") k++; continue; }
    if (c === ";") { if (cur.trim()) stmts.push(cur.trim()); cur = ""; continue; }
    cur += c;
  }
  if (cur.trim()) stmts.push(cur.trim());
  return stmts;
}

export function validateSql(sql: string): string[] {
  const problems: string[] = [];
  const stmts = splitStatements(sql);
  if (!stmts.length) problems.push("SQL is empty");
  for (const s of stmts) {
    const m = /^(INSERT\s+INTO|UPDATE)\s+([a-z_]+)/i.exec(s);
    if (!m) { problems.push(`Disallowed statement: ${s.slice(0, 40)}`); continue; }
    if (!ALLOWED_TABLES.includes(m[2].toLowerCase())) problems.push(`Table not allowed: ${m[2]}`);
    if (/\b(DROP|DELETE|ALTER|ATTACH|PRAGMA|CREATE|TRUNCATE|REPLACE\s+INTO)\b/i.test(s)) problems.push(`Forbidden keyword in: ${s.slice(0, 40)}`);
  }
  return problems;
}
