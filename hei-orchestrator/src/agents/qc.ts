import { QcJudgeSchema, type QcIssue, type QcReport, type Stage } from "../schemas.js";
import type { Deps } from "../deps.js";
import type { Feedback, S } from "../state.js";
import { splitStatements, validateSql } from "../db/sqlBuilder.js";
import { isGrounded, norm } from "../tools/text.js";

const ORDER: Stage[] = ["scraper", "dataEngineer", "author"];

export function deterministicChecks(s: S): QcIssue[] {
  const issues: QcIssue[] = [];
  const add = (severity: QcIssue["severity"], stage: Stage, message: string) => issues.push({ severity, stage, message });
  const { extracted: e, listing: l, sql } = s;
  if (!e || !l || !sql) { add("blocker", "author", "Missing extracted data, listing, or SQL."); return issues; }

  // data engineer
  if (!e.institution.name.trim()) add("blocker", "dataEngineer", "Institution name is empty.");
  if (!/^https?:\/\//.test(e.institution.website)) add("blocker", "dataEngineer", "Institution website is not a valid URL.");
  if (e.institution.description.trim().length < 40) add("warning", "dataEngineer", "Institution description is very short.");
  if (e.institution.type === "private" && e.scholarships.length === 0)
    add(s.attempts === 0 ? "blocker" : "warning", "scraper",
      "Private school with zero scholarships found. Crawl likely missed the scholarship/financial-aid page (or the school truly has none).");
  for (const sc of e.scholarships) {
    const page = s.pages.find((p) => p.url === sc.sourceUrl);
    if (!page || !isGrounded(sc.evidence, page.text)) add("blocker", "dataEngineer", `Scholarship "${sc.name}" evidence is not found on its source page.`);
    if (!sc.benefits.trim()) add("warning", "dataEngineer", `Scholarship "${sc.name}" has no stated benefits.`);
    if (sc.howToApply.length === 0 && sc.requiredDocuments.length === 0)
      add("warning", "scraper", `Scholarship "${sc.name}" has no application steps or documents; a dedicated page may exist.`);
  }

  // author
  const names = new Set(e.scholarships.map((x) => norm(x.name)));
  const guided = new Set(l.scholarshipGuides.map((g) => norm(g.scholarshipName)));
  for (const n of names) if (!guided.has(n)) add("blocker", "author", `No guide written for scholarship "${n}".`);
  for (const g of l.scholarshipGuides) if (!names.has(norm(g.scholarshipName))) add("blocker", "author", `Guide for unknown scholarship "${g.scholarshipName}".`);
  if (!l.summary.trim() || !l.headline.trim()) add("blocker", "author", "Headline or summary is empty.");
  if (!l.disclaimer.trim()) add("warning", "author", "Missing disclaimer.");

  // SQL
  for (const p of validateSql(sql)) add("blocker", "author", `SQL: ${p}`);
  const upserts = splitStatements(sql).filter((x) => /^INSERT\s+INTO\s+scholarships/i.test(x)).length;
  if (upserts !== e.scholarships.length) add("blocker", "author", `SQL has ${upserts} scholarship upserts but ${e.scholarships.length} were extracted.`);
  return issues;
}

export const qcNode = (deps: Deps) => async (s: S): Promise<Partial<S>> => {
  const issues = deterministicChecks(s);

  // LLM judge: faithfulness + usefulness. Skipped when deterministic checks already found blockers.
  let notes = "";
  if (!issues.some((i) => i.severity === "blocker") && s.extracted && s.listing) {
    const judged = await deps.llm.generate({
      role: "qc",
      name: "qc_judge",
      schema: QcJudgeSchema,
      system: `You are the quality checker for a student-facing directory listing.
Compare the DRAFT LISTING against the EXTRACTED DATA (the only allowed source of facts) and check:
1. Faithfulness: any amount, deadline, requirement, or step in the listing not supported by the extracted data is a blocker (stage "author").
2. Extraction sanity: scholarships whose benefits/eligibility look garbled, merged, or are not actually scholarships are blockers (stage "dataEngineer").
3. Missing info that likely exists on the school's site (see missingInfo) and matters to students is a blocker with stage "scraper" ONLY if a specific page is plausible; otherwise a warning.
4. Clarity for a Filipino student: steps ordered and actionable, no jargon. Style issues are warnings.
Return no issues if it is good. Be strict on facts, relaxed on style.`,
      user: `EXTRACTED DATA:\n${JSON.stringify(s.extracted, null, 2)}\n\nDRAFT LISTING:\n${JSON.stringify(s.listing, null, 2)}`,
    });
    issues.push(...judged.issues);
    notes = judged.notes;
  }

  const blockers = issues.filter((i) => i.severity === "blocker");
  const report: QcReport = { verdict: blockers.length ? "revise" : "pass", issues, notes };

  // feedback per stage; the graph reroutes to the earliest stage with a blocker
  const feedback: Feedback = {};
  for (const st of ORDER) {
    const msgs = blockers.filter((b) => b.stage === st).map((b) => `- ${b.message}`);
    if (msgs.length) feedback[st] = msgs.join("\n");
  }
  return {
    qcReport: report,
    feedback,
    attempts: s.attempts + 1,
    log: [`qc: ${report.verdict} (${blockers.length} blockers, ${issues.length - blockers.length} warnings)`],
  };
};

export function routeAfterQc(s: S, maxAttempts = 3): Stage | "humanReview" {
  if (s.qcReport?.verdict === "pass" || s.attempts >= maxAttempts) return "humanReview";
  return ORDER.find((st) => s.feedback[st]) ?? "author";
}
