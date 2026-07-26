import Link from "next/link";
import type { SchoolWithCourses } from "@/lib/types";
import { formatPassRate } from "@/lib/utils";
import Badge from "@/components/Badge";

function Row({
  label,
  a,
  b,
}: {
  label: string;
  a: React.ReactNode;
  b: React.ReactNode;
}) {
  return (
    <tr className="border-b border-paper-line last:border-none">
      <th className="w-32 shrink-0 py-3 pr-3 text-left align-top text-xs font-semibold uppercase tracking-wide text-ink-soft sm:w-40">
        {label}
      </th>
      <td className="py-3 pr-3 align-top text-sm text-ink">{a}</td>
      <td className="py-3 align-top text-sm text-ink">{b}</td>
    </tr>
  );
}

export default function ComparisonTable({
  schoolA,
  schoolB,
}: {
  schoolA: SchoolWithCourses;
  schoolB: SchoolWithCourses;
}) {
  const courseNames = Array.from(
    new Set([...schoolA.courses, ...schoolB.courses].map((c) => c.course.name)),
  );

  return (
    <div className="overflow-x-auto rounded-card border border-paper-line bg-white p-4">
      <table className="w-full min-w-[36rem] border-collapse">
        <thead>
          <tr className="border-b border-paper-line">
            <th className="w-32 sm:w-40" />
            {[schoolA, schoolB].map((s) => (
              <th key={s.id} className="py-2 pr-3 text-left">
                <Link href={`/schools/${s.slug}`} className="font-display text-base font-bold text-ink hover:text-green">
                  {s.name}
                </Link>
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          <Row
            label="Type"
            a={<Badge tone={schoolA.type === "public" ? "green" : "private"}>{schoolA.type}</Badge>}
            b={<Badge tone={schoolB.type === "public" ? "green" : "private"}>{schoolB.type}</Badge>}
          />
          <Row label="Location" a={`${schoolA.city}, ${schoolA.province}`} b={`${schoolB.city}, ${schoolB.province}`} />
          <Row label="Region" a={schoolA.region} b={schoolB.region} />
          <Row
            label="Website"
            a={<a href={schoolA.websiteUrl} target="_blank" rel="noopener noreferrer" className="text-green underline">Visit</a>}
            b={<a href={schoolB.websiteUrl} target="_blank" rel="noopener noreferrer" className="text-green underline">Visit</a>}
          />
          {courseNames.map((name) => {
            const a = schoolA.courses.find((c) => c.course.name === name);
            const b = schoolB.courses.find((c) => c.course.name === name);
            return (
              <Row
                key={name}
                label={name}
                a={a ? formatPassRate(a.boardPassRate) : "—"}
                b={b ? formatPassRate(b.boardPassRate) : "—"}
              />
            );
          })}
        </tbody>
      </table>
    </div>
  );
}
