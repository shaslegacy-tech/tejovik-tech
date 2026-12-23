import Image from "next/image";
import Link from "next/link";
import {
  ArrowRight, ArrowUpRight, BrainCircuit, Check, Code2, Cloud,
  Compass, Layers3, LockKeyhole, MessageCircle, MonitorSmartphone,
  Rocket, ShieldCheck, Sparkles, Target, Workflow
} from "lucide-react";
import JsonLd from "@/components/JsonLd";
import {
  createPageMetadata,
  breadcrumbSchema,
  siteUrl,
  websiteId,
  organizationId,
} from "@/lib/seo";

export const metadata = createPageMetadata(
  "About",
  "Learn about TejoVik’s approach to thoughtful software development, digital product engineering and practical technology solutions.",
  "/about",
);


const capabilities = [
  { icon: Code2, title: "Custom software", text: "Purpose-built applications shaped around real business workflows." },
  { icon: MonitorSmartphone, title: "Web & mobile", text: "Responsive digital experiences across web and mobile platforms." },
  { icon: BrainCircuit, title: "AI & automation", text: "Intelligent features and practical automation for everyday work." },
  { icon: Cloud, title: "Cloud & DevOps", text: "Deployment, infrastructure and delivery practices designed to scale." },
];

const values = [
  { icon: Target, title: "Purpose before technology", text: "We start by understanding the problem, the people using the solution and the outcome the business needs." },
  { icon: ShieldCheck, title: "Quality built in", text: "Security, maintainability and thoughtful engineering belong in the solution from the beginning." },
  { icon: MessageCircle, title: "Clear collaboration", text: "Open communication and shared decisions help keep the work aligned from discovery to delivery." },
  { icon: Layers3, title: "Built to evolve", text: "We favour flexible foundations that can adapt as products, teams and business needs change." },
];

const approach = [
  { no: "01", title: "Understand", text: "Explore your goals, users, constraints and current processes." },
  { no: "02", title: "Shape", text: "Define the right experience, architecture and delivery plan." },
  { no: "03", title: "Build", text: "Develop in focused stages, with feedback and quality checks." },
  { no: "04", title: "Improve", text: "Support, learn and evolve the solution as needs grow." },
];

export default function AboutPage() {
  return (
    <main className="about-page">
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "AboutPage",
          "@id": `${siteUrl}/about#webpage`,
          url: `${siteUrl}/about`,
          name: "About TejoVik",
          description:
            "Learn about TejoVik’s approach to thoughtful software development, digital product engineering and practical technology solutions.",
          isPartOf: { "@id": websiteId },
          about: { "@id": organizationId },
          breadcrumb: breadcrumbSchema([
            { name: "Home", path: "/" },
            { name: "About", path: "/about" },
          ]),
        }}
      />
      <section className="about-hero">
        <div className="about-hero-glow about-glow-one" />
        <div className="about-hero-glow about-glow-two" />
        <div className="container about-hero-grid">
          <div className="about-hero-copy">
            <span className="about-eyebrow"><span /> WHO WE ARE</span>
            <h1>Technology with<br /><em>purpose.</em> Built for<br />what&apos;s next.</h1>
            <p>TejoVik brings software engineering, product thinking and modern technology together to help businesses turn complex ideas into useful digital solutions.</p>
            <div className="about-hero-actions">
              <Link href="/contact" className="gradient-button">Let&apos;s work together <ArrowRight size={17} /></Link>
              <Link href="/#work" className="about-outline-button">Explore our work <ArrowUpRight size={17} /></Link>
            </div>
            <div className="about-hero-note"><span><Check size={14} /></span> Thoughtful engineering · Collaborative delivery · Long-term thinking</div>
          </div>
          <div className="about-hero-visual">
            <div className="about-visual-frame">
              <Image src="/hero/tejovik-dashboard.png" alt="Illustration of a digital product dashboard on laptop and mobile" fill priority sizes="(max-width: 850px) 100vw, 58vw" />
            </div>
            <div className="about-float-card about-float-top"><Sparkles size={17} /><span>Ideas into<br /><b>digital products</b></span></div>
            <div className="about-float-card about-float-bottom"><Workflow size={18} /><span>Designed to<br /><b>grow with you</b></span></div>
          </div>
        </div>
        <div className="about-hero-bottom"><span>SOFTWARE</span><i /><span>WEB & MOBILE</span><i /><span>AI</span><i /><span>CLOUD</span></div>
      </section>

      <section className="about-intro section-pad">
        <div className="container about-intro-grid">
          <div><span className="about-section-label">ABOUT TEJOVIK</span><h2>We make technology<br />work <em>for people.</em></h2></div>
          <div className="about-intro-copy"><p className="about-intro-lead">Good technology should make work simpler, products stronger and opportunities easier to reach.</p><p>That belief shapes how we approach every engagement. From a business website to a connected application or an AI-enabled workflow, we focus on understanding the need first and choosing technology that serves it.</p><p>We bring design, engineering and practical problem-solving into one collaborative process — with an emphasis on clarity, usability and dependable foundations.</p></div>
        </div>
      </section>

      <section className="about-capabilities section-pad">
        <div className="container">
          <div className="about-section-heading"><div><span className="about-section-label">WHAT WE BRING</span><h2>One partner. <em>Connected expertise.</em></h2></div><p>From the first conversation to ongoing evolution, we connect the disciplines needed to move digital work forward.</p></div>
          <div className="about-capability-grid">{capabilities.map(({ icon: Icon, title, text }, index) => <article className={`about-capability-card about-cap-${index + 1}`} key={title}><div className="about-card-icon"><Icon size={24} /></div><h3>{title}</h3><p>{text}</p><span className="about-card-index">0{index + 1}</span></article>)}</div>
        </div>
      </section>

      <section className="about-purpose section-pad">
        <div className="container about-purpose-grid">
          <div className="about-purpose-visual"><div className="about-purpose-orbit orbit-a" /><div className="about-purpose-orbit orbit-b" /><div className="about-purpose-core"><Image src="/brand/tejovik-mark.png" alt="TejoVik brand mark" width={90} height={90} /><span>TECHNOLOGY<br />SOLUTIONS</span></div><div className="about-purpose-chip chip-one"><Compass size={17} /> Direction</div><div className="about-purpose-chip chip-two"><LockKeyhole size={17} /> Trust</div><div className="about-purpose-chip chip-three"><Rocket size={17} /> Progress</div></div>
          <div className="about-purpose-copy"><span className="about-section-label">OUR PURPOSE</span><h2>Make the complex<br /><em>feel possible.</em></h2><p>We believe the best digital solutions are not built around trends. They are built around people, meaningful problems and a clear understanding of what success should look like.</p><div className="about-purpose-points"><div><b>Our mission</b><span>Deliver thoughtful, dependable digital solutions that help businesses move forward.</span></div><div><b>Our vision</b><span>Make capable, well-designed technology more useful and accessible to the organisations that need it.</span></div></div></div>
        </div>
      </section>

      <section className="about-values section-pad">
        <div className="container"><div className="about-section-heading"><div><span className="about-section-label">HOW WE THINK</span><h2>Principles behind <em>the work.</em></h2></div><p>These principles guide our decisions, our collaboration and the way we build.</p></div><div className="about-values-grid">{values.map(({ icon: Icon, title, text }, index) => <article className="about-value-card" key={title}><div className="about-value-top"><Icon size={23} /><span>0{index + 1}</span></div><h3>{title}</h3><p>{text}</p></article>)}</div></div>
      </section>

      <section className="about-approach section-pad">
        <div className="container"><div className="about-approach-head"><span className="about-section-label">A PRACTICAL WAY OF WORKING</span><h2>From first thought<br />to <em>lasting value.</em></h2><p>Every project is different, but a clear and collaborative approach helps turn ambition into progress.</p></div><div className="about-approach-steps">{approach.map((item, index) => <article key={item.no} className="about-approach-step"><span className="about-step-no">{item.no}</span><div className="about-step-line" /><h3>{item.title}</h3><p>{item.text}</p>{index < approach.length - 1 && <ArrowRight className="about-step-arrow" size={20} />}</article>)}</div></div>
      </section>

      <section className="about-cta-wrap"><div className="container"><div className="about-cta"><div className="about-cta-glow" /><div><span className="about-section-label">HAVE AN IDEA?</span><h2>Let&apos;s build something<br /><em>meaningful together.</em></h2><p>Tell us what you&apos;re working towards. We&apos;ll help you explore the right way to bring it to life.</p></div><Link href="/contact" className="about-cta-button">Start a conversation <ArrowUpRight size={18} /></Link></div></div></section>
    </main>
  );
}
