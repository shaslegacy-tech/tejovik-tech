import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { ArrowRight, Compass, Home } from "lucide-react";

export const metadata: Metadata = {
  title: "Page Not Found",
  description:
    "The page you're looking for may have moved or no longer exists. Explore TejoVik Technology's digital solutions.",
  robots: { index: false, follow: true },
};

export default function NotFound() {
  return (
    <main className="relative isolate flex min-h-[560px] items-center overflow-hidden bg-[#07152f] px-5 py-12 text-white sm:px-8 lg:min-h-[min(690px,72svh)] lg:py-10">
      {/* Subtle TejoVik blue and red ambient background */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10 overflow-hidden"
      >
        <div className="absolute -left-40 top-[-12rem] h-[27rem] w-[27rem] rounded-full bg-[#1459e8]/20 blur-[100px]" />
        <div className="absolute -right-40 bottom-[-13rem] h-[30rem] w-[30rem] rounded-full bg-[#ff493f]/12 blur-[110px]" />
        <div className="absolute inset-0 opacity-[0.09] [background-image:linear-gradient(rgba(255,255,255,.12)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,.12)_1px,transparent_1px)] [background-size:54px_54px] [mask-image:linear-gradient(to_bottom,black,transparent_88%)]" />
      </div>

      <div className="mx-auto grid w-full max-w-6xl items-center gap-8 lg:grid-cols-[1.08fr_.92fr] lg:gap-10">
        <section className="relative z-10">
          <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-[#3c8bff]/35 bg-[#1459e8]/15 px-3.5 py-1.5 text-[11px] font-bold tracking-[0.16em] text-[#b9d8ff] sm:text-xs">
            <Compass size={14} />
            ERROR 404 <span className="text-white/35">·</span> PAGE NOT FOUND
          </div>

          <h1
            id="not-found-title"
            className="font-['Manrope'] text-[clamp(3.6rem,7.2vw,6.2rem)] font-extrabold leading-[0.94] tracking-[-0.06em]"
          >
            Lost in
            <span className="block bg-gradient-to-r from-[#56a8ff] via-[#8a8cff] to-[#ff7654] bg-clip-text pb-1 text-transparent">
              the digital
            </span>
            space<span className="text-[#ff5548]">.</span>
          </h1>

          <p className="mt-5 max-w-[570px] text-sm leading-6 text-blue-100/75 sm:text-base sm:leading-7">
            Looks like this page took a different route. The link may be broken,
            or the page may have moved. Let&apos;s get you back to something useful.
          </p>

          <div className="mt-7 flex flex-col gap-3 sm:flex-row">
            <Link
              href="/"
              className="inline-flex min-h-12 items-center justify-center gap-2 rounded-lg bg-gradient-to-r from-[#1459e8] via-[#3158f2] to-[#ff783d] px-5 py-3 text-sm font-extrabold text-white shadow-[0_12px_30px_rgba(20,89,232,.24)] transition duration-200 hover:-translate-y-0.5 hover:brightness-110"
            >
              <Home size={17} />
              Back to Homepage
              <ArrowRight size={17} />
            </Link>

            <Link
              href="/contact"
              className="inline-flex min-h-12 items-center justify-center gap-2 rounded-lg border border-white/25 bg-white/[0.04] px-5 py-3 text-sm font-bold text-white transition duration-200 hover:border-white/50 hover:bg-white/10"
            >
              Contact our team
              <ArrowRight size={16} />
            </Link>
          </div>

          <div className="mt-7 flex flex-wrap items-center gap-x-5 gap-y-2 border-t border-white/10 pt-5 text-xs text-blue-100/55 sm:text-sm">
            <span className="font-semibold text-blue-100/80">You can explore</span>
            <Link className="transition hover:text-white" href="/services">Services</Link>
            <Link className="transition hover:text-white" href="/solutions">Solutions</Link>
            <Link className="transition hover:text-white" href="/work">Our Work</Link>
            <Link className="transition hover:text-white" href="/blog">Insights</Link>
          </div>
        </section>

        {/* Brand illustration — the supplied TejoVik logo is used once here. */}
        <div
          aria-hidden="true"
          className="relative mx-auto flex aspect-square w-full max-w-[390px] items-center justify-center lg:max-w-[440px]"
        >
          <div className="absolute inset-[8%] rounded-full border border-blue-300/15" />
          <div className="absolute inset-[18%] rounded-full border border-dashed border-blue-300/20" />
          <div className="absolute inset-[28%] rounded-full bg-blue-500/10 blur-2xl" />

          <span className="select-none font-['Manrope'] text-[clamp(9rem,22vw,15rem)] font-black leading-none tracking-[-0.11em] text-white/[0.055]">
            404
          </span>

          <div className="absolute flex h-36 w-36 items-center justify-center rounded-[2rem] border border-white/15 bg-gradient-to-br from-white/[0.13] to-white/[0.025] shadow-[0_25px_80px_rgba(0,0,0,.34)] backdrop-blur-xl sm:h-44 sm:w-44">
            <div className="absolute inset-3 rounded-[1.5rem] border border-blue-300/15" />
            <Image
              src="/brand/tejovik-mark.png"
              alt=""
              width={132}
              height={132}
              className="relative h-28 w-28 object-contain drop-shadow-[0_12px_28px_rgba(20,89,232,.3)] sm:h-32 sm:w-32"
            />
          </div>

          <div className="absolute right-[9%] top-[16%] h-3.5 w-3.5 rounded-sm bg-[#ff493f] shadow-[0_0_28px_rgba(255,73,63,.75)]" />
          <div className="absolute bottom-[16%] left-[10%] h-3 w-3 rounded-sm bg-[#2d8dff] shadow-[0_0_24px_rgba(45,141,255,.8)]" />

          <div className="absolute bottom-[12%] right-[2%] rounded-xl border border-white/10 bg-[#0c2044]/90 px-3.5 py-2.5 shadow-xl backdrop-blur">
            <div className="flex items-center gap-2 text-xs font-bold text-white">
              <span className="h-2 w-2 rounded-full bg-[#ff5548]" />
              Route unavailable
            </div>
            <p className="mt-1 text-[10px] text-blue-100/55">
              Let&apos;s find your way back.
            </p>
          </div>
        </div>
      </div>
    </main>
  );
}
