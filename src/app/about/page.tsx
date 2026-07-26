import type { Metadata } from "next";
import Link from "next/link";
import { Heart, Target, ShieldCheck, Code2, ArrowRight } from "lucide-react";
import { CONTACT_EMAIL } from "@/lib/constants";

export const metadata: Metadata = {
  title: "About Us",
  description:
    "LibrengKolehiyoPH is a free, independent school finder built to help Filipino students in Luzon find a college that fits their budget and course.",
};

export default function AboutPage() {
  return (
    <div className="mx-auto max-w-2xl px-4 py-8">
      <h1 className="font-display text-2xl font-extrabold text-ink sm:text-3xl">
        About LibrengKolehiyoPH
      </h1>
      <p className="mt-2 text-sm text-ink-soft">
        A free, independent school finder for students in Luzon.
      </p>

      <div className="mt-6 flex flex-col gap-5 text-sm leading-relaxed text-ink">
        <p>
          LibrengKolehiyoPH was built for one reason: too many students give up on college
          before they even start, simply because they don&apos;t know which schools they can
          actually afford. We wanted a single place where any student — no matter their
          background — could search public and private schools across Luzon by region, course,
          and tuition, without needing to create an account or hand over personal information.
        </p>

        <div className="rounded-card border border-paper-line bg-white p-4">
          <p className="flex items-center gap-2 font-display text-base font-bold text-ink">
            <Target size={18} className="text-route" /> What We Do
          </p>
          <p className="mt-1.5 text-ink-soft">
            We collect publicly available information about schools in Luzon — tuition ranges,
            courses offered, accreditation status, and board exam pass rates — and organize it
            into a simple, searchable directory. We also run a short course-picker quiz to help
            students who aren&apos;t sure what to study yet.
          </p>
        </div>

        <div className="rounded-card border border-paper-line bg-white p-4">
          <p className="flex items-center gap-2 font-display text-base font-bold text-ink">
            <ShieldCheck size={18} className="text-green" /> What We Don&apos;t Do
          </p>
          <p className="mt-1.5 text-ink-soft">
            We don&apos;t require sign-ups, we don&apos;t sell student data, and we don&apos;t
            charge schools or students to appear on or use the site. School details are
            provided for informational purposes only — always confirm tuition, admission
            requirements, and deadlines directly with the school before applying.
          </p>
        </div>

        <div className="rounded-card border border-paper-line bg-white p-4">
          <p className="flex items-center gap-2 font-display text-base font-bold text-ink">
            <Heart size={18} className="text-sun-dark" /> How We Stay Free
          </p>
          <p className="mt-1.5 text-ink-soft">
            LibrengKolehiyoPH is supported by advertising, which lets us keep the site
            completely free for students to use. See our{" "}
            <Link href="/privacy" className="font-semibold text-green-dark underline decoration-dotted underline-offset-2 hover:text-green">
              Privacy Policy
            </Link>{" "}
            for details on how ads and data work on this site.
          </p>
        </div>

        <p>
          Have questions or corrections? Visit our{" "}
          <Link href="/contact" className="font-semibold text-green-dark underline decoration-dotted underline-offset-2 hover:text-green">
            Contact page
          </Link>
          . Got a review or a feature idea? We&apos;d love to{" "}
          <Link href="/feedback" className="font-semibold text-green-dark underline decoration-dotted underline-offset-2 hover:text-green">
            hear it
          </Link>
          . If you represent a school, you can also{" "}
          <Link href="/get-listed" className="font-semibold text-green-dark underline decoration-dotted underline-offset-2 hover:text-green">
            request a listing update
          </Link>
          .
        </p>

        <div id="collaborate" className="scroll-mt-20 rounded-[16px] border-2 border-dashed border-green bg-green-light/40 p-5">
          <p className="flex items-center gap-2 font-display text-base font-bold text-ink">
            <Code2 size={18} className="text-green-dark" /> Want to Build This With Us?
          </p>
          <p className="mt-1.5 text-ink-soft">
            LibrengKolehiyoPH started as a one-person project for students in Luzon, but the
            same problem exists for students in the Visayas, Mindanao, and beyond. If
            you&apos;re a Filipino developer who wants to help scale this to other regions —
            or just believes in what we&apos;re building — I&apos;d genuinely love to talk.
          </p>
          <a
            href={`mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent("Let's collaborate on LibrengKolehiyoPH")}`}
            className="mt-4 inline-flex items-center gap-1.5 rounded-full bg-green px-4 py-2 text-sm font-bold text-white transition-transform hover:scale-105"
          >
            Let&apos;s Collaborate <ArrowRight size={14} />
          </a>
        </div>
      </div>
    </div>
  );
}
