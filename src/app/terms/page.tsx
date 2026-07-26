import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Terms of Use",
  description: "The terms and conditions for using LibrengKolehiyoPH.",
};

const LAST_UPDATED = "July 25, 2026";

function Section({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <section className="mt-6">
      <h2 className="font-display text-lg font-bold text-ink">{title}</h2>
      <div className="mt-1.5 flex flex-col gap-2 text-sm leading-relaxed text-ink-soft">
        {children}
      </div>
    </section>
  );
}

export default function TermsPage() {
  return (
    <div className="mx-auto max-w-2xl px-4 py-8">
      <h1 className="font-display text-2xl font-extrabold text-ink sm:text-3xl">
        Terms of Use
      </h1>
      <p className="mt-1 text-xs text-ink-soft">Last updated: {LAST_UPDATED}</p>

      <p className="mt-4 text-sm leading-relaxed text-ink-soft">
        By using LibrengKolehiyoPH (&ldquo;the site&rdquo;), you agree to these terms. If you do
        not agree, please don&apos;t use the site.
      </p>

      <Section title="Informational Use Only">
        <p>
          School information on this site — including tuition ranges, courses, accreditation
          status, and board exam pass rates — is gathered from publicly available sources and is
          provided for general informational purposes only. It may be incomplete, outdated, or
          inaccurate. Always verify tuition, admission requirements, and deadlines directly with
          the school before making any decisions or applying.
        </p>
      </Section>

      <Section title="No Guarantees">
        <p>
          LibrengKolehiyoPH is not affiliated with, endorsed by, or an official representative
          of any school listed on this site, unless explicitly stated. We make no guarantees
          about admission outcomes, scholarship availability, or the continued accuracy of any
          listing.
        </p>
      </Section>

      <Section title="Free to Use">
        <p>
          The site is free to use and does not require an account. We do not charge students or
          schools to search, browse, or request a listing update.
        </p>
      </Section>

      <Section title="Third-Party Links & Advertising">
        <p>
          The site contains links to third-party school websites and displays advertising
          through Google AdSense. We are not responsible for the content, accuracy, or privacy
          practices of external sites you visit through these links or ads. See our{" "}
          <Link href="/privacy" className="font-semibold text-green-dark underline decoration-dotted underline-offset-2 hover:text-green">
            Privacy Policy
          </Link>{" "}
          for details on advertising.
        </p>
      </Section>

      <Section title="User-Submitted Information">
        <p>
          Anyone submitting a listing request through the{" "}
          <Link href="/get-listed" className="font-semibold text-green-dark underline decoration-dotted underline-offset-2 hover:text-green">
            Get Listed form
          </Link>{" "}
          is responsible for the accuracy of the information they provide. We reserve the right
          to review, edit, or decline any submitted listing update.
        </p>
      </Section>

      <Section title="Limitation of Liability">
        <p>
          LibrengKolehiyoPH is provided &ldquo;as is&rdquo; without warranties of any kind. We
          are not liable for any decisions made, or losses incurred, based on information found
          on this site.
        </p>
      </Section>

      <Section title="Changes to These Terms">
        <p>
          We may update these terms from time to time. Continued use of the site after changes
          are posted means you accept the updated terms.
        </p>
      </Section>

      <Section title="Contact Us">
        <p>
          Questions about these terms? Visit our{" "}
          <Link href="/contact" className="font-semibold text-green-dark underline decoration-dotted underline-offset-2 hover:text-green">
            Contact page
          </Link>
          .
        </p>
      </Section>
    </div>
  );
}
