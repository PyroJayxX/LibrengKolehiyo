"use server";

import { z } from "zod";
import { createSubmission } from "@/lib/data";

const submissionSchema = z.object({
  schoolName: z.string().min(2, "Enter the school's full name."),
  contactName: z.string().min(2, "Enter your name."),
  email: z.string().email("That's not a valid email address."),
  message: z.string().min(10, "Give us a bit more detail (10+ characters)."),
});

type SubmissionFields = z.infer<typeof submissionSchema>;

export interface GetListedState {
  success: boolean;
  message?: string;
  errors?: Partial<Record<keyof SubmissionFields, string>>;
}

export async function submitListing(
  _prevState: GetListedState,
  formData: FormData,
): Promise<GetListedState> {
  const raw = {
    schoolName: formData.get("schoolName")?.toString() ?? "",
    contactName: formData.get("contactName")?.toString() ?? "",
    email: formData.get("email")?.toString() ?? "",
    message: formData.get("message")?.toString() ?? "",
  };

  const parsed = submissionSchema.safeParse(raw);
  if (!parsed.success) {
    const errors: GetListedState["errors"] = {};
    for (const issue of parsed.error.issues) {
      const key = issue.path[0] as keyof SubmissionFields;
      errors[key] = issue.message;
    }
    return { success: false, errors };
  }

  await createSubmission(parsed.data);

  return {
    success: true,
    message: "Thanks! We've received your submission — we'll get back to you by email.",
  };
}
