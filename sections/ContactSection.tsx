"use client";

import { useState } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import {
  ArrowUpRight,
  CheckCircle2,
  Globe2,
  Mail,
  Phone,
  Github,
  Linkedin,
  MessageSquareText,
  Send,
  Sparkles,
} from "lucide-react";

const projectTypes = [
  "Web application",
  "Mobile application",
  "AI & automation",
  "E-commerce",
  "Cloud & DevOps",
  "UI/UX design",
  "Other",
];

const inputClass =
  "mt-2.5 w-full rounded-xl border border-[#dfe6f1] bg-[#f8faff] px-4 py-3.5 text-sm text-[#14213a] outline-none transition placeholder:text-[#9aa7bb] hover:border-[#bdcbed] focus:border-[#3975ed] focus:bg-white focus:ring-4 focus:ring-blue-500/10";

export default function ContactSection() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [company, setCompany] = useState("");
  const [projectType, setProjectType] = useState("");
  const [budget, setBudget] = useState("");
  const [message, setMessage] = useState("");
  const [notice, setNotice] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [website, setWebsite] = useState("");

  async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setIsSubmitting(true);
    setNotice("");

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name, email, company, projectType, budget, message, website }),
      });
      const result = await response.json();
      if (!response.ok || !result.ok) {
        throw new Error(result.error || "We could not send your enquiry. Please try again.");
      }
      setNotice(result.message || "Your enquiry has been sent. Thank you for contacting TejoVik.");
      setName("");
      setEmail("");
      setCompany("");
      setProjectType("");
      setBudget("");
      setMessage("");
      setWebsite("");
    } catch (error) {
      setNotice(error instanceof Error ? error.message : "Something went wrong. Please email tech-info@tejovik.com directly.");
    } finally {
      setIsSubmitting(false);
    }
  }

  return (
    <>
      <section className="relative isolate overflow-hidden bg-[#071326] pb-20 pt-28 text-white md:pb-28 md:pt-36">
        <div className="pointer-events-none absolute -right-24 -top-24 h-96 w-96 rounded-full bg-blue-600/20 blur-[110px]" />
        <div className="pointer-events-none absolute -bottom-40 left-1/4 h-96 w-96 rounded-full bg-violet-600/15 blur-[120px]" />
        <div className="container relative grid items-center gap-12 lg:grid-cols-[1.05fr_.95fr]">
          <motion.div initial={{ opacity: 0, y: 18 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}>
            <div className="eyebrow text-blue-300"><span className="eyebrow-dot" /> LET&apos;S BUILD SOMETHING MEANINGFUL</div>
            <h1 className="mt-6 max-w-3xl text-4xl font-bold leading-[1.08] tracking-tight sm:text-5xl lg:text-6xl">
              Your next big idea <span className="bg-gradient-to-r from-blue-300 via-violet-300 to-orange-200 bg-clip-text text-transparent">starts here.</span>
            </h1>
            <p className="mt-6 max-w-xl text-base leading-8 text-slate-300 md:text-lg">
              Tell us what you&apos;re planning. We&apos;ll help you shape the right digital solution, define a practical path forward and turn your idea into a product.
            </p>
            <div className="mt-9 flex flex-wrap gap-3 text-sm text-slate-300">
              <span className="rounded-full border border-white/15 bg-white/5 px-4 py-2">Product-minded engineering</span>
              <span className="rounded-full border border-white/15 bg-white/5 px-4 py-2">Clear communication</span>
              <span className="rounded-full border border-white/15 bg-white/5 px-4 py-2">Thoughtful delivery</span>
            </div>
          </motion.div>

          <motion.div initial={{ opacity: 0, scale: 0.96 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 0.7, delay: 0.1 }} className="relative mx-auto w-full max-w-lg">
            <div className="absolute inset-8 rounded-full bg-blue-500/20 blur-3xl" />
            <div className="relative overflow-hidden rounded-[2rem] border border-white/10 bg-gradient-to-br from-white/[.12] to-white/[.03] p-7 shadow-2xl shadow-blue-950/40 md:p-9">
              <div className="flex items-center justify-between"><span className="rounded-full border border-blue-300/25 bg-blue-300/10 px-3 py-1 text-xs font-semibold tracking-wide text-blue-200">PROJECT DISCOVERY</span><Sparkles className="text-orange-200" size={20} /></div>
              <div className="mt-10 space-y-5"><div className="h-3 w-2/5 rounded-full bg-white/20" /><div className="h-3 w-4/5 rounded-full bg-white/10" /><div className="h-3 w-3/5 rounded-full bg-white/10" /></div>
              <div className="mt-10 grid grid-cols-2 gap-3">
                <div className="rounded-2xl border border-white/10 bg-[#0b1d35]/80 p-4"><MessageSquareText className="text-blue-300" /><p className="mt-5 text-sm font-semibold">Share your idea</p><p className="mt-1 text-xs text-slate-400">Goals and challenges</p></div>
                <div className="rounded-2xl border border-white/10 bg-[#0b1d35]/80 p-4"><Sparkles className="text-orange-200" /><p className="mt-5 text-sm font-semibold">Explore possibilities</p><p className="mt-1 text-xs text-slate-400">A practical next step</p></div>
              </div>
              <div className="mt-6 flex items-center gap-3 rounded-xl bg-blue-500/15 px-4 py-3 text-sm text-blue-100"><CheckCircle2 size={18} /> A thoughtful conversation starts it all.</div>
            </div>
          </motion.div>
        </div>
      </section>

      <section className="relative overflow-hidden bg-[#f4f7fc] py-20 md:py-28">
        <div className="pointer-events-none absolute -left-40 top-20 h-96 w-96 rounded-full bg-blue-200/30 blur-[100px]" />
        <div className="pointer-events-none absolute -right-40 bottom-0 h-96 w-96 rounded-full bg-violet-200/25 blur-[110px]" />
        <div className="container relative">
          <div className="mx-auto mb-12 max-w-2xl text-center md:mb-16">
            <div className="eyebrow justify-center text-[#315bdc]"><span className="eyebrow-dot" /> GET IN TOUCH</div>
            <h2 className="mt-5 text-3xl font-extrabold leading-tight tracking-tight text-[#101d36] sm:text-4xl md:text-5xl">
              Let&apos;s make something <span className="bg-gradient-to-r from-[#2767e8] to-[#7655d9] bg-clip-text text-transparent">great together.</span>
            </h2>
            <p className="mx-auto mt-5 max-w-xl text-sm leading-7 text-[#64718a] md:text-base">
              Have a project in mind, a challenge to solve, or simply want to explore an idea? We&apos;d love to hear from you.
            </p>
          </div>

          <div className="grid items-stretch gap-7 lg:grid-cols-[.82fr_1.18fr] lg:gap-8">
            <motion.aside initial={{ opacity: 0, x: -18 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} className="relative flex flex-col overflow-hidden rounded-[1.75rem] bg-[#0b1c37] p-7 text-white shadow-[0_25px_70px_-35px_rgba(7,19,38,.55)] md:p-9">
              <div className="pointer-events-none absolute -right-24 -top-24 h-72 w-72 rounded-full border border-white/[.08] shadow-[0_0_0_28px_rgba(255,255,255,.025),0_0_0_58px_rgba(255,255,255,.018)]" />
              <div className="relative">
                <span className="inline-flex items-center gap-2 rounded-full border border-blue-300/20 bg-blue-300/10 px-3 py-1.5 text-[10px] font-bold tracking-[.16em] text-blue-200"><span className="h-1.5 w-1.5 rounded-full bg-blue-300" /> CONTACT DETAILS</span>
                <h3 className="mt-7 max-w-sm text-2xl font-bold leading-tight tracking-tight md:text-3xl">A good conversation can lead to great things.</h3>
                <p className="mt-4 max-w-sm text-sm leading-7 text-slate-300">Tell us where you want to go. We&apos;ll bring thoughtful questions, practical ideas and an engineering mindset.</p>
              </div>

              <div className="relative mt-9 space-y-3">
                <a href="mailto:tech-info@tejovik.com" className="group flex items-center gap-4 rounded-2xl border border-white/10 bg-white/[.055] p-4 transition duration-300 hover:border-blue-300/40 hover:bg-white/[.09]">
                  <span className="grid h-11 w-11 shrink-0 place-items-center rounded-xl bg-blue-400/15 text-blue-200"><Mail size={19} /></span>
                  <span className="min-w-0"><span className="block text-[10px] font-bold uppercase tracking-[.15em] text-slate-400">Email us</span><span className="mt-1 block break-all text-sm font-semibold text-white">tech-info@tejovik.com</span></span>
                  <ArrowUpRight className="ml-auto shrink-0 text-slate-400 transition group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-blue-200" size={18} />
                </a>
                <a href="tel:+919935232465" className="group flex items-center gap-4 rounded-2xl border border-white/10 bg-white/[.055] p-4 transition duration-300 hover:border-blue-300/40 hover:bg-white/[.09]">
                  <span className="grid h-11 w-11 shrink-0 place-items-center rounded-xl bg-violet-400/15 text-violet-200"><Phone size={19} /></span>
                  <span><span className="block text-[10px] font-bold uppercase tracking-[.15em] text-slate-400">Call us</span><span className="mt-1 block text-sm font-semibold text-white">+91-9935232465</span></span>
                  <ArrowUpRight className="ml-auto shrink-0 text-slate-400 transition group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-blue-200" size={18} />
                </a>
                <a href="mailto:shas.legacy@gmail.com" className="group flex items-center gap-4 rounded-2xl border border-white/10 bg-white/[.055] p-4 transition duration-300 hover:border-blue-300/40 hover:bg-white/[.09]">
                  <span className="grid h-11 w-11 shrink-0 place-items-center rounded-xl bg-orange-300/15 text-orange-200"><Mail size={19} /></span>
                  <span className="min-w-0"><span className="block text-[10px] font-bold uppercase tracking-[.15em] text-slate-400">Secondary email</span><span className="mt-1 block break-all text-sm font-semibold text-white">shas.legacy@gmail.com</span></span>
                  <ArrowUpRight className="ml-auto shrink-0 text-slate-400" size={18} />
                </a>
                <div className="flex items-center gap-4 rounded-2xl border border-white/10 bg-white/[.055] p-4">
                  <span className="grid h-11 w-11 shrink-0 place-items-center rounded-xl bg-violet-400/15 text-violet-200"><Globe2 size={19} /></span>
                  <span><span className="block text-[10px] font-bold uppercase tracking-[.15em] text-slate-400">Our location</span><span className="mt-1 block text-sm font-semibold leading-6 text-white">CBD Belapur, Navi Mumbai, Maharashtra, India</span></span>
                </div>
                <div className="grid grid-cols-2 gap-3">
                  <a href="https://github.com/shaslegacy-tech" target="_blank" rel="noopener noreferrer" className="flex items-center justify-center gap-2 rounded-xl border border-white/10 bg-white/[.055] px-3 py-3 text-xs font-semibold text-slate-200 transition hover:border-white/25 hover:bg-white/[.1]"><Github size={16} /> GitHub <ArrowUpRight size={13} /></a>
                  <a href="https://www.linkedin.com/in/shashi-kant-ojha-mern" target="_blank" rel="noopener noreferrer" className="flex items-center justify-center gap-2 rounded-xl border border-white/10 bg-white/[.055] px-3 py-3 text-xs font-semibold text-slate-200 transition hover:border-white/25 hover:bg-white/[.1]"><Linkedin size={16} /> LinkedIn <ArrowUpRight size={13} /></a>
                </div>
              </div>

              <div className="relative mt-auto pt-9">
                <div className="h-px bg-white/10" />
                <p className="mt-5 text-xs leading-6 text-slate-400">Prefer a direct email? Reach us at <a href="mailto:tech-info@tejovik.com" className="font-semibold text-blue-200 transition hover:text-white">tech-info@tejovik.com</a>.</p>
              </div>
            </motion.aside>

            <motion.form onSubmit={handleSubmit} initial={{ opacity: 0, x: 18 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} className="rounded-[1.75rem] border border-[#e5eaf3] bg-white p-6 shadow-[0_25px_75px_-45px_rgba(18,42,82,.28)] md:p-9 lg:p-10">
              <div className="mb-8 flex flex-wrap items-start justify-between gap-4 border-b border-[#edf0f6] pb-6">
                <div><p className="text-[10px] font-extrabold uppercase tracking-[.18em] text-[#3269df]">START A CONVERSATION</p><h3 className="mt-2 text-2xl font-bold tracking-tight text-[#101d36] md:text-[27px]">Tell us about your project.</h3><p className="mt-2 text-sm text-[#78859a]">A few details will help us get started.</p></div>
                <span className="grid h-11 w-11 place-items-center rounded-xl bg-[#edf3ff] text-[#3269df]"><Send size={19} /></span>
              </div>

              <div aria-hidden="true" className="absolute -left-[10000px] top-auto h-px w-px overflow-hidden">
                <label>Leave this field empty<input tabIndex={-1} autoComplete="off" value={website} onChange={(e) => setWebsite(e.target.value)} /></label>
              </div>
              <div className="grid gap-x-5 gap-y-5 sm:grid-cols-2">
                <label className="block text-xs font-bold text-[#34425b]">Your name <span className="text-[#e56a55]">*</span><input required minLength={2} maxLength={100} autoComplete="name" value={name} onChange={(e) => setName(e.target.value)} placeholder="Your full name" className={inputClass} /></label>
                <label className="block text-xs font-bold text-[#34425b]">Work email <span className="text-[#e56a55]">*</span><input required type="email" maxLength={254} autoComplete="email" value={email} onChange={(e) => setEmail(e.target.value)} placeholder="you@company.com" className={inputClass} /></label>
                <label className="block text-xs font-bold text-[#34425b]">Company / organisation<input maxLength={120} autoComplete="organization" value={company} onChange={(e) => setCompany(e.target.value)} placeholder="Company name (optional)" className={inputClass} /></label>
                <label className="block text-xs font-bold text-[#34425b]">What do you need?<select value={projectType} onChange={(e) => setProjectType(e.target.value)} className={inputClass}><option value="">Select a service</option>{projectTypes.map((item) => <option key={item} value={item}>{item}</option>)}</select></label>
                <label className="block text-xs font-bold text-[#34425b] sm:col-span-2">Estimated budget <select value={budget} onChange={(e) => setBudget(e.target.value)} className={inputClass}><option value="">Select a range (optional)</option><option>Under ₹1 lakh</option><option>₹1–3 lakh</option><option>₹3–5 lakh</option><option>₹5–10 lakh</option><option>₹10 lakh+</option><option>To be discussed</option></select></label>
              </div>
              <label className="mt-5 block text-xs font-bold text-[#34425b]">Project details <span className="text-[#e56a55]">*</span><textarea required minLength={10} maxLength={5000} rows={5} value={message} onChange={(e) => setMessage(e.target.value)} placeholder="What are you looking to build? Tell us about your goals, requirements or challenges..." className={`${inputClass} min-h-[140px] resize-y leading-6`} /></label>
              <div className="mt-7 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
                <p className="max-w-xs text-[11px] leading-5 text-[#8994a7]">Fields marked * are required. We&apos;ll reply to the email address you provide. Read our <Link href="/privacy" className="font-semibold text-[#3269df] underline underline-offset-2">Privacy Notice</Link>.</p>
                <button type="submit" disabled={isSubmitting} className="inline-flex shrink-0 items-center justify-center gap-3 rounded-xl bg-gradient-to-r from-[#2869e8] to-[#574fd0] px-6 py-3.5 text-sm font-bold text-white shadow-lg shadow-blue-600/20 transition duration-300 hover:-translate-y-0.5 hover:shadow-xl hover:shadow-blue-600/25 focus:outline-none focus:ring-4 focus:ring-blue-500/20 disabled:cursor-not-allowed disabled:opacity-60">{isSubmitting ? "Sending…" : "Send enquiry"} <Send size={16} /></button>
              </div>
              {notice && <p role="status" className="mt-5 rounded-xl border border-blue-100 bg-blue-50 p-3 text-sm leading-6 text-blue-900">{notice}</p>}
              <p className="mt-4 text-center text-[10px] leading-5 text-[#9aa4b5]">When you submit, your enquiry is delivered to TejoVik through Resend, our email provider.</p>
            </motion.form>
          </div>
        </div>
      </section>
    </>
  );
}
