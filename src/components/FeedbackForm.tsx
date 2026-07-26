"use client";

import { useActionState, useState } from "react";
import { CheckCircle2, Star } from "lucide-react";
import { submitFeedback, type FeedbackState } from "@/app/feedback/actions";

const initialState: FeedbackState = { success: false };

const TYPE_OPTIONS = [
  { value: "review", label: "Review / Testimonial" },
  { value: "feature_request", label: "Feature Request" },
  { value: "general", label: "General Feedback" },
];

function Field({
  id,
  label,
  error,
  children,
}: {
  id: string;
  label: string;
  error?: string;
  children: React.ReactNode;
}) {
  return (
    <div className="flex flex-col gap-1">
      <label htmlFor={id} className="text-sm font-semibold text-ink">
        {label}
      </label>
      {children}
      {error && <p className="text-xs font-medium text-red-600">{error}</p>}
    </div>
  );
}

const inputClasses =
  "rounded-md border border-paper-line bg-white px-3 py-2 text-sm text-ink focus:border-green focus:outline-none";

export default function FeedbackForm() {
  const [state, formAction, pending] = useActionState(submitFeedback, initialState);
  const [type, setType] = useState("general");
  const [rating, setRating] = useState(0);

  if (state.success) {
    return (
      <div className="flex flex-col items-center gap-3 rounded-card border border-green bg-green-light p-8 text-center">
        <CheckCircle2 size={36} className="text-green" />
        <p className="font-display text-lg font-bold text-green-dark">Thank you!</p>
        <p className="text-sm text-ink-soft">{state.message}</p>
      </div>
    );
  }

  return (
    <form action={formAction} className="flex flex-col gap-4 rounded-[18px] border-2 border-ink bg-white p-6 shadow-[6px_6px_0_0_#f2b705]">
      <Field id="type" label="What's this about?" error={state.errors?.type}>
        <select
          id="type"
          name="type"
          value={type}
          onChange={(e) => setType(e.target.value)}
          className={inputClasses}
        >
          {TYPE_OPTIONS.map((opt) => (
            <option key={opt.value} value={opt.value}>
              {opt.label}
            </option>
          ))}
        </select>
      </Field>

      {type === "review" && (
        <Field id="rating" label="Your Rating" error={state.errors?.rating}>
          <input type="hidden" name="rating" value={rating || ""} />
          <div className="flex items-center gap-1">
            {[1, 2, 3, 4, 5].map((n) => (
              <button
                key={n}
                type="button"
                onClick={() => setRating(n)}
                aria-label={`${n} star${n === 1 ? "" : "s"}`}
                className="p-0.5"
              >
                <Star
                  size={22}
                  className={n <= rating ? "fill-sun text-sun-dark" : "text-paper-line"}
                />
              </button>
            ))}
          </div>
        </Field>
      )}

      <Field id="name" label="Your Name" error={state.errors?.name}>
        <input id="name" name="name" type="text" required className={inputClasses} placeholder="Juan Dela Cruz" />
      </Field>

      <Field id="email" label="Email" error={state.errors?.email}>
        <input id="email" name="email" type="email" required className={inputClasses} placeholder="juan@email.com" />
      </Field>

      <Field id="message" label="Message" error={state.errors?.message}>
        <textarea
          id="message"
          name="message"
          required
          rows={4}
          className={inputClasses}
          placeholder="What would you like us to know?"
        />
      </Field>

      <button
        type="submit"
        disabled={pending}
        className="mt-2 inline-flex items-center justify-center rounded-full bg-sun px-5 py-2.5 text-sm font-bold text-green-dark transition-transform hover:scale-105 disabled:opacity-60 disabled:hover:scale-100"
      >
        {pending ? "Submitting..." : "Submit"}
      </button>
    </form>
  );
}
