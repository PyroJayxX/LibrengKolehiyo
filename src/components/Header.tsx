"use client";

import Link from "next/link";
import { useState } from "react";
import { Menu, X } from "lucide-react";
import { cn } from "@/lib/utils";

const NAV_LINKS = [
  { href: "/schools", label: "Find a School" },
  { href: "/compare", label: "Compare" },
  { href: "/quiz", label: "Course Quiz" },
  { href: "/feedback", label: "Feedback" },
];

export default function Header() {
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 border-b-2 border-paper-line bg-paper">
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-4 py-3">
        <Link href="/" className="flex items-center gap-2 font-display text-lg font-extrabold">
          <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-sun font-display text-sm font-extrabold text-green-dark">
            LK
          </span>
          LibrengKolehiyo<span className="text-route">PH</span>
        </Link>

        <nav className="hidden items-center gap-7 text-sm font-semibold md:flex">
          {NAV_LINKS.map((link) => (
            <Link key={link.href} href={link.href} className="text-ink/75 transition-opacity hover:opacity-100 hover:text-ink">
              {link.label}
            </Link>
          ))}
          <Link
            href="/scholarships"
            className="rounded-full bg-sun px-4 py-2 text-sm font-extrabold text-ink/90 transition-transform hover:scale-105"
          >
            Explore Scholarships
          </Link>
          <Link
            href="/get-listed"
            className="rounded-full bg-green px-4 py-2 text-sm font-bold text-white transition-transform hover:scale-105"
          >
            Get Your School Listed
          </Link>
        </nav>

        <button
          type="button"
          className="flex h-9 w-9 items-center justify-center rounded-lg border border-paper-line text-ink hover:bg-paper-dim md:hidden"
          onClick={() => setOpen((v) => !v)}
          aria-label={open ? "Close menu" : "Open menu"}
          aria-expanded={open}
        >
          {open ? <X size={20} /> : <Menu size={20} />}
        </button>
      </div>

      <nav
        className={cn(
          "grid gap-1 border-t border-paper-line px-4 pb-3 text-sm font-semibold md:hidden",
          open ? "grid-rows-[1fr] pt-2 opacity-100" : "hidden",
        )}
      >
        {NAV_LINKS.map((link) => (
          <Link
            key={link.href}
            href={link.href}
            onClick={() => setOpen(false)}
            className="rounded-md px-2 py-2 text-ink/80 transition-colors hover:bg-paper-dim"
          >
            {link.label}
          </Link>
        ))}
        <Link
          href="/scholarships"
          onClick={() => setOpen(false)}
          className="mt-1 rounded-md bg-sun px-2 py-2 text-center font-extrabold text-ink"
        >
          Explore Scholarships
        </Link>
        <Link
          href="/get-listed"
          onClick={() => setOpen(false)}
          className="mt-1 rounded-md bg-green px-2 py-2 text-center font-bold text-white"
        >
          Get Your School Listed
        </Link>
      </nav>
    </header>
  );
}
