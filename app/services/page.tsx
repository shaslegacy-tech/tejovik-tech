import Image from "next/image";
import Link from "next/link";
import {
  ArrowRight, ArrowUpRight, BrainCircuit, Check, Cloud, Code2,
  Database, Gauge, Layers3, LockKeyhole, MonitorSmartphone, Palette,
  Rocket, ServerCog, Workflow, Zap
} from "lucide-react";
import JsonLd from "@/components/JsonLd";
import { createPageMetadata, organizationId, siteUrl } from "@/lib/seo";

export const metadata = createPageMetadata(
  "Software Development Services",
  "Explore TejoVik services across custom software, web and mobile apps, AI automation, cloud, DevOps and product engineering.",
  "/services",
);


const services = [
  { no: "01", icon: Code2, title: "Custom Software Development", intro: "Software shaped around the way your business actually works.", detail: "Build secure, maintainable applications that connect your people, processes and data. From internal business tools to complex enterprise platforms, we focus on the right architecture for the job.", tags: ["Enterprise applications", "Business process automation", "API development", "Legacy modernisation"], tone: "blue" },
  { no: "02", icon: MonitorSmartphone, title: "Web & Mobile App Development", intro: "Fast, intuitive digital experiences across every screen.", detail: "Create responsive websites, web applications and mobile experiences that are easy to use, reliable under load and ready to evolve as your product grows.", tags: ["Web applications", "E-commerce platforms", "iOS & Android apps", "Progressive web apps"], tone: "violet" },
  { no: "03", icon: BrainCircuit, title: "AI & Automation Solutions", intro: "Put practical intelligence to work in your products and workflows.", detail: "Apply generative AI, intelligent search and workflow automation where they solve a real problem. We design human-centred experiences with appropriate controls and integrations.", tags: ["Generative AI integration", "AI assistants & chatbots", "Knowledge retrieval", "Workflow automation"], tone: "orange" },
  { no: "04", icon: Cloud, title: "Cloud & DevOps", intro: "A dependable foundation for shipping and scaling software.", detail: "Improve the way applications are deployed, monitored and operated with cloud infrastructure and delivery practices that fit your technical and business needs.", tags: ["Cloud architecture", "CI/CD pipelines", "Infrastructure automation", "Monitoring & optimisation"], tone: "green" },
  { no: "05", icon: Palette, title: "UI/UX & Product Design", intro: "Make complex products feel clear, consistent and effortless.", detail: "Turn user and business requirements into thoughtful interfaces, reusable design systems and accessible experiences that support the complete product journey.", tags: ["Product discovery", "UX research & flows", "Interface design", "Design systems"], tone: "pink" },
  { no: "06", icon: Layers3, title: "Product Engineering & Consulting", intro: "Move from an early idea to a product with a clear technical path.", detail: "Get practical support across product planning, architecture, engineering and ongoing improvement—whether you are starting from scratch or strengthening an existing platform.", tags: ["MVP development", "Architecture reviews", "Technical consulting", "Product enhancement"], tone: "cyan" },
];

const process = [
  { n: "01", icon: Workflow, title: "Discover", text: "Understand your goals, users, constraints and the problem worth solving." },
  { n: "02", icon: Layers3, title: "Shape", text: "Define scope, experience, architecture and a practical delivery roadmap." },
  { n: "03", icon: Code2, title: "Build", text: "Develop in focused iterations with regular reviews and clear communication." },
  { n: "04", icon: Gauge, title: "Validate", text: "Test the experience, quality, security and real-world readiness." },
  { n: "05", icon: Rocket, title: "Launch & evolve", text: "Deploy, learn from use and keep improving the product over time." },
];

const principles = [
  { icon: LockKeyhole, title: "Security-minded", text: "Consider privacy, access and security throughout the solution—not as an afterthought." },
  { icon: Zap, title: "Built to perform", text: "Prioritise responsive experiences, efficient systems and maintainable engineering." },
  { icon: Database, title: "Connected thinking", text: "Bring interfaces, services, data and integrations together as one coherent product." },
  { icon: ServerCog, title: "Ready to grow", text: "Choose foundations that can adapt as requirements and usage change." },
];

export default function ServicesPage() {
  return (
    <main className="services-page">
      <JsonLd data={{
        "@context": "https://schema.org",
        "@type": "OfferCatalog",
        name: "TejoVik Technology Services",
        url: `${siteUrl}/services`,
        itemListElement: services.map((service) => ({
          "@type": "Offer",
          "itemOffered": {
            "@type": "Service",
            name: service.title,
            description: service.detail,
            provider: { "@id": organizationId },
          },
        })),
      }} />
      <section className="services-hero">
        <div className="services-hero-glow services-glow-a" />
        <div className="services-hero-glow services-glow-b" />
        <div className="services-container services-hero-grid">
          <div className="services-hero-copy">
            <span className="services-eyebrow services-eyebrow-dark"><span /> Technology that moves business forward</span>
            <h1>End-to-end services.<br /><em>Real-world</em> digital impact.</h1>
            <p>From the first product idea to the systems that power your business, TejoVik brings design, engineering and technology together to build useful digital solutions.</p>
            <div className="services-hero-actions">
              <Link href="/contact" className="services-button services-button-primary">Discuss your project <ArrowRight size={17} /></Link>
              <a href="#service-list" className="services-button services-button-outline">Explore our services <ArrowRight size={17} /></a>
            </div>
            <div className="services-hero-points"><span><Check size={15} /> Business-first thinking</span><span><Check size={15} /> Full-stack engineering</span><span><Check size={15} /> Scalable foundations</span></div>
          </div>
          <div className="services-hero-art">
            <div className="services-art-orbit orbit-one" /><div className="services-art-orbit orbit-two" />
            <div className="services-art-image"><Image src="/hero/tejovik-dashboard.png" alt="TejoVik-style software dashboard displayed on a laptop and mobile device" fill priority sizes="(max-width: 760px) 100vw, 55vw" /></div>
            <div className="services-floating-card services-float-top"><span className="services-float-icon"><Code2 size={17} /></span><span><b>Engineering</b><small>Thoughtful by design</small></span></div>
            <div className="services-floating-card services-float-bottom"><span className="services-float-icon purple"><BrainCircuit size={17} /></span><span><b>Intelligent solutions</b><small>Built for what’s next</small></span></div>
          </div>
        </div>
        <div className="services-hero-foot"><span>Strategy</span><i /><span>Design</span><i /><span>Engineering</span><i /><span>Delivery</span></div>
      </section>

      <section className="services-intro services-container">
        <div><span className="services-eyebrow"><span /> What we do</span><h2>Technology services,<br />connected around <em>your goals.</em></h2></div>
        <p>Great digital products need more than code. They need a clear understanding of the problem, considered design, sound engineering and a partner who can help bring the pieces together.</p>
      </section>

      <section id="service-list" className="services-list-section">
        <div className="services-container">
          <div className="services-section-heading"><div><span className="services-eyebrow"><span /> Our expertise</span><h2>What we can build <em>together.</em></h2></div><p>Choose a capability or combine disciplines into a solution that fits your product and business.</p></div>
          <div className="services-detail-grid">
            {services.map((service) => {
              const Icon = service.icon;
              return <article className={`services-detail-card tone-${service.tone}`} key={service.no}>
                <div className="services-card-top"><span className="services-card-icon"><Icon size={25} strokeWidth={1.8} /></span><span className="services-card-number">{service.no}</span></div>
                <h3>{service.title}</h3><p className="services-card-intro">{service.intro}</p><p className="services-card-detail">{service.detail}</p>
                <div className="services-tag-list">{service.tags.map(tag => <span key={tag}>{tag}</span>)}</div>
                <Link href="/contact" className="services-card-link">Discuss this service <ArrowUpRight size={17} /></Link>
              </article>;
            })}
          </div>
        </div>
      </section>

      <section className="services-approach-section">
        <div className="services-container services-approach-grid">
          <div className="services-approach-copy"><span className="services-eyebrow"><span /> How we work</span><h2>A clear path from<br /><em>challenge to launch.</em></h2><p>We keep the process collaborative and transparent. You stay close to decisions, see progress as it happens and understand what comes next.</p><Link href="/about" className="services-text-link">Get to know TejoVik <ArrowRight size={16} /></Link></div>
          <div className="services-process-list">{process.map((item) => { const Icon = item.icon; return <div className="services-process-row" key={item.n}><span className="services-process-no">{item.n}</span><span className="services-process-icon"><Icon size={20} /></span><div><h3>{item.title}</h3><p>{item.text}</p></div><ArrowRight className="services-process-arrow" size={18} /></div>; })}</div>
        </div>
      </section>

      <section className="services-principles-section"><div className="services-container"><div className="services-section-heading"><div><span className="services-eyebrow"><span /> Our principles</span><h2>Good engineering is <em>intentional.</em></h2></div><p>These principles guide the choices we make—from the first conversation to the details behind the interface.</p></div><div className="services-principles-grid">{principles.map((item) => { const Icon = item.icon; return <article className="services-principle" key={item.title}><span><Icon size={22} /></span><h3>{item.title}</h3><p>{item.text}</p></article>; })}</div></div></section>

      <section className="services-cta-wrap"><div className="services-container"><div className="services-cta"><div className="services-cta-glow" /><div><span className="services-eyebrow services-eyebrow-dark"><span /> Have an idea in mind?</span><h2>Let’s build something<br /><em>that makes a difference.</em></h2><p>Tell us what you’re working towards. We’ll help you explore the right next step.</p></div><Link href="/contact" className="services-button services-button-primary">Start a conversation <ArrowRight size={17} /></Link></div></div></section>
    </main>
  );
}
