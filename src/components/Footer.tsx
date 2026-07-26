import Link from "next/link";

const COLUMNS: { heading: string; links: { href: string; label: string }[] }[] = [
  {
    heading: "Explore",
    links: [
      { href: "/schools", label: "Find a School" },
      { href: "/compare", label: "Compare Schools" },
      { href: "/quiz", label: "Course Quiz" },
      { href: "/feedback", label: "Feedback" },
    ],
  },
  {
    heading: "For Schools",
    links: [{ href: "/get-listed", label: "Get Your School Listed" }],
  },
  {
    heading: "Company",
    links: [
      { href: "/about", label: "About" },
      { href: "/contact", label: "Contact" },
      { href: "/about#collaborate", label: "Collaborate With Us" },
    ],
  },
  {
    heading: "Legal",
    links: [
      { href: "/privacy", label: "Privacy Policy" },
      { href: "/terms", label: "Terms of Use" },
    ],
  },
];

export default function Footer() {
  return (
    <footer className="mt-16 border-t-2 border-paper-line bg-paper-dim">
      <div className="mx-auto max-w-6xl px-4 py-10">
        <div className="flex flex-col gap-8 sm:flex-row sm:justify-between">
          <div className="max-w-xs">
            <Link href="/" className="flex items-center gap-2 font-display text-lg font-extrabold text-ink">
              <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-sun font-display text-sm font-extrabold text-green-dark">
                LK
              </span>
              LibrengKolehiyo<span className="text-route">PH</span>
            </Link>
            <p className="mt-3 text-sm text-ink-soft">
                        Ads help keep LibrengKolehiyoPH free to use for every needing student, no hidden fees. 
                        <br></br><br></br>
                        Please support our site by disabling your ad blocker.

            </p>
          </div>

          <div className="grid grid-cols-2 gap-8 sm:grid-cols-4 sm:gap-10">
            {COLUMNS.map((col) => (
              <div key={col.heading}>
                <p className="text-xs font-extrabold uppercase tracking-wide text-ink">{col.heading}</p>
                <ul className="mt-3 flex flex-col gap-2.5">
                  {col.links.map((link) => (
                    <li key={link.href}>
                      <Link href={link.href} className="text-sm text-ink-soft hover:text-green">
                        {link.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>

        <div className="mt-10 flex flex-col gap-2 border-t border-paper-line pt-6 text-xs text-ink-soft sm:flex-row sm:items-center sm:justify-between">
          <p>© {new Date().getFullYear()} LibrengKolehiyoPH. All rights reserved.</p>
          <p>Always verify details on the school&apos;s official website before applying.</p>
        </div>
      </div>
    </footer>
  );
}
