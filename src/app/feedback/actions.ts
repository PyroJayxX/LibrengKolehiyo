"use server";

import { z } from "zod";
import { createFeedback } from "@/lib/data";

const feedbackSchema = z.object({
  type: z.enum(["review", "feature_request", "general"]),
  name: z.string().min(2, "Enter your name."),
  email: z.string().email("That's not a valid email address."),
  message: z.string().min(10, "Give us a bit more detail (10+ characters)."),
  rating: z
    .string()
    .optional()
    .transform((v) => (v ? Number(v) : null))
    .refine((v) => v === null || (v >= 1 && v <= 5), "Rating must be between 1 and 5."),
});

type FeedbackFields = z.infer<typeof feedbackSchema>;

export interface FeedbackState {
  success: boolean;
  message?: string;
  errors?: Partial<Record<keyof FeedbackFields, string>>;
}

export async function submitFeedback(
  _prevState: FeedbackState,
  formData: FormData,
): Promise<FeedbackState> {
  const raw = {
    type: formData.get("type")?.toString() ?? "general",
    name: formData.get("name")?.toString() ?? "",
    email: formData.get("email")?.toString() ?? "",
    message: formData.get("message")?.toString() ?? "",
    rating: formData.get("rating")?.toString() ?? undefined,
  };

  const parsed = feedbackSchema.safeParse(raw);
  if (!parsed.success) {
    const errors: FeedbackState["errors"] = {};
    for (const issue of parsed.error.issues) {
      const key = issue.path[0] as keyof FeedbackFields;
      errors[key] = issue.message;
    }
    return { success: false, errors };
  }

  await createFeedback(parsed.data);

  return {
    success: true,
    message: "Thanks for taking the time — we read every message.",
  };
}
