import Link from "next/link";
import { createPageMetadata } from "@/lib/seo";

export const metadata = createPageMetadata(
  "Terms of Use",
  "Terms for using the TejoVik Technology Solutions website.",
  "/terms",
);

export default function TermsPage() {
  return (
    <main className="container mx-auto max-w-3xl px-6 py-16 md:py-24">
      <header className="border-b border-slate-200 pb-8">
        <p className="text-sm font-semibold uppercase tracking-wider text-blue-700">
          TejoVik Technology Solutions
        </p>
        <h1 className="mt-3 text-4xl font-bold tracking-tight text-slate-950">
          Terms of Use
        </h1>
        <p className="mt-3 text-sm text-slate-500">
          Effective <time dateTime="2026-12-23">23 December 2026</time>
        </p>
      </header>

      <div className="mt-8 space-y-8 text-base leading-7 text-slate-700">
        <p>
          These terms apply to your use of the TejoVik Technology Solutions
          website. By using the site, you agree to use it lawfully and in
          accordance with these terms.
        </p>

        <section>
          <h2 className="text-xl font-bold text-slate-950">Website information</h2>
          <p className="mt-2">
            The site provides general information about TejoVik and its services.
            It is not an offer to provide services or a substitute for a written
            project agreement. Any work we undertake for a client will be subject
            to a separate agreement.
          </p>
        </section>

        <section>
          <h2 className="text-xl font-bold text-slate-950">Acceptable use</h2>
          <p className="mt-2">
            Do not use the site to break the law, interfere with its operation,
            attempt unauthorized access, or upload malicious code. Do not misuse
            the contact form or submit information you are not entitled to share.
          </p>
        </section>

        <section>
          <h2 className="text-xl font-bold text-slate-950">Content and links</h2>
          <p className="mt-2">
            Unless otherwise noted, the site’s text, branding, and design belong
            to TejoVik or its licensors. Third-party names and links remain the
            property and responsibility of their respective owners. A link does
            not imply endorsement.
          </p>
        </section>

        <section>
          <h2 className="text-xl font-bold text-slate-950">Availability and liability</h2>
          <p className="mt-2">
            We aim to keep the site accurate and available, but it may change or
            be unavailable from time to time. To the extent permitted by
            applicable law, the site is provided without warranties and TejoVik
            is not liable for indirect loss arising from its use. Nothing in
            these terms limits liability that cannot lawfully be limited.
          </p>
        </section>

        <section>
          <h2 className="text-xl font-bold text-slate-950">Privacy and contact</h2>
          <p className="mt-2">
            Our <Link className="font-semibold text-blue-700 underline underline-offset-2" href="/privacy">Privacy Notice</Link>{" "}
            explains how enquiry information is handled. For questions about
            these terms, email{" "}
            <a
              className="font-semibold text-blue-700 underline underline-offset-2"
              href="mailto:tech-info@tejovik.com"
            >
              tech-info@tejovik.com
            </a>
            .
          </p>
        </section>
      </div>
    </main>
  );
}
