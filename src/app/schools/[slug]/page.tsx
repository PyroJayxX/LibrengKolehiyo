import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { MapPin, Globe, CalendarClock, ArrowLeft, Scale, School, ArrowRight, Award } from "lucide-react";
import { getAllSchoolSlugs, getSchoolWithCourses } from "@/lib/data";
import { formatPassRate } from "@/lib/utils";
import Badge from "@/components/Badge";
import AdSlot from "@/components/AdSlot";

export function generateStaticParams() {
  return getAllSchoolSlugs().map((slug) => ({ slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const school = getSchoolWithCourses(slug);
  if (!school) return {};

  const title = `${school.name} — Courses, Location`;
  const description = `${school.name} in ${school.city}, ${school.province}. ${
    school.type === "public" ? "A free public school." : "A private school."
  } Learn about the undergraduate courses offered and commute notes.`;

  return {
    title,
    description,
    openGraph: { title, description },
  };
}

export default async function SchoolProfilePage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const school = getSchoolWithCourses(slug);
  if (!school) notFound();

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "CollegeOrUniversity",
    name: school.name,
    url: school.websiteUrl,
    address: {
      "@type": "PostalAddress",
      addressLocality: school.city,
      addressRegion: school.province,
      addressCountry: "PH",
    },
  };

  return (
    <div className="mx-auto max-w-4xl px-4 py-8">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />

      <Link href="/schools" className="inline-flex items-center gap-1.5 text-sm font-medium text-green hover:underline">
        <ArrowLeft size={16} /> Back to Finder
      </Link>

      <div className="mt-4 flex flex-wrap items-start justify-between gap-3">
        <div>
          <div className="flex flex-wrap items-center gap-2">
            <Badge tone={school.type === "public" ? "green" : "private"}>
              {school.type === "public" ? "Public" : "Private"}
            </Badge>
            <Badge tone="neutral">{school.region}</Badge>
          </div>
          <h1 className="mt-2 font-display text-2xl font-extrabold text-ink sm:text-3xl">
            {school.name}
          </h1>
          <p className="mt-1 flex items-center gap-1.5 text-sm text-ink-soft">
            <MapPin size={15} /> {school.city}, {school.province}
          </p>
        </div>
        <Link
          href={`/compare?a=${school.slug}`}
          className="inline-flex shrink-0 items-center gap-1.5 rounded-full border border-green px-4 py-2 text-sm font-semibold text-green-dark hover:bg-green-light"
        >
          <Scale size={16} /> Compare
        </Link>
      </div>

      <div className="mt-6">
        <div className="rounded-card border border-paper-line bg-white p-4">
          <p className="text-xs font-semibold uppercase tracking-wide text-ink-soft">Last Verified</p>
          <p className="mt-1 flex items-center gap-1.5 text-sm font-bold text-ink">
            <CalendarClock size={18} /> {school.lastVerified}
          </p>
        </div>
      </div>

      <div className="mt-4 rounded-card border border-paper-line bg-white p-4">
        <p className="text-xs font-semibold uppercase tracking-wide text-ink-soft">Commute Notes</p>
        <p className="mt-1 text-sm text-ink">{school.commuteNotes}</p>
      </div>

      {school.websiteUrl && (
        <a
          href={school.websiteUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="mt-4 inline-flex items-center gap-1.5 text-sm font-semibold text-green hover:underline"
        >
          <Globe size={16} /> Visit Official Website
        </a>
      )}

      {school.scholarships && school.scholarships.length > 0 && (
        <div className="mt-6">
          <h2 className="flex items-center gap-1.5 font-display text-xl font-bold text-ink">
            <Award size={19} className="text-route" /> Scholarships
          </h2>
          <p className="mt-1 text-sm text-ink-soft">
            Granted directly by {school.name} — separate from government programs like CHED
            Grants or DOST-SEI.{" "}
            <Link href="/scholarships" className="font-semibold text-green hover:underline">
              See other scholarship options
            </Link>
            .
          </p>
          <div className="mt-3 flex flex-col gap-3">
            {school.scholarships.map((s) => (
              <div key={s.name} className="rounded-card border border-paper-line bg-white p-4">
                <p className="font-display font-bold text-ink">{s.name}</p>
                <p className="mt-1 text-sm text-ink-soft">{s.description}</p>
              </div>
            ))}
          </div>
        </div>
      )}

      <AdSlot variant="banner" className="mt-8" />

      <h2 className="mt-8 font-display text-xl font-bold text-ink">Undergraduate Courses Offered</h2>
      <div className="mt-3 overflow-x-auto rounded-card border border-paper-line bg-white">
        <table className="w-full min-w-[32rem] border-collapse text-sm">
          <thead>
            <tr className="border-b border-paper-line text-left text-xs font-semibold uppercase tracking-wide text-ink-soft">
              <th className="px-4 py-3">Course</th>
              <th className="px-4 py-3">Board Pass Rate</th>
              <th className="px-4 py-3">CHED Status</th>
              <th className="px-4 py-3">Years Offered</th>
            </tr>
          </thead>
          <tbody>
            {school.courses.map((sc) => (
              <tr key={sc.id} className="border-b border-paper-line last:border-none">
                <td className="px-4 py-3">
                  <Link href={`/schools?course=${sc.course.slug}`} className="font-semibold text-green hover:underline">
                    {sc.course.name}
                  </Link>
                </td>
                <td className="px-4 py-3">{formatPassRate(sc.boardPassRate)}</td>
                <td className="px-4 py-3">
                  {sc.chedCoeCodStatus === "None" ? "—" : <Badge tone="sun">{sc.chedCoeCodStatus}</Badge>}
                </td>
                <td className="px-4 py-3">{sc.yearsOffered} years</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <div className="mt-8 flex flex-col items-center gap-2 rounded-[16px] border-2 border-dashed border-route bg-paper-dim px-6 py-6 text-center">
        <School size={22} className="text-route" />
        <p className="font-display text-base font-bold text-ink">
          Represent {school.name}?
        </p>
        <p className="max-w-md text-sm text-ink-soft">
          Suggest an update or correction to this listing — it&apos;s free, and it helps
          students get accurate info.
        </p>
        <Link
          href={`/get-listed?school=${encodeURIComponent(school.name)}`}
          className="mt-1 inline-flex items-center gap-1.5 rounded-full bg-ink px-4 py-2 text-sm font-bold text-white transition-transform hover:scale-105"
        >
          Update This Listing <ArrowRight size={14} />
        </Link>
      </div>
    </div>
  );
}
