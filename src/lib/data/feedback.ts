import type { Feedback, FeedbackType } from "@/lib/types";

const feedbackEntries: Feedback[] = [];

export interface NewFeedbackInput {
  type: FeedbackType;
  name: string;
  email: string;
  message: string;
  rating: number | null;
}

/**
 * Mock stand-in for inserting into the `feedback` table — in-memory only,
 * so it won't persist across server restarts/deployments. Swap the body for
 * a D1 insert once the DB is connected; the call sites won't change.
 */
export async function createFeedback(input: NewFeedbackInput): Promise<Feedback> {
  const feedback: Feedback = {
    id: `fb_${Date.now()}`,
    type: input.type,
    name: input.name,
    email: input.email,
    message: input.message,
    rating: input.rating,
    submittedAt: new Date().toISOString(),
  };
  feedbackEntries.push(feedback);
  console.log("[mock] new feedback received:", feedback);
  return feedback;
}
