"use client";

import { useState } from "react";
import { useRouter, useSearchParams, usePathname } from "next/navigation";
import Link from "next/link";
import { MapPin, GraduationCap, PiggyBank, Search } from "lucide-react";
import { REGIONS } from "@/lib/regions";
import type { Course } from "@/lib/types";

/**
 * `redirectTo` makes the Search button navigate to that page with the
 * selected filters as query params (used on the homepage teaser), instead of
 * live-updating the current page's URL and scrolling to #results (used on
 * the /schools page itself, where results render inline).
 */
export default function FilterBar({ courses, redirectTo }: { courses: Course[]; redirectTo?: string }) {
  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();

  const [localRegion, setLocalRegion] = useState("");
  const [localCourse, setLocalCourse] = useState("");
  const [localLibre, setLocalLibre] = useState(false);

  const region = redirectTo ? localRegion : searchParams.get("region") ?? "";
  const course = redirectTo ? localCourse : searchParams.get("course") ?? "";
  const libreOnly = redirectTo ? localLibre : searchParams.get("libre") === "1";

  function updateParam(key: string, value: string | null) {
    if (redirectTo) {
      if (key === "region") setLocalRegion(value ?? "");
      if (key === "course") setLocalCourse(value ?? "");
      if (key === "libre") setLocalLibre(value === "1");
      return;
    }
    const params = new URLSearchParams(searchParams.toString());
    if (value) params.set(key, value);
    else params.delete(key);
    router.push(`${pathname}?${params.toString()}`, { scroll: false });
  }

  function handleSearch() {
    if (redirectTo) {
      const params = new URLSearchParams();
      if (localRegion) params.set("region", localRegion);
      if (localCourse) params.set("course", localCourse);
      if (localLibre) params.set("libre", "1");
      const qs = params.toString();
      router.push(qs ? `${redirectTo}?${qs}` : redirectTo);
      return;
    }
    document.getElementById("results")?.scrollIntoView({ behavior: "smooth" });
  }

  return (
    <div className="mx-auto max-w-3xl rounded-[18px] border-2 border-ink bg-white p-4 shadow-[6px_6px_0_0_#f2b705] sm:p-5">
      <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-[1fr_1fr_auto] sm:items-end">
        <div className="text-left">
          <label htmlFor="region" className="mb-1 flex items-center gap-1 text-[11px] font-bold uppercase tracking-wide text-green-dark">
            <MapPin size={12} /> Tagasaan ka?
          </label>
          <select
            id="region"
            value={region}
            onChange={(e) => updateParam("region", e.target.value || null)}
            className="w-full rounded-md border border-paper-line bg-paper px-3 py-2.5 text-sm text-ink focus:border-green focus:outline-none"
          >
            <option value="">All regions</option>
            {REGIONS.map((r) => (
              <option key={r} value={r}>
                {r}
              </option>
            ))}
          </select>
        </div>

        <div className="text-left">
          <label htmlFor="course" className="mb-1 flex items-center gap-1 text-[11px] font-bold uppercase tracking-wide text-green-dark">
            <GraduationCap size={12} /> Course
          </label>
          <select
            id="course"
            value={course}
            onChange={(e) => updateParam("course", e.target.value || null)}
            className="w-full rounded-md border border-paper-line bg-paper px-3 py-2.5 text-sm text-ink focus:border-green focus:outline-none"
          >
            <option value="">All courses</option>
            {courses.map((c) => (
              <option key={c.slug} value={c.slug}>
                {c.name}
              </option>
            ))}
          </select>
        </div>

        <button
          type="button"
          onClick={handleSearch}
          className="flex items-center justify-center gap-1.5 rounded-md border-2 border-ink bg-sun px-5 py-2.5 text-sm font-extrabold text-ink transition-transform hover:scale-105"
        >
          <Search size={16} /> Search
        </button>
      </div>

      <p className="mt-2.5 text-[11.5px] text-ink-soft">
        Still unsure about your course?{" "}
        <Link href="/quiz" className="font-semibold text-green-dark underline decoration-dotted underline-offset-2 hover:text-green">
          Take a mini quiz
        </Link>
      </p>

      <div className="mt-3 border-t border-dashed border-paper-line pt-3">
        <label className="flex cursor-pointer items-center gap-2 text-sm font-semibold text-ink">
          <input
            type="checkbox"
            checked={libreOnly}
            onChange={(e) => updateParam("libre", e.target.checked ? "1" : null)}
            className="h-4 w-4 accent-green"
          />
          <PiggyBank size={16} className="text-green" /> Show tuition-free universities only
        </label>
        <p className="mt-1.5 pl-6 text-[11.5px] text-ink-soft">
          Private schools can be free too —{" "}
          <Link href="/scholarships" className="font-semibold text-green-dark underline decoration-dotted underline-offset-2 hover:text-green">
            see scholarship options
          </Link>
        </p>
      </div>
    </div>
  );
}
