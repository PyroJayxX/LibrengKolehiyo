import type { Metadata } from "next";
import QuizFlow from "@/components/QuizFlow";

export const metadata: Metadata = {
  title: "Course Picker Quiz",
  description:
    "Not sure which course fits you? Take this quick quiz to find a course and school that match you.",
};

export default function QuizPage() {
  return (
    <div className="mx-auto max-w-3xl px-4 py-8">
      <h1 className="font-display text-2xl font-extrabold text-ink sm:text-3xl">
        Course Picker Quiz
      </h1>
      <p className="mt-1 text-sm text-ink-soft">
        Answer 3 quick questions to find out which course fits you.
      </p>

      <div className="mt-6">
        <QuizFlow />
      </div>
    </div>
  );
}
