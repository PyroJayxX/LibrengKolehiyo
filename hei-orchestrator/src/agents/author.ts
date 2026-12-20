import { ListingSchema } from "../schemas.js";
import type { Deps } from "../deps.js";
import type { S } from "../state.js";
import { buildSql } from "../db/sqlBuilder.js";

const SYSTEM = `You write the public listing copy for a student-facing directory of Philippine colleges and universities.
Audience: Filipino senior-high graduates and their parents. Tone: clear, warm, plain English, no hype.
Rules:
- Use ONLY the extracted data provided. Do not invent amounts, deadlines, requirements, or contact details.
- For each scholarship, write a practical guide: who can apply, ordered steps to apply, a documents checklist, and the deadline note. If the source gave no steps, say to confirm with the school's scholarship/admissions office instead of making steps up.
- scholarshipName must exactly equal the extracted scholarship name. Write one guide per scholarship.
- For public institutions, scholarshipsOverview is null and scholarshipGuides is empty.
- disclaimer: tell students to verify details with the school as requirements change.`;

export const authorNode = (deps: Deps) => async (s: S): Promise<Partial<S>> => {
  if (!s.extracted) throw new Error("author: no extracted data");
  const hint = s.feedback.author;
  const listing = await deps.llm.generate({
    role: "author",
    name: "listing",
    schema: ListingSchema,
    system: SYSTEM,
    user:
      (hint ? `Reviewer feedback on your previous draft (fix this):\n${hint}\n\n` : "") +
      `Extracted data:\n${JSON.stringify(s.extracted, null, 2)}`,
  });
  // SQL is compiled from validated JSON, never free-written by the model.
  const sql = buildSql(s.extracted, listing, s.pages.map((p) => p.url));
  return { listing, sql, log: [`author: drafted listing + ${sql.split("\n\n").length - 1} statements`] };
};
