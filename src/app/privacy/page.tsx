import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description:
    "How LibrengKolehiyoPH collects, uses, and protects information, including data collected by advertising partners like Google AdSense.",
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

export default function PrivacyPolicyPage() {
  return (
    <div className="mx-auto max-w-2xl px-4 py-8">
      <h1 className="font-display text-2xl font-extrabold text-ink sm:text-3xl">
        Privacy Policy
      </h1>
      <p className="mt-1 text-xs text-ink-soft">Last updated: {LAST_UPDATED}</p>

      <p className="mt-4 text-sm leading-relaxed text-ink-soft">
        LibrengKolehiyoPH (&ldquo;we,&rdquo; &ldquo;us&rdquo;) does not require an account or
        login to use the site. This policy explains what limited information we and our
        advertising partners collect, and how it&apos;s used.
      </p>

      <Section title="Information We Collect Directly">
        <p>
          We do not require registration to search or browse schools. The only information we
          collect directly is what you voluntarily submit through our{" "}
          <Link href="/get-listed" className="font-semibold text-green-dark underline decoration-dotted underline-offset-2 hover:text-green">
            Get Listed form
          </Link>{" "}
          (name, email, and message) or by emailing us — used solely to respond to your request
          and to review or update school listings.
        </p>
      </Section>

      <Section title="Cookies and Advertising (Google AdSense)">
        <p>
          This site is supported by advertising served through Google AdSense. Google and its
          partners use cookies and similar technologies to serve ads based on your prior visits
          to this and other websites.
        </p>
        <p>
          Google&apos;s use of advertising cookies enables it and its partners to serve ads to
          you based on your visit to this site and/or other sites on the Internet. You may opt
          out of personalized advertising by visiting{" "}
          <a
            href="https://adssettings.google.com"
            target="_blank"
            rel="noopener noreferrer"
            className="font-semibold text-green-dark underline decoration-dotted underline-offset-2 hover:text-green"
          >
            Google Ads Settings
          </a>
          . Third-party vendors, including Google, use cookies to serve ads based on your prior
          visits to this website. You can also opt out of some third-party vendors&apos; use of
          cookies for personalized advertising by visiting{" "}
          <a
            href="https://www.aboutads.info/choices/"
            target="_blank"
            rel="noopener noreferrer"
            className="font-semibold text-green-dark underline decoration-dotted underline-offset-2 hover:text-green"
          >
            aboutads.info
          </a>
          .
        </p>
        <p>
          If you are visiting from the European Economic Area, the UK, or Switzerland, ads on
          this site are served in accordance with Google&apos;s EU user consent requirements,
          and a consent option is presented before personalized ads are shown.
        </p>
      </Section>

      <Section title="Analytics">
        <p>
          We may use privacy-conscious analytics tools to understand aggregate traffic patterns
          (e.g. which pages and regions are most viewed) so we can improve the site. This data
          is anonymized or aggregated and is not used to identify individual visitors.
        </p>
      </Section>

      <Section title="Children's Privacy">
        <p>
          LibrengKolehiyoPH is intended for use by students of college age and their families.
          We do not knowingly collect personal information from children under 13. Since no
          account is required to browse the site, we do not knowingly gather personal data from
          any visitor beyond what is described above.
        </p>
      </Section>

      <Section title="Data Retention & Your Choices">
        <p>
          Information submitted through the Get Listed form is retained only as long as needed
          to review and act on the request. You may email us at any time to request that we
          delete information you submitted.
        </p>
      </Section>

      <Section title="Changes to This Policy">
        <p>
          We may update this Privacy Policy from time to time. Changes will be posted on this
          page with an updated &ldquo;Last updated&rdquo; date.
        </p>
      </Section>

      <Section title="Contact Us">
        <p>
          Questions about this policy? Visit our{" "}
          <Link href="/contact" className="font-semibold text-green-dark underline decoration-dotted underline-offset-2 hover:text-green">
            Contact page
          </Link>
          .
        </p>
      </Section>
    </div>
  );
}
