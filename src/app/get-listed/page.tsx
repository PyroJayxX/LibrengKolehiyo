import type { Metadata } from "next";
import GetListedForm from "@/components/GetListedForm";

export const metadata: Metadata = {
  title: "Get Your School Listed",
  description:
    "Have a school you'd like to add or update on LibrengKolehiyoPH? Send us the details here.",
};

export default async function GetListedPage({
  searchParams,
}: {
  searchParams: Promise<{ school?: string }>;
}) {
  const { school } = await searchParams;

  return (
    <div className="mx-auto max-w-xl px-4 py-8">
      <h1 className="font-display text-2xl font-extrabold text-ink sm:text-3xl">
        {school ? `Update ${school}'s Listing` : "Get Your School Listed"}
      </h1>
      <p className="mt-1 text-sm text-ink-soft">
        {school
          ? `Suggest an edit or correction for ${school} — it's free, no cost, and helps keep the listing accurate for students.`
          : "Are you a school admin or student with a school to add or correct? Fill out the form below — it's free, no cost."}
      </p>

      <div className="mt-6">
        <GetListedForm defaultSchoolName={school} />
      </div>
    </div>
  );
}
