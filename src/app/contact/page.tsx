import type { Metadata } from "next";
import Link from "next/link";
import { Mail, School, MessageCircle, Sparkles } from "lucide-react";
import { CONTACT_EMAIL } from "@/lib/constants";

export const metadata: Metadata = {
  title: "Contact Us",
  description:
    "Get in touch with LibrengKolehiyoPH — report an error, ask a question, or send feedback.",
};

export default function ContactPage() {
  return (
    <div className="mx-auto max-w-xl px-4 py-8">
      <h1 className="font-display text-2xl font-extrabold text-ink sm:text-3xl">
        Contact Us
      </h1>
      <p className="mt-2 text-sm text-ink-soft">
        Questions, corrections, or feedback — we&apos;d like to hear it.
      </p>

      <div className="mt-6 flex flex-col gap-4">
        <a
          href={`mailto:${CONTACT_EMAIL}`}
          className="flex items-center gap-3 rounded-card border border-paper-line bg-white p-4 transition-colors hover:border-green"
        >
          <Mail size={20} className="shrink-0 text-green" />
          <span>
            <span className="block text-sm font-bold text-ink">Email Us</span>
            <span className="block text-sm text-ink-soft">{CONTACT_EMAIL}</span>
          </span>
        </a>

        <Link
          href="/get-listed"
          className="flex items-center gap-3 rounded-card border border-paper-line bg-white p-4 transition-colors hover:border-green"
        >
          <School size={20} className="shrink-0 text-green" />
          <span>
            <span className="block text-sm font-bold text-ink">Represent a School?</span>
            <span className="block text-sm text-ink-soft">
              Use the Get Listed form to add or correct a school&apos;s details.
            </span>
          </span>
        </Link>

        <Link
          href="/feedback"
          className="flex items-center gap-3 rounded-card border border-paper-line bg-white p-4 transition-colors hover:border-green"
        >
          <Sparkles size={20} className="shrink-0 text-green" />
          <span>
            <span className="block text-sm font-bold text-ink">Leave a Review or Request a Feature</span>
            <span className="block text-sm text-ink-soft">
              Tell us what&apos;s working, what&apos;s missing, or what you&apos;d like to see next.
            </span>
          </span>
        </Link>

        <div className="flex items-center gap-3 rounded-card border border-dashed border-paper-line bg-paper-dim p-4">
          <MessageCircle size={20} className="shrink-0 text-ink-soft" />
          <span className="text-sm text-ink-soft">
            Found incorrect information on a school or course page? Email us the page link and
            what needs fixing — we review corrections regularly.
          </span>
        </div>
      </div>
    </div>
  );
}
