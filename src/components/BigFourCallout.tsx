import Link from "next/link";
import { Lock } from "lucide-react";

interface BigFourSchool {
  name: string;
  note: string;
  href: string;
}

const BIG_FOUR: BigFourSchool[] = [
  {
    name: "University of the Philippines",
    note: "Public and the most merit-accessible of the four — tuition isn't the barrier here, UPCAT's acceptance rate is.",
    href: "/schools/up-diliman",
  },
  {
    name: "Ateneo de Manila University",
    note: "Private, and one of the strongest launchpads in the country for a serious career. It also runs full-ride merit scholarships for top students who can't afford tuition.",
    href: "https://www.ateneo.edu",
  },
  {
    name: "De La Salle University",
    note: "Private, with the same reputation for opening doors — and its own merit scholarships for hardworking applicants regardless of income.",
    href: "https://www.dlsu.edu.ph",
  },
  {
    name: "University of Santo Tomas",
    note: "Private, with relatively lower tuition than the other two, plus academic scholarships for students who qualify.",
    href: "https://www.ust.edu.ph",
  },
];

export default function BigFourCallout() {
  return (
    <div className="rounded-[18px] border-2 border-dashed border-route bg-route-light/40 px-6 py-8 sm:px-8">
      <p className="flex items-center gap-1.5 text-xs font-extrabold uppercase tracking-wide text-route">
        <Lock size={14} /> Just So You Know
      </p>
      <h2 className="mt-2 font-display text-xl font-extrabold text-ink sm:text-2xl">
        The <span className="text-route text-3xl">Big Four</span> Universities: Where most <span className="text-sun-dark text-3xl">Opportunities</span> are <span className="text-route text-3xl">Gatekept</span>
      </h2>
      <p className="mt-2 max-w-4xl text-sm text-ink-soft">
        UP, Ateneo, La Salle, and UST dominate boardrooms, government, and alumni networks that
        most other schools can&apos;t touch — if you&apos;re serious about building a career,
        these are genuinely the schools worth considering. The catch is cost and competition, not
        talent. All four run merit scholarships for hardworking students, on top of the{" "}
        <Link href="/scholarships" className="font-semibold text-route underline decoration-dotted underline-offset-2 hover:text-ink">
          other scholarship options
        </Link>{" "}
        already open to you. A locked door still has a key — you just have to work for it.
      </p>
      <div className="mt-5 grid gap-3 sm:grid-cols-2">
        {BIG_FOUR.map((school) => (
          <a
            key={school.name}
            href={school.href}
            {...(school.href.startsWith("http")
              ? { target: "_blank", rel: "noopener noreferrer" }
              : {})}
            className="rounded-md border border-paper-line bg-white/80 p-3 text-sm transition-colors hover:border-route"
          >
            <p className="font-bold text-ink">{school.name}</p>
            <p className="mt-0.5 text-xs text-ink-soft">{school.note}</p>
          </a>
        ))}
      </div>
    </div>
  );
}
