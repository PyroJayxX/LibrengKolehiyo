import { readFile, mkdir, writeFile, access } from "node:fs/promises";
import path from "node:path";
import { runSchool } from "./run.js";
import { parseSchoolsCsv, type SchoolRow } from "./csv.js";
import { slugify } from "./db/sqlBuilder.js";

// Usage: npm run batch -- schools.csv [--type private|public] [--region 01] [--limit 20] [--resume]
// Also accepts a .txt with "Name | https://site" per line.
const args = process.argv.slice(2);
const file = args.find((a, i) => !a.startsWith("--") && !args[i - 1]?.startsWith("--") );
const opt = (n: string) => { const i = args.indexOf(`--${n}`); return i >= 0 ? args[i + 1] : undefined; };
if (!file) { console.error("Usage: npm run batch -- schools.csv [--type private|public] [--region 01] [--limit N] [--resume]"); process.exit(1); }

const raw = await readFile(file, "utf8");
let rows: SchoolRow[] = file.endsWith(".csv")
  ? parseSchoolsCsv(raw)
  : raw.split("\n").map((l) => l.trim()).filter((l) => l && !l.startsWith("#")).map((l) => {
      const [name, url] = l.split("|").map((x) => x.trim());
      return { name, url, meta: {} } as SchoolRow;
    });

if (opt("type")) rows = rows.filter((r) => r.type === opt("type"));
if (opt("region")) rows = rows.filter((r) => r.meta.region?.toLowerCase().includes(opt("region")!.toLowerCase()));
if (opt("limit")) rows = rows.slice(0, Number(opt("limit")));
console.log(`${rows.length} schools (${rows.filter((r) => !r.url).length} without a website -> will search)`);

const exists = (p: string) => access(p).then(() => true, () => false);
const summaryPath = "out/batch-summary.json";
await mkdir("out", { recursive: true });
const summary: Record<string, unknown>[] = [];

for (const [n, row] of rows.entries()) {
  const slug = slugify(row.name);
  if (args.includes("--resume") && (await exists(path.join("out", slug, "upsert.sql")))) {
    console.log(`[${n + 1}/${rows.length}] skip ${row.name} (already done)`);
    continue;
  }
  console.log(`\n[${n + 1}/${rows.length}] ${row.name}${row.url ? "" : "  (no website)"}`);
  try {
    // Unattended: only QC-passed listings are approved and written to out/<slug>/.
    const r: any = await runSchool({ name: row.name, url: row.url, type: row.type, meta: row.meta });
    const blockers = (r.qcReport?.issues ?? []).filter((i: any) => i.severity === "blocker");
    if (r.status !== "approved" && r.extracted) {
      // keep the work so you can review it instead of losing it
      const dir = path.join("out", "_needs-review", slug);
      await mkdir(dir, { recursive: true });
      await writeFile(path.join(dir, "qc.json"), JSON.stringify(r.qcReport, null, 2));
      await writeFile(path.join(dir, "extracted.json"), JSON.stringify(r.extracted, null, 2));
      await writeFile(path.join(dir, "upsert.sql"), r.sql ?? "");
    }
    console.log(`   ${r.status}${blockers.length ? ` (${blockers.length} blockers)` : ""}`);
    summary.push({ school: row.name, status: r.status, blockers: blockers.length, scholarships: r.extracted?.scholarships.length });
  } catch (e: any) {
    console.error("   error:", e.message);
    summary.push({ school: row.name, status: "error", error: e.message });
  }
  await writeFile(summaryPath, JSON.stringify(summary, null, 2)); // saved after every school
}

if (process.env.USE_BROWSER === "1") await (await import("./tools/browser.js")).closeBrowser();
console.log("\nDone. Summary:", summaryPath);
