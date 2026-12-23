import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft, ArrowUpRight, CalendarDays, Mail, ShieldCheck } from "lucide-react";
import { createPageMetadata } from "@/lib/seo";

export const metadata: Metadata = createPageMetadata(
  "Privacy Notice",
  "How TejoVik Technology Solutions handles information submitted through its website contact form.",
  "/privacy",
);

const sections = [
  {
    number: "01",
    title: "Information you provide",
    body: (
      <p>
        When you send an enquiry, we collect your name, email address and project
        description. You may also provide your company, project type and estimated
        budget.
      </p>
    ),
  },
  {
    number: "02",
    title: "How we use it",
    body: (
      <p>
        We use enquiry details to understand your request, respond to you and
        manage any follow-up or related business records.
      </p>
    ),
  },
  {
    number: "03",
    title: "Service providers",
    body: (
      <p>
        Contact form submissions are delivered to TejoVik through Resend, our
        email delivery provider. Website hosting and delivery providers may also
        process technical request information to operate and protect the site.
        These providers handle information under their own service terms and
        privacy notices.
      </p>
    ),
  },
  {
    number: "04",
    title: "Retention",
    body: (
      <p>
        We keep enquiry information while responding to your request and for as
        long as needed for required business records or legal obligations. We
        delete or otherwise dispose of information when it is no longer needed
        for those purposes.
      </p>
    ),
  },
];

function ContactEmail() {
  return (
    <a
      className="font-semibold text-[#1558e8] underline decoration-[#1558e8]/30 underline-offset-4 transition hover:text-[#ff624b] hover:decoration-[#ff624b]"
      href="mailto:tech-info@tejovik.com"
    >
      tech-info@tejovik.com
    </a>
  );
}

export default function PrivacyPage() {
  return (
    <main className="bg-[#f6f8fc] text-slate-800">
      {/* Branded page introduction */}
      <section className="relative isolate overflow-hidden bg-[#07152f] px-5 pb-14 pt-14 text-white sm:px-8 sm:pb-16 sm:pt-16 lg:pb-20 lg:pt-20">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 -z-10 overflow-hidden"
        >
          <div className="absolute -left-40 -top-48 h-[28rem] w-[28rem] rounded-full bg-[#1459e8]/25 blur-[110px]" />
          <div className="absolute -right-32 -bottom-52 h-[28rem] w-[28rem] rounded-full bg-[#ff493f]/15 blur-[110px]" />
          <div className="absolute inset-0 opacity-[0.08] [background-image:linear-gradient(rgba(255,255,255,.13)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,.13)_1px,transparent_1px)] [background-size:52px_52px] [mask-image:linear-gradient(to_bottom,black,transparent_90%)]" />
        </div>

        <div className="mx-auto max-w-6xl">
          <Link
            href="/"
            className="inline-flex items-center gap-2 text-sm font-medium text-blue-100/70 transition hover:text-white"
          >
            <ArrowLeft size={16} />
            Back to home
          </Link>

          <div className="mt-9 flex flex-wrap items-center gap-3">
            <span className="inline-flex items-center gap-2 rounded-full border border-blue-300/25 bg-blue-400/10 px-3.5 py-1.5 text-xs font-bold uppercase tracking-[0.15em] text-blue-100">
              <ShieldCheck size={14} />
              Your information matters
            </span>
            <span className="inline-flex items-center gap-2 text-xs font-medium text-blue-100/55">
              <CalendarDays size={14} />
              Effective 23 December 2026
            </span>
          </div>

          <div className="mt-6 max-w-3xl">
            <h1 className="font-['Manrope'] text-4xl font-extrabold tracking-[-0.045em] sm:text-5xl lg:text-6xl">
              Privacy
              <span className="bg-gradient-to-r from-[#56a8ff] via-[#8a8cff] to-[#ff7654] bg-clip-text text-transparent">
                {" "}Notice.
              </span>
            </h1>
            <p className="mt-5 max-w-2xl text-base leading-7 text-blue-100/70 sm:text-lg sm:leading-8">
              A clear explanation of how TejoVik Technology Solutions handles
              information you share with us through this website.
            </p>
          </div>
        </div>
      </section>

      {/* Main privacy content */}
      <section className="px-5 py-12 sm:px-8 sm:py-16 lg:py-20">
        <div className="mx-auto grid max-w-6xl gap-10 lg:grid-cols-[260px_minmax(0,1fr)] lg:gap-16">
          <aside className="h-fit lg:sticky lg:top-28">
            <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-[0_12px_35px_rgba(15,35,75,.05)]">
              <p className="text-xs font-bold uppercase tracking-[0.16em] text-[#1558e8]">
                On this page
              </p>
              <nav aria-label="Privacy notice sections" className="mt-4 space-y-1">
                {[
                  ["information", "Information you provide"],
                  ["use", "How we use it"],
                  ["providers", "Service providers"],
                  ["retention", "Retention"],
                  ["requests", "Your requests"],
                  ["contact", "Contact"],
                ].map(([id, label], index) => (
                  <a
                    key={id}
                    href={`#${id}`}
                    className="group flex items-center gap-3 rounded-lg px-2.5 py-2 text-sm text-slate-600 transition hover:bg-blue-50 hover:text-[#1558e8]"
                  >
                    <span className="w-5 text-[10px] font-bold tabular-nums text-slate-400 group-hover:text-[#1558e8]">
                      {String(index + 1).padStart(2, "0")}
                    </span>
                    {label}
                  </a>
                ))}
              </nav>
              <div className="mt-5 border-t border-slate-100 pt-5">
                <p className="text-xs leading-5 text-slate-500">
                  Questions about your information?
                </p>
                <a
                  href="mailto:tech-info@tejovik.com"
                  className="mt-2 inline-flex items-center gap-2 text-sm font-bold text-[#1558e8] transition hover:text-[#ff624b]"
                >
                  Email TejoVik <ArrowUpRight size={14} />
                </a>
              </div>
            </div>
          </aside>

          <article className="min-w-0">
            <div className="rounded-2xl border border-slate-200/80 bg-white p-6 shadow-[0_16px_45px_rgba(15,35,75,.045)] sm:p-9 lg:p-11">
              <p className="text-base leading-8 text-slate-600">
                This notice explains how TejoVik Technology Solutions
                (&ldquo;TejoVik&rdquo;, &ldquo;we&rdquo; or &ldquo;us&rdquo;)
                handles information you submit through this website.
              </p>

              <div className="mt-9 space-y-0">
                {sections.map((section, index) => {
                  const ids = ["information", "use", "providers", "retention"];
                  return (
                    <section
                      key={section.number}
                      id={ids[index]}
                      className="scroll-mt-28 border-t border-slate-100 py-7 first:border-t-0 first:pt-0"
                    >
                      <div className="flex gap-4 sm:gap-5">
                        <span className="mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-blue-50 text-xs font-extrabold text-[#1558e8] ring-1 ring-blue-100">
                          {section.number}
                        </span>
                        <div className="min-w-0">
                          <h2 className="font-['Manrope'] text-xl font-bold tracking-tight text-slate-950">
                            {section.title}
                          </h2>
                          <div className="mt-3 text-[15px] leading-7 text-slate-600">
                            {section.body}
                          </div>
                        </div>
                      </div>
                    </section>
                  );
                })}

                <section id="requests" className="scroll-mt-28 border-t border-slate-100 py-7">
                  <div className="flex gap-4 sm:gap-5">
                    <span className="mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-blue-50 text-xs font-extrabold text-[#1558e8] ring-1 ring-blue-100">
                      05
                    </span>
                    <div className="min-w-0">
                      <h2 className="font-['Manrope'] text-xl font-bold tracking-tight text-slate-950">
                        Your requests
                      </h2>
                      <p className="mt-3 text-[15px] leading-7 text-slate-600">
                        To ask a question or request correction or deletion of
                        information you have sent us, email <ContactEmail />.
                        We may need to retain information where required for
                        business records or by law.
                      </p>
                    </div>
                  </div>
                </section>

                <section id="contact" className="scroll-mt-28 border-t border-slate-100 pt-7">
                  <div className="flex gap-4 sm:gap-5">
                    <span className="mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-blue-50 text-xs font-extrabold text-[#1558e8] ring-1 ring-blue-100">
                      06
                    </span>
                    <div className="min-w-0">
                      <h2 className="font-['Manrope'] text-xl font-bold tracking-tight text-slate-950">
                        Contact
                      </h2>
                      <p className="mt-3 text-[15px] leading-7 text-slate-600">
                        For privacy questions, contact us at <ContactEmail />.
                        You can also visit our{" "}
                        <Link
                          className="font-semibold text-[#1558e8] underline decoration-[#1558e8]/30 underline-offset-4 transition hover:text-[#ff624b]"
                          href="/contact"
                        >
                          contact page
                        </Link>
                        .
                      </p>
                      <p className="mt-2 text-[15px] leading-7 text-slate-600">
                        TejoVik Technology Solutions, Navi Mumbai, Maharashtra,
                        India.
                      </p>
                    </div>
                  </div>
                </section>
              </div>
            </div>

            <div className="mt-6 flex flex-col gap-3 rounded-2xl border border-blue-100 bg-gradient-to-r from-blue-50 via-white to-orange-50 p-5 sm:flex-row sm:items-center sm:justify-between sm:p-6">
              <div className="flex items-start gap-3">
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-white text-[#1558e8] shadow-sm ring-1 ring-slate-200/70">
                  <Mail size={18} />
                </span>
                <div>
                  <p className="font-bold text-slate-900">Need clarification?</p>
                  <p className="mt-1 text-sm leading-6 text-slate-600">
                    We&apos;re happy to answer privacy-related questions.
                  </p>
                </div>
              </div>
              <a
                href="mailto:tech-info@tejovik.com"
                className="inline-flex min-h-11 items-center justify-center gap-2 rounded-lg bg-[#1558e8] px-5 py-2.5 text-sm font-bold text-white transition hover:bg-[#1046bd]"
              >
                Contact TejoVik <ArrowUpRight size={16} />
              </a>
            </div>
          </article>
        </div>
      </section>
    </main>
  );
}
