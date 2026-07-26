"use client";

import { useActionState } from "react";
import { CheckCircle2 } from "lucide-react";
import { submitListing, type GetListedState } from "@/app/get-listed/actions";

const initialState: GetListedState = { success: false };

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

export default function GetListedForm({ defaultSchoolName }: { defaultSchoolName?: string }) {
  const [state, formAction, pending] = useActionState(submitListing, initialState);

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
      <Field id="schoolName" label="School Name" error={state.errors?.schoolName}>
        <input
          id="schoolName"
          name="schoolName"
          type="text"
          required
          defaultValue={defaultSchoolName}
          className={inputClasses}
          placeholder="e.g. Batangas State University"
        />
      </Field>

      <Field id="contactName" label="Your Name" error={state.errors?.contactName}>
        <input id="contactName" name="contactName" type="text" required className={inputClasses} placeholder="Juan Dela Cruz" />
      </Field>

      <Field id="email" label="Email" error={state.errors?.email}>
        <input id="email" name="email" type="email" required className={inputClasses} placeholder="juan@email.com" />
      </Field>

      <Field id="message" label="Message / Details" error={state.errors?.message}>
        <textarea
          id="message"
          name="message"
          required
          rows={4}
          className={inputClasses}
          placeholder="What course/tuition/campus info would you like to add?"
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
