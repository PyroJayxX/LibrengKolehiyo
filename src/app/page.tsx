import { Suspense } from "react";
import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, ChevronRight } from "lucide-react";
import { getFeaturedCourses, getCourses } from "@/lib/data";
import AdSlot from "@/components/AdSlot";
import RouteSignature from "@/components/RouteSignature";
import ScholarshipTypes from "@/components/ScholarshipTypes";
import BigFourCallout from "@/components/BigFourCallout";
import FilterBar from "@/components/FilterBar";

export const metadata: Metadata = {
  title: "Free College in Luzon — LibrengKolehiyoPH",
  description:
    "A free school finder for students in Luzon. No login, no cost — find a public or private college by region, course, and tuition-free status.",
};

export default async function HomePage() {
  const featuredCourses = getFeaturedCourses();
  const courses = getCourses();

  return (
    <div>
      <header className="px-4 pb-8 pt-12 sm:pt-16">
        <div className="mx-auto max-w-2xl text-center">
          <p className="mx-auto inline-flex items-center gap-1.5 rounded-full border border-paper-line bg-paper-dim px-3.5 py-1.5 text-xs font-bold text-green-dark">
             No login. No cost. Free for everyone.
          </p>
          <h1 className="mt-5 font-display text-3xl font-extrabold leading-[1.08] tracking-tight sm:text-5xl">
            Libreng Kolehiyo, <span className="text-route">kahit kanino</span>.
          </h1>
          <p className="mx-auto mt-4 max-w-xl text-[15px] leading-relaxed text-ink-soft sm:text-base">
            Because every Filipino student deserves a real shot at college. No cost, no login,
            no hidden agenda — just find the school that fits you.
          </p>
        </div>

        <div className="mt-8">
          <Suspense fallback={<div className="mx-auto h-40 max-w-3xl rounded-[18px] bg-paper-dim" />}>
            <FilterBar courses={courses} redirectTo="/schools" />
          </Suspense>
        </div>

        <RouteSignature />

        <p className="mx-auto mt-8 max-w-2xl text-center text-[11.5px] text-ink-soft">
          Ads help keep LibrengKolehiyoPH free to use for every needing student, no hidden fees. <br></br>Please support our site by disabling your ad blocker. Sincerest thanks from the LibrengKolehiyoPH dev.
        </p>
      </header>

      <div className="mx-auto max-w-6xl px-4">
        <AdSlot variant="banner" />

        <section id="scholarships" className="mt-16 scroll-mt-20">
          <ScholarshipTypes />
        </section>

        <section className="mt-16">
          <BigFourCallout />
        </section>

        <section className="mt-16 grid grid-cols-1 items-start gap-4 md:grid-cols-[1.1fr_0.9fr]">
          <div className="flex flex-col gap-4">
            <div className="rounded-card border border-paper-line bg-ink p-6 text-white sm:p-7">
              <p className="text-xs font-extrabold uppercase tracking-wide text-sun">Quiz</p>
              <h3 className="mt-1 font-display text-xl font-extrabold">
                Unsure which course to take? Take the quiz.
              </h3>
              <p className="mt-2 text-sm text-white/70">
                Answer 3 quick questions and get a course category that fits you — along with
                schools that offer it.
              </p>
              <Link
                href="/quiz"
                className="mt-6 inline-flex items-center justify-center gap-1.5 rounded-full bg-sun px-5 py-2.5 text-sm font-extrabold text-ink transition-transform hover:scale-105"
              >
                Start the Quiz <ArrowRight size={15} />
              </Link>
            </div>
            <div className="flex justify-center gap-4">
              <AdSlot variant="sidebar" />
              <AdSlot variant="sidebar" />
            </div>
          </div>

          <div className="rounded-card border border-paper-line bg-white p-6 sm:p-7">
            <p className="text-xs font-extrabold uppercase tracking-wide text-route">Browse</p>
            <h3 className="mt-1 font-display text-xl font-extrabold text-ink">
              Top Schools By Course
            </h3>
            <p className="mt-2 text-sm text-ink-soft">
              Based on each school&apos;s board exam pass rate.
            </p>
            <div className="mt-4 flex flex-col gap-2">
              {featuredCourses.map((c) => (
                <Link
                  key={c.slug}
                  href={`/schools?course=${c.slug}`}
                  className="flex items-center justify-between rounded-md border border-paper-line px-3.5 py-2.5 text-sm font-semibold text-ink transition-colors hover:border-green hover:bg-green-light"
                >
                  {c.name} <ChevronRight size={16} />
                </Link>
              ))}
            </div>
          </div>
        </section>

        <section className="mt-16 mb-4">
          <div className="rounded-[18px] border-2 border-dashed border-route bg-paper-dim px-6 py-10 text-center sm:px-10">
            <p className="text-xs font-extrabold uppercase tracking-wide text-route">
              For Schools
            </p>
            <h2 className="mt-2 font-display text-2xl font-extrabold sm:text-3xl">
              Do You Represent a School?
            </h2>
            <p className="mx-auto mt-2 max-w-md text-sm text-ink-soft">
              Update or add your school to LibrengKolehiyoPH — free, no cost.
            </p>
            <Link
              href="/get-listed"
              className="mt-5 inline-flex items-center gap-1.5 rounded-full bg-ink px-5 py-2.5 text-sm font-extrabold text-white transition-transform hover:scale-105"
            >
              Get in Touch <ArrowRight size={15} />
            </Link>
          </div>
        </section>
      </div>
    </div>
  );
}
