import { Fragment, Suspense } from "react";
import type { Metadata } from "next";
import Link from "next/link";
import { MapPin, ChevronRight } from "lucide-react";
import { getSchools } from "@/lib/data";
import SchoolSearchFilter from "@/components/SchoolSearchFilter";
import AdSlot from "@/components/AdSlot";

export const metadata: Metadata = {
  title: "Explore Scholarships",
  description:
    "Browse schools in Luzon and open a school's profile to see the merit scholarships it grants directly.",
};

interface ScholarshipsSearchParams {
  region?: string;
  q?: string;
}

export default async function ScholarshipsPage({
  searchParams,
}: {
  searchParams: Promise<ScholarshipsSearchParams>;
}) {
  const params = await searchParams;
  const schools = getSchools({ region: params.region, query: params.q, type: "private" });

  return (
    <div>
      <header className="px-4 pb-8 pt-12 sm:pt-16">
        <div className="mx-auto max-w-2xl text-center">
          <h1 className="font-display text-3xl font-extrabold leading-[1.08] tracking-tight sm:text-4xl">
            Explore Scholarships
          </h1>
          <p className="mx-auto mt-4  text-[15px] leading-relaxed text-ink-soft sm:text-base">
            Browse private schools below, then open one to see the merit scholarships it grants
            directly for top scorers or valedictorians.
          </p>
        </div>

        <div className="mt-8">
          <Suspense fallback={<div className="mx-auto h-16 max-w-2xl rounded-md bg-paper-dim" />}>
            <SchoolSearchFilter />
          <p className="mx-auto mt-4 max-w-xl text-center text-xs text-ink-soft italic">
            Public schools (SUCs/LUCs) aren&apos;t listed here — they&apos;re already tuition-free
            under RA 10931, so there&apos;s no scholarship needed to get in.
          </p>
          </Suspense>
        </div>
      </header>

      <div className="mx-auto max-w-3xl px-4">
        <AdSlot variant="banner" />

        <div className="mt-8 pb-16">
          <p className="text-xs font-extrabold uppercase tracking-wide text-route">
            {schools.length} school{schools.length === 1 ? "" : "s"} found
          </p>
          <h2 className="mt-1 font-display text-xl font-extrabold sm:text-2xl">
            Open a School to See Its Scholarships
          </h2>
          <p className="mt-1 text-sm text-ink-soft">
            Not every school has a documented scholarship yet — schools that do will show it on
            their profile.
          </p>

          {schools.length === 0 ? (
            <p className="mt-6 rounded-card border border-dashed border-paper-line bg-white p-8 text-center text-sm text-ink-soft">
              No schools found. Try a different name or region.
            </p>
          ) : (
            <div className="mt-5 flex flex-col divide-y divide-paper-line rounded-card border border-paper-line bg-white">
              {schools.map((school, i) => (
                <Fragment key={school.id}>
                  <Link
                    href={`/schools/${school.slug}`}
                    className="flex items-center justify-between gap-3 px-4 py-3.5 transition-colors hover:bg-paper-dim"
                  >
                    <div>
                      <p className="font-display font-bold text-ink">{school.name}</p>
                      <p className="mt-0.5 flex items-center gap-1 text-xs text-ink-soft">
                        <MapPin size={12} className="shrink-0" /> {school.city}, {school.province}
                      </p>
                    </div>
                    <ChevronRight size={16} className="shrink-0 text-ink-soft" />
                  </Link>
                  {i === 4 && (
                    <div className="px-4 py-3.5">
                      <AdSlot variant="in-feed" />
                    </div>
                  )}
                </Fragment>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
