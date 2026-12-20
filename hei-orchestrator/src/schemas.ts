import { z } from "zod";

export const ScholarshipSchema = z.object({
  name: z.string(),
  provider: z.string().nullable().describe("Who funds/administers it, e.g. the school, a foundation, CHED"),
  type: z.enum(["academic", "athletic", "need_based", "government", "external", "dependent_or_employee", "other"]),
  benefits: z.string().describe("What the student gets, e.g. '100% tuition discount'"),
  eligibility: z.array(z.string()),
  requiredDocuments: z.array(z.string()),
  howToApply: z.array(z.string()).describe("Ordered steps exactly as the source describes them"),
  deadline: z.string().nullable(),
  sourceUrl: z.string(),
  evidence: z.string().describe("Short VERBATIM snippet (<=200 chars) from the source page proving this scholarship exists"),
});

export const InstitutionSchema = z.object({
  name: z.string(),
  shortName: z.string().nullable(),
  type: z.enum(["public", "private"]),
  category: z.string().nullable().describe("e.g. State University, Local University, Catholic, Non-sectarian"),
  city: z.string().nullable(),
  province: z.string().nullable(),
  region: z.string().nullable(),
  website: z.string(),
  description: z.string().describe("2-3 factual sentences taken from the source"),
  programs: z.array(z.string()).describe("Colleges / flagship programs named on the site"),
  tuitionNote: z.string().nullable(),
  contactEmail: z.string().nullable(),
  contactPhone: z.string().nullable(),
  address: z.string().nullable(),
});

export const ExtractedSchema = z.object({
  institution: InstitutionSchema,
  scholarships: z.array(ScholarshipSchema),
  missingInfo: z.array(z.string()).describe("Things a student would want that you could not find in the pages"),
});

export const ListingSchema = z.object({
  headline: z.string(),
  summary: z.string(),
  highlights: z.array(z.string()),
  scholarshipsOverview: z.string().nullable(),
  scholarshipGuides: z.array(
    z.object({
      scholarshipName: z.string().describe("Must exactly match a scholarship name from the extracted data"),
      overview: z.string(),
      whoCanApply: z.array(z.string()),
      steps: z.array(z.string()),
      documents: z.array(z.string()),
      deadlineNote: z.string().nullable(),
      tips: z.array(z.string()),
    }),
  ),
  disclaimer: z.string(),
});

export const QcIssueSchema = z.object({
  severity: z.enum(["blocker", "warning"]),
  stage: z.enum(["scraper", "dataEngineer", "author"]).describe("Which agent should fix it"),
  message: z.string(),
});

export const QcJudgeSchema = z.object({
  issues: z.array(QcIssueSchema),
  notes: z.string(),
});

export const LinkPickSchema = z.object({ urls: z.array(z.string()) });
export const SchoolUrlPickSchema = z.object({ url: z.string().nullable(), reason: z.string() });

export type Scholarship = z.infer<typeof ScholarshipSchema>;
export type Institution = z.infer<typeof InstitutionSchema>;
export type Extracted = z.infer<typeof ExtractedSchema>;
export type Listing = z.infer<typeof ListingSchema>;
export type QcIssue = z.infer<typeof QcIssueSchema>;
export type Stage = QcIssue["stage"];

export interface QcReport {
  verdict: "pass" | "revise";
  issues: QcIssue[];
  notes: string;
}
