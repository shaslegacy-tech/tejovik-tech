import Image from "next/image";
import Link from "next/link";
import {
  ArrowRight, ArrowUpRight, Activity, BookOpenCheck, Building2, Check,
  CloudCog, Code2, Cpu, GraduationCap, HeartPulse, Layers3, Network,
  PackageCheck, ShoppingCart, Sparkles, Workflow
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
  "Industry and Business Technology Solutions",
  "Explore digital commerce, education, healthcare, community management, enterprise operations and AI-powered business solutions.",
  "/solutions",
);


const solutions = [
  { no: "01", icon: ShoppingCart, title: "Digital commerce", lead: "Commerce experiences that make buying and managing orders simpler.", detail: "Bring product discovery, customer journeys, catalogues, checkout and operational workflows into a connected digital experience.", outcomes: ["B2B & B2C commerce", "Product and order workflows", "Inventory integrations", "Customer portals"], tone: "blue" },
  { no: "02", icon: GraduationCap, title: "Education & learning", lead: "Connected platforms for schools, educators, students and families.", detail: "Support the day-to-day learning journey with clear interfaces and connected tools for administration, communication and progress.", outcomes: ["School management systems", "Learning portals", "Parent communication", "Student administration"], tone: "violet" },
  { no: "03", icon: HeartPulse, title: "Healthcare & life sciences", lead: "Purposeful digital workflows for healthcare and life-science teams.", detail: "Create secure, structured applications that help teams organise information, coordinate operations and make essential workflows easier to manage.", outcomes: ["Operations management", "Business information portals", "Workflow digitisation", "System integrations"], tone: "rose" },
  { no: "04", icon: Building2, title: "Property & community management", lead: "Bring people, properties, services and administration together.", detail: "Make recurring community and property processes easier to coordinate with member portals, records, billing and service-request workflows.", outcomes: ["Society & property ERP", "Member management", "Billing and receipts", "Service requests"], tone: "green" },
  { no: "05", icon: Activity, title: "Enterprise operations", lead: "Give teams better visibility across the work that keeps business moving.", detail: "Connect operational data and business processes through purpose-built dashboards, internal applications and integrations.", outcomes: ["Business dashboards", "Process automation", "Role-based portals", "Data and API integration"], tone: "orange" },
  { no: "06", icon: Cpu, title: "AI-powered business solutions", lead: "Apply AI where it can make information and work more useful.", detail: "Explore practical AI capabilities such as knowledge retrieval, assistants and workflow support, with human oversight and clear system boundaries.", outcomes: ["Enterprise AI assistants", "Knowledge search", "Document workflows", "Intelligent automation"], tone: "cyan" },
];

const lifecycle = [
  { icon: Network, title: "Understand the ecosystem", text: "Map users, systems, information and the business process behind the requirement." },
  { icon: Layers3, title: "Design the right solution", text: "Shape the experience and architecture around real needs—not a one-size-fits-all template." },
  { icon: Code2, title: "Build and connect", text: "Develop the product and integrate the services and data it needs to work." },
  { icon: PackageCheck, title: "Launch and improve", text: "Validate, release and evolve the solution as the business learns and grows." },
];

const differentiators = [
  { icon: Workflow, title: "Workflow-led", text: "We start with how people work today and where the experience can be improved." },
  { icon: CloudCog, title: "Integration-aware", text: "We consider the systems, data and services your solution needs to work alongside." },
  { icon: Sparkles, title: "Designed for people", text: "Clear journeys and thoughtful interfaces help make capable technology approachable." },
  { icon: BookOpenCheck, title: "Built to evolve", text: "Maintainable foundations leave room for new needs, features and integrations." },
];

export default function SolutionsPage() {
  return (
    <main className="solutions-page">
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "WebPage",
          "@id": `${siteUrl}/solutions#webpage`,
          url: `${siteUrl}/solutions`,
          name: "Industry and Business Technology Solutions",
          description:
            "Explore digital commerce, education, healthcare, community management, enterprise operations and AI-powered business solutions.",
          isPartOf: { "@id": websiteId },
          about: { "@id": organizationId },
          breadcrumb: breadcrumbSchema([
            { name: "Home", path: "/" },
            { name: "Solutions", path: "/solutions" },
          ]),
        }}
      />
      <section className="solutions-hero">
        <div className="solutions-hero-glow solutions-glow-left" />
        <div className="solutions-hero-glow solutions-glow-right" />
        <div className="solutions-container solutions-hero-grid">
          <div className="solutions-hero-copy">
            <span className="solutions-eyebrow solutions-eyebrow-dark"><span /> Solutions shaped around your business</span>
            <h1>Technology built<br />for <em>real business</em><br />challenges.</h1>
            <p>Every industry has its own workflows, people and priorities. TejoVik brings product thinking and engineering together to create digital solutions that fit the way your organisation works.</p>
            <div className="solutions-hero-actions">
              <Link href="/contact" className="solutions-button solutions-button-primary">Explore a solution <ArrowRight size={17} /></Link>
              <Link href="/#work" className="solutions-button solutions-button-outline">See selected work <ArrowUpRight size={17} /></Link>
            </div>
            <div className="solutions-hero-points"><span><Check size={15} /> Business-first approach</span><span><Check size={15} /> Connected technology</span><span><Check size={15} /> Flexible foundations</span></div>
          </div>
          <div className="solutions-hero-art">
            <div className="solutions-art-ring ring-one" /><div className="solutions-art-ring ring-two" />
            <div className="solutions-art-image"><Image src="/hero/tejovik-dashboard.png" alt="Digital business dashboard displayed on laptop and mobile devices" fill priority sizes="(max-width: 760px) 100vw, 55vw" /></div>
            <div className="solutions-floating-card solutions-float-one"><span><Network size={17} /></span><b>Connected systems</b><small>One joined-up experience</small></div>
            <div className="solutions-floating-card solutions-float-two"><span><Sparkles size={17} /></span><b>Purpose-built</b><small>Designed around your needs</small></div>
          </div>
        </div>
        <div className="solutions-hero-foot"><span>INDUSTRY CONTEXT</span><i /><span>PRODUCT THINKING</span><i /><span>ENGINEERING</span><i /><span>BUSINESS VALUE</span></div>
      </section>

      <section className="solutions-intro solutions-container">
        <div><span className="solutions-eyebrow"><span /> Beyond off-the-shelf</span><h2>Your business is different.<br />Your solution <em>should be too.</em></h2></div>
        <p>We combine software, web and mobile development, AI and cloud capabilities to solve connected business problems. Start with one focused need or bring multiple workflows into a single platform.</p>
      </section>

      <section className="solutions-grid-section" id="solution-areas">
        <div className="solutions-container">
          <div className="solutions-section-heading"><div><span className="solutions-eyebrow"><span /> Explore solution areas</span><h2>Digital solutions for <em>everyday complexity.</em></h2></div><p>Explore common areas where connected software can improve customer experiences and internal operations.</p></div>
          <div className="solutions-card-grid">
            {solutions.map(({ no, icon: Icon, title, lead, detail, outcomes, tone }) => (
              <article className={`solutions-card solution-${tone}`} key={no}>
                <div className="solutions-card-top"><span className="solutions-card-icon"><Icon size={24} strokeWidth={1.8} /></span><span>{no}</span></div>
                <h3>{title}</h3><p className="solutions-card-lead">{lead}</p><p className="solutions-card-detail">{detail}</p>
                <div className="solutions-outcomes">{outcomes.map(item => <span key={item}><Check size={12} />{item}</span>)}</div>
                <Link href="/contact" className="solutions-card-link">Discuss your requirement <ArrowUpRight size={17} /></Link>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="solutions-fit-section">
        <div className="solutions-container solutions-fit-grid">
          <div className="solutions-fit-copy"><span className="solutions-eyebrow"><span /> The right-fit approach</span><h2>Start with the problem.<br /><em>Build what makes sense.</em></h2><p>Not every challenge needs a large platform or a complex technology stack. We work with you to identify the right scope, prioritise what matters and create a practical path forward.</p><Link href="/services" className="solutions-text-link">Explore our services <ArrowRight size={16} /></Link></div>
          <div className="solutions-fit-panel"><div className="solutions-fit-panel-head"><span>FROM REQUIREMENT TO SOLUTION</span><span className="solutions-fit-status"><i /> Collaborative by design</span></div><div className="solutions-fit-flow"><div className="solutions-flow-node"><span><Activity size={20} /></span><b>Business need</b><small>Goals · Users · Workflows</small></div><div className="solutions-flow-connector"><i /></div><div className="solutions-flow-node solutions-flow-featured"><span><Layers3 size={20} /></span><b>Solution design</b><small>Experience · Architecture</small></div><div className="solutions-flow-connector"><i /></div><div className="solutions-flow-node"><span><PackageCheck size={20} /></span><b>Digital outcome</b><small>Build · Integrate · Improve</small></div></div><div className="solutions-fit-panel-foot"><span><Check size={14} /> Clear priorities</span><span><Check size={14} /> Fit-for-purpose technology</span><span><Check size={14} /> Room to evolve</span></div></div>
        </div>
      </section>

      <section className="solutions-lifecycle-section"><div className="solutions-container"><div className="solutions-section-heading"><div><span className="solutions-eyebrow"><span /> How we deliver</span><h2>From business challenge<br />to <em>working solution.</em></h2></div><p>A transparent delivery approach keeps the work grounded in your goals and makes progress visible at every stage.</p></div><div className="solutions-lifecycle-grid">{lifecycle.map(({ icon: Icon, title, text }, index) => <article className="solutions-lifecycle-step" key={title}><div className="solutions-lifecycle-top"><span className="solutions-lifecycle-icon"><Icon size={22} /></span><b>0{index + 1}</b></div><h3>{title}</h3><p>{text}</p>{index < lifecycle.length - 1 && <ArrowRight className="solutions-lifecycle-arrow" size={19} />}</article>)}</div></div></section>

      <section className="solutions-differentiators-section"><div className="solutions-container"><div className="solutions-section-heading"><div><span className="solutions-eyebrow"><span /> What guides our work</span><h2>Good solutions start<br />with <em>good decisions.</em></h2></div><p>Our approach connects business context, thoughtful design and dependable engineering—so the result works as a whole.</p></div><div className="solutions-differentiators-grid">{differentiators.map(({ icon: Icon, title, text }, index) => <article className="solutions-differentiator" key={title}><div><Icon size={22} /><span>0{index + 1}</span></div><h3>{title}</h3><p>{text}</p></article>)}</div></div></section>

      <section className="solutions-cta-wrap"><div className="solutions-container"><div className="solutions-cta"><div className="solutions-cta-glow" /><div><span className="solutions-eyebrow solutions-eyebrow-dark"><span /> Have a business challenge?</span><h2>Let’s find the right<br /><em>solution together.</em></h2><p>Share what you’re trying to improve, simplify or build. We’ll help you explore a practical next step.</p></div><Link href="/contact" className="solutions-button solutions-button-primary">Talk to our team <ArrowRight size={17} /></Link></div></div></section>
    </main>
  );
}
