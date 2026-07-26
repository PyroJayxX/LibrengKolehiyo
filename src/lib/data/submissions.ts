import type { Submission } from "@/lib/types";

const submissions: Submission[] = [];

export interface NewSubmissionInput {
  schoolName: string;
  contactName: string;
  email: string;
  message: string;
}

/**
 * Mock stand-in for inserting into the `submissions` table — in-memory only,
 * so it won't persist across server restarts/deployments. Swap the body for
 * a D1 insert once the DB is connected; the call sites won't change.
 */
export async function createSubmission(input: NewSubmissionInput): Promise<Submission> {
  const submission: Submission = {
    id: `sub_${Date.now()}`,
    schoolName: input.schoolName,
    contactName: input.contactName,
    email: input.email,
    message: input.message,
    status: "pending",
    submittedAt: new Date().toISOString(),
  };
  submissions.push(submission);
  console.log("[mock] new submission received:", submission);
  return submission;
}
