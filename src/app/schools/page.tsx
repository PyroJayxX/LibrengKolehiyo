import { Fragment, Suspense } from "react";
import type { Metadata } from "next";
import Link from "next/link";
import { Trophy } from "lucide-react";
import { getSchools, getCourses, getCourseBySlug, getRankedSchoolsForCourse } from "@/lib/data";
import { formatPassRate, cn } from "@/lib/utils";
import FilterBar from "@/components/FilterBar";
import SchoolCard from "@/components/SchoolCard";
import Badge from "@/components/Badge";
import AdSlot from "@/components/AdSlot";

export const metadata: Metadata = {
  title: "Find a School",
  description:
    "Search public and private colleges in Luzon by region, course, and tuition-free status. No login, no cost.",
};

interface SchoolsSearchParams {
  region?: string;
  course?: string;
  libre?: string;
}

export default async function SchoolsPage({
  searchParams,
}: {
  searchParams: Promise<SchoolsSearchParams>;
}) {
  const params = await searchParams;
  const courses = getCourses();
  const activeCourse = params.course ? getCourseBySlug(params.course) : undefined;
  const ranked = activeCourse ? getRankedSchoolsForCourse(activeCourse.slug) : [];
  const schools = getSchools({
    region: params.region,
    courseSlug: params.course,
    libreOnly: params.libre === "1",
  });

  return (
    <div>
      <header className="px-4 pb-8 pt-12 sm:pt-16">
        <div className="mx-auto max-w-2xl text-center">
          <h1 className="font-display text-3xl font-extrabold leading-[1.08] tracking-tight sm:text-4xl">
            Find a School
          </h1>
          <p className="mx-auto mt-4 max-w-xl text-[15px] leading-relaxed text-ink-soft sm:text-base">
            Search by region, course, and tuition-free status — no login, no cost.
          </p>
        </div>

        <div className="mt-8">
          <Suspense fallback={<div className="mx-auto h-40 max-w-3xl rounded-[18px] bg-paper-dim" />}>
            <FilterBar courses={courses} />
          </Suspense>
        </div>
      </header>

      <div className="mx-auto max-w-6xl px-4">
        <AdSlot variant="banner" />

        <div id="results" className="mt-8 scroll-mt-20">
          <p className="text-xs font-extrabold uppercase tracking-wide text-route">
            {schools.length} school{schools.length === 1 ? "" : "s"} found
          </p>
          <h2 className="mt-1 font-display text-xl font-extrabold sm:text-2xl">
            Schools That Match You
          </h2>
          <p className="mt-1 text-sm text-ink-soft">
            Based on your search — region, course, and tuition-free status.
          </p>

          {schools.length === 0 ? (
            <p className="mt-6 rounded-card border border-dashed border-paper-line bg-white p-8 text-center text-sm text-ink-soft">
              No schools found. Try adjusting your filters.
            </p>
          ) : (
            <div className="mt-5 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {schools.map((school, i) => (
                <Fragment key={school.id}>
                  <SchoolCard school={school} />
                  {i === 2 && (
                    <div className="sm:col-span-2 lg:col-span-1">
                      <AdSlot variant="in-feed" />
                    </div>
                  )}
                </Fragment>
              ))}
            </div>
          )}
        </div>

        {activeCourse && ranked.length > 0 && (
          <div className="mt-12 pb-16">
            <p className="text-xs font-extrabold uppercase tracking-wide text-route">
              Course Ranking
            </p>
            <h2 className="mt-1 font-display text-xl font-extrabold sm:text-2xl">
              Top Schools for {activeCourse.name}
            </h2>
            <p className="mt-1 text-sm text-ink-soft">
              {activeCourse.hasLicensureExam
                ? "Ranked from highest to lowest board exam passing rate."
                : "This course has no board exam — ranked by how long each school has offered the program."}
            </p>

            <div className="mt-5 flex flex-col gap-3">
              {ranked.map((school, i) => (
                <Link
                  key={school.id}
                  href={`/schools/${school.slug}`}
                  className={cn(
                    "flex flex-col gap-2 rounded-card border border-paper-line bg-white p-4 transition-colors hover:border-ink sm:flex-row sm:items-center sm:justify-between",
                    i === 0 && "border-sun bg-sun-light/40",
                  )}
                >
                  <div className="flex items-center gap-3">
                    <span
                      className={cn(
                        "flex h-8 w-8 shrink-0 items-center justify-center rounded-full text-sm font-bold",
                        i === 0 ? "bg-sun text-green-dark" : "bg-paper-dim text-ink-soft",
                      )}
                    >
                      {i === 0 ? <Trophy size={16} /> : i + 1}
                    </span>
                    <div>
                      <p className="font-display font-bold text-ink">{school.name}</p>
                      <p className="text-xs text-ink-soft">
                        {school.city}, {school.province} · {school.type === "public" ? "Free tuition" : "Private"}
                      </p>
                    </div>
                  </div>

                  <div className="flex items-center gap-2 pl-11 sm:pl-0">
                    <Badge tone={school.schoolCourse.boardPassRate !== null ? "green" : "neutral"}>
                      {formatPassRate(school.schoolCourse.boardPassRate)}
                    </Badge>
                    {school.schoolCourse.chedCoeCodStatus !== "None" && (
                      <Badge tone="sun">{school.schoolCourse.chedCoeCodStatus}</Badge>
                    )}
                  </div>
                </Link>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
