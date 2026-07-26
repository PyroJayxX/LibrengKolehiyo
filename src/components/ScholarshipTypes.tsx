import Link from "next/link";
import { GraduationCap, Users, BadgeCheck, PiggyBank, ArrowRight } from "lucide-react";

const ITEMS = [
  {
    icon: GraduationCap,
    title: "Full Merit Scholarships",
    body: "Many private schools offer full free tuition to valedictorians, salutatorians, and other top students.",
  },
  {
    icon: Users,
    title: "LGU Scholarships",
    body: "Some cities and provinces fund the education of their residents — check with your city or municipal hall if they run a program like this.",
  },
  {
    icon: BadgeCheck,
    title: "CHED Grants",
    body: "Tulong Dunong and other CHED programs help cover tuition and allowances for qualified students.",
  },
  {
    icon: PiggyBank,
    title: "DOST-SEI Scholarships",
    body: "For students in Science, Tech, Engineering, and Math (STEM) — with a monthly stipend and book allowance on top.",
  },
];

export default function ScholarshipTypes() {
  return (
    <div className="rounded-[20px] bg-green px-6 py-10 text-white sm:px-10">
      <p className="text-xs font-extrabold uppercase tracking-wide text-sun">Good to Know</p>
      <div className="mt-2 flex flex-wrap items-center gap-4">
        <h2 className="font-display text-2xl font-extrabold sm:text-3xl">
          Free Doesn&apos;t Just Mean Public University
        </h2>
        <Link
          href="/scholarships"
          className="inline-flex shrink-0 items-center gap-1.5 rounded-full bg-sun px-5 py-2.5 text-sm font-extrabold text-ink transition-transform hover:scale-105"
        >
          Explore Scholarships <ArrowRight size={15} />
        </Link>
      </div>
      <p className="mt-2 max-w-xl text-sm text-white/80">
        There are many ways to study for free or close to it — not just at a state university.
      </p>

      <div className="mt-6 grid grid-cols-1 gap-3.5 sm:grid-cols-2">
        {ITEMS.map(({ icon: Icon, title, body }) => (
          <div
            key={title}
            className="flex gap-3 rounded-xl border border-white/15 bg-white/10 p-4"
          >
            <Icon size={20} className="mt-0.5 shrink-0 text-sun" />
            <div>
              <h3 className="text-sm font-bold">{title}</h3>
              <p className="mt-1 text-xs leading-relaxed text-white/80">{body}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
