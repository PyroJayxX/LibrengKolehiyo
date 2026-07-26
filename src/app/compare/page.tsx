import type { Metadata } from "next";
import { getSchools, getSchoolWithCourses } from "@/lib/data";
import ComparePicker from "@/components/ComparePicker";
import ComparisonTable from "@/components/ComparisonTable";
import AdSlot from "@/components/AdSlot";

export const metadata: Metadata = {
  title: "Compare Two Schools",
  description:
    "Compare tuition, dorm availability, accreditation, and board pass rate for two schools in Luzon side by side.",
};

export default async function ComparePage({
  searchParams,
}: {
  searchParams: Promise<{ a?: string; b?: string }>;
}) {
  const { a, b } = await searchParams;
  const schools = getSchools();
  const schoolA = a ? getSchoolWithCourses(a) : undefined;
  const schoolB = b ? getSchoolWithCourses(b) : undefined;

  return (
    <div className="mx-auto max-w-4xl px-4 py-8">
      <h1 className="font-display text-2xl font-extrabold text-ink sm:text-3xl">
        Compare Two Schools
      </h1>
      <p className="mt-1 text-sm text-ink-soft">
        Pick the two schools you want to compare side by side.
      </p>

      <div className="mt-5">
        <ComparePicker schools={schools} a={a} b={b} />
      </div>

      <AdSlot variant="banner" className="mt-6" />

      <div className="mt-6">
        {schoolA && schoolB ? (
          schoolA.slug === schoolB.slug ? (
            <p className="rounded-card border border-dashed border-paper-line bg-white p-8 text-center text-sm text-ink-soft">
              Pick two different schools to see the comparison.
            </p>
          ) : (
            <ComparisonTable schoolA={schoolA} schoolB={schoolB} />
          )
        ) : (
          <p className="rounded-card border border-dashed border-paper-line bg-white p-8 text-center text-sm text-ink-soft">
            Pick School A and School B above to see the comparison.
          </p>
        )}
      </div>
    </div>
  );
}
