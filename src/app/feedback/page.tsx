import type { Metadata } from "next";
import FeedbackForm from "@/components/FeedbackForm";

export const metadata: Metadata = {
  title: "Feedback & Feature Requests",
  description:
    "Leave a review, request a feature, or send general feedback to help LibrengKolehiyoPH better serve Filipino students.",
};

export default function FeedbackPage() {
  return (
    <div className="mx-auto max-w-xl px-4 py-8">
      <h1 className="font-display text-2xl font-extrabold text-ink sm:text-3xl">
        Feedback & Feature Requests
      </h1>
      <p className="mt-1 text-sm text-ink-soft">
        This site is built for students like you — tell us what&apos;s working, what&apos;s
        missing, or what you&apos;d like to see next. We read every message.
      </p>

      <div className="mt-6">
        <FeedbackForm />
      </div>
    </div>
  );
}
