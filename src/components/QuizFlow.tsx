"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { RotateCcw } from "lucide-react";
import type { CourseCategory } from "@/lib/types";
import { courses } from "@/lib/data/courses";
import { getSchools } from "@/lib/data";
import SchoolCard from "@/components/SchoolCard";

interface QuizOption {
  label: string;
  category: CourseCategory;
}

interface QuizQuestion {
  question: string;
  options: QuizOption[];
}

const QUESTIONS: QuizQuestion[] = [
  {
    question: "Which subject was your favorite in high school?",
    options: [
      { label: "Math / Science", category: "Engineering" },
      { label: "Values Ed / Filipino", category: "Education" },
      { label: "TLE / Computer", category: "IT & Computer Studies" },
      { label: "Social Studies", category: "Criminology & Criminal Justice" },
    ],
  },
  {
    question: "Where would you like to work someday?",
    options: [
      { label: "Hospital or clinic", category: "Health Sciences" },
      { label: "Office, bank, or business", category: "Business & Accountancy" },
      { label: "Farm or hatchery", category: "Agriculture & Fisheries" },
      { label: "Tech company or start-up", category: "IT & Computer Studies" },
    ],
  },
  {
    question: "What kind of impact do you want your work to have?",
    options: [
      { label: "Help people's health", category: "Health Sciences" },
      { label: "Teach and inspire kids", category: "Education" },
      { label: "Build buildings, roads, or bridges", category: "Engineering" },
      { label: "Keep the community safe", category: "Criminology & Criminal Justice" },
    ],
  },
];

export default function QuizFlow() {
  const [step, setStep] = useState(0);
  const [answers, setAnswers] = useState<CourseCategory[]>([]);

  const done = step >= QUESTIONS.length;

  const topCategory = useMemo<CourseCategory | null>(() => {
    if (!done) return null;
    const tally = new Map<CourseCategory, number>();
    for (const category of answers) {
      tally.set(category, (tally.get(category) ?? 0) + 1);
    }
    let best: CourseCategory | null = null;
    let bestCount = -1;
    for (const [category, count] of tally) {
      if (count > bestCount) {
        best = category;
        bestCount = count;
      }
    }
    return best;
  }, [done, answers]);

  const matchedCourses = useMemo(
    () => (topCategory ? courses.filter((c) => c.category === topCategory) : []),
    [topCategory],
  );

  const matchedSchools = useMemo(() => {
    const seen = new Map<string, ReturnType<typeof getSchools>[number]>();
    for (const course of matchedCourses) {
      for (const school of getSchools({ courseSlug: course.slug })) {
        seen.set(school.id, school);
      }
    }
    return Array.from(seen.values());
  }, [matchedCourses]);

  function selectOption(category: CourseCategory) {
    setAnswers((prev) => [...prev, category]);
    setStep((s) => s + 1);
  }

  function reset() {
    setStep(0);
    setAnswers([]);
  }

  if (!done) {
    const current = QUESTIONS[step];
    return (
      <div className="rounded-[18px] border-2 border-ink bg-white p-6 shadow-[6px_6px_0_0_#f2b705]">
        <p className="text-xs font-semibold uppercase tracking-wide text-ink-soft">
          Question {step + 1} / {QUESTIONS.length}
        </p>
        <h2 className="mt-2 font-display text-xl font-bold text-ink">{current.question}</h2>

        <div className="mt-5 grid gap-3 sm:grid-cols-2">
          {current.options.map((opt) => (
            <button
              key={opt.label}
              type="button"
              onClick={() => selectOption(opt.category)}
              className="rounded-md border border-paper-line bg-paper px-4 py-3 text-left text-sm font-medium text-ink transition-colors hover:border-green hover:bg-green-light"
            >
              {opt.label}
            </button>
          ))}
        </div>

        <div className="mt-6 h-1.5 w-full overflow-hidden rounded-full bg-paper-dim">
          <div
            className="h-full rounded-full bg-sun transition-all"
            style={{ width: `${(step / QUESTIONS.length) * 100}%` }}
          />
        </div>
      </div>
    );
  }

  return (
    <div className="rounded-[18px] border-2 border-ink bg-white p-6 shadow-[6px_6px_0_0_#f2b705]">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <p className="text-xs font-semibold uppercase tracking-wide text-ink-soft">Result</p>
          <h2 className="mt-1 font-display text-xl font-bold text-ink">
            You&apos;re a fit for: <span className="text-route">{topCategory}</span>
          </h2>
        </div>
        <button
          type="button"
          onClick={reset}
          className="inline-flex items-center gap-1.5 rounded-full border border-green px-3 py-1.5 text-xs font-semibold text-green-dark hover:bg-green-light"
        >
          <RotateCcw size={14} /> Retake
        </button>
      </div>

      {matchedCourses.length > 0 && (
        <div className="mt-4 flex flex-wrap gap-2">
          {matchedCourses.map((c) => (
            <Link
              key={c.slug}
              href={`/schools?course=${c.slug}`}
              className="rounded-full bg-sun-light px-3 py-1.5 text-xs font-semibold text-ink hover:bg-sun"
            >
              {c.name}
            </Link>
          ))}
        </div>
      )}

      <p className="mt-6 text-sm font-semibold text-ink-soft">
        Schools that offer these courses:
      </p>
      <div className="mt-3 grid gap-4 sm:grid-cols-2">
        {matchedSchools.map((school) => (
          <SchoolCard key={school.id} school={school} />
        ))}
      </div>
    </div>
  );
}
