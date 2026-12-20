import assert from "node:assert/strict";
import { rm, readFile } from "node:fs/promises";
import { runSchool } from "../src/run.js";
import { htmlToPage } from "../src/tools/web.js";
import { buildSql, validateSql, splitStatements } from "../src/db/sqlBuilder.js";
import type { Llm } from "../src/llm.js";

// ---------- fake site ----------
const SITE: Record<string, string> = {
  "https://fake.edu.ph/": `<title>Fake U</title><h1>Fake University</h1><p>A private university in Quezon City offering engineering and nursing programs for over fifty years.</p>
    <a href="/scholarships">Scholarships</a><a href="/news">News</a>`,
  "https://fake.edu.ph/scholarships": `<title>Scholarships</title><h2>Dean's Lister Grant</h2>
    <p>Students with a GWA of 1.5 or better receive a 50% tuition discount.</p>
    <ol><li>Submit the application form</li><li>Attach your report card</li></ol><p>Deadline: March 31</p>`,
  "https://fake.edu.ph/news": `<title>News</title><p>Campus news</p>`,
};
const fetchPage = async (u: string) => (SITE[u] ? htmlToPage(u, SITE[u]) : null);

// ---------- fake LLM ----------
let listingCalls = 0, sawFeedback = false;
const llm: Llm = {
  async generate<T>({ name, user }: any): Promise<T> {
    switch (name) {
      case "link_pick":
        return { urls: user.split("\n").filter((l: string) => l.includes("/scholarships |")).map((l: string) => l.split(" | ")[0]) } as T;
      case "extracted":
        return {
          institution: { name: "Fake University", shortName: "FU", type: "private", category: "Non-sectarian", city: "Quezon City", province: null, region: "NCR",
            website: "https://fake.edu.ph/", description: "A private university in Quezon City offering engineering and nursing programs.", programs: ["Engineering", "Nursing"],
            tuitionNote: null, contactEmail: null, contactPhone: null, address: null },
          scholarships: [
            { name: "Dean's Lister Grant", provider: "School", type: "academic", benefits: "50% tuition discount", eligibility: ["GWA 1.5 or better"],
              requiredDocuments: ["Report card"], howToApply: ["Submit the application form", "Attach your report card"], deadline: "March 31",
              sourceUrl: "https://fake.edu.ph/news", // wrong page on purpose: must be re-anchored
              evidence: "Students with a GWA of 1.5 or better receive a 50% tuition discount." },
            { name: "Invented Scholarship", provider: null, type: "other", benefits: "Free everything", eligibility: [], requiredDocuments: [], howToApply: [],
              deadline: null, sourceUrl: "https://fake.edu.ph/scholarships", evidence: "Free everything for all students forever and ever" },
          ],
          missingInfo: [],
        } as T;
      case "listing": {
        listingCalls++;
        if (user.includes("No guide written")) sawFeedback = true;
        const guides = listingCalls === 1 ? [] : [{ scholarshipName: "Dean's Lister Grant", overview: "50% off tuition.", whoCanApply: ["GWA 1.5+"],
          steps: ["Submit the form", "Attach report card"], documents: ["Report card"], deadlineNote: "March 31", tips: [] }];
        return { headline: "Fake University", summary: "Private university in QC.", highlights: ["Engineering"], scholarshipsOverview: "One grant.", scholarshipGuides: guides, disclaimer: "Verify with the school." } as T;
      }
      case "qc_judge":
        return { issues: [], notes: "ok" } as T;
    }
    throw new Error("unexpected " + name);
  },
};

// ---------- 0. CSV ----------
import { parseSchoolsCsv, normalizeUrl } from "../src/csv.js";
const csv = `REGION, INSTITUTION NAME, INSTITUTION TYPE, PROVINCE, MUNICIPALITY/CITY, WEBSITE ADDRESS, FAX/TELEPHONE NO.
01 - Ilocos Region,ABE International College of Business and Accountancy-Urdaneta City,Private,Pangasinan,City of Urdaneta,abe.edu.ph,(075) 568-8130,
01 - Ilocos Region,AMA Computer College-La Union,Private,La Union,City of San Fernando,http://www.amaes.edu.ph/,,
01 - Ilocos Region,Some State College,SUC,Ilocos Norte,Laoag,N/A,,
01 - Ilocos Region,Some State College,SUC,Ilocos Norte,Laoag,,,
`;
const rows = parseSchoolsCsv(csv);
assert.equal(rows.length, 3, "duplicate row removed");
assert.equal(rows[0].url, "https://abe.edu.ph/");
assert.equal(rows[0].type, "private");
assert.equal(rows[0].meta.city, "City of Urdaneta");
assert.equal(rows[1].url, "http://www.amaes.edu.ph/");
assert.equal(rows[2].url, undefined);
assert.equal(rows[2].type, "public");
assert.equal(normalizeUrl("www.x.edu.ph / www.y.edu.ph"), "https://www.x.edu.ph/");
console.log("ok  csv parsing");

// ---------- 1. SQL safety ----------
const evil = { institution: { name: "O'Brien; DROP TABLE institutions; --", shortName: null, type: "private" as const, category: null, city: null, province: null, region: null, website: "https://x.ph", description: "d", programs: [], tuitionNote: null, contactEmail: null, contactPhone: null, address: null }, scholarships: [], missingInfo: [] };
const sql = buildSql(evil, { headline: "h", summary: "s", highlights: [], scholarshipsOverview: null, scholarshipGuides: [], disclaimer: "d" }, []);
assert.equal(validateSql(sql).length, 0, "escaped injection should still validate");
assert.equal(splitStatements(sql).length, 2, "injection text must stay inside the string literal");
assert.ok(validateSql("DROP TABLE institutions;").length > 0);
assert.ok(validateSql("DELETE FROM scholarships;").length > 0);
assert.ok(validateSql("INSERT INTO users (a) VALUES (1);").length > 0);
console.log("ok  sql builder/validator");

// ---------- 2. full graph: scrape -> extract -> author(fail) -> qc -> author(fix) -> qc -> review -> publish ----------
await rm("out-test", { recursive: true, force: true });
let reviewed = false;
const seen: string[] = [];
const r: any = await runSchool(
  { name: "Fake University", url: "https://fake.edu.ph/" },
  { deps: { llm, fetchPage, outRoot: "out-test" }, progress: (l) => seen.push(l), review: async (p) => { reviewed = true; assert.equal(p.qc?.verdict, "pass"); return { approve: true }; } },
);
console.log(seen.map((l) => "   " + l).join("\n"));
assert.ok(seen.some((l) => l.startsWith("scraper:")) && seen.some((l) => l.startsWith("qc: revise")), "progress streams per agent");
assert.equal(r.status, "approved");
assert.ok(reviewed && sawFeedback && listingCalls === 2, "QC should bounce the draft once, with feedback");
assert.equal(r.extracted.scholarships.length, 1, "ungrounded scholarship must be dropped");
assert.equal(r.extracted.scholarships[0].sourceUrl, "https://fake.edu.ph/scholarships", "source re-anchored");
const written = await readFile("out-test/fake-university/upsert.sql", "utf8");
assert.match(written, /ON CONFLICT\(slug\)/);
console.log("ok  graph end-to-end (retry loop, grounding, interrupt, publish)");
await rm("out-test", { recursive: true, force: true });
