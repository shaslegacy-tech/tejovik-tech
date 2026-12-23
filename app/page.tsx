import Link from "next/link";
import Image from "next/image";
import { ArrowRight, ArrowUpRight, BrainCircuit, Building2, Check, ChevronRight, Cloud, Code2, GraduationCap, HeartPulse, Layers3, Lightbulb, Rocket, ShoppingCart, Smartphone, Workflow } from "lucide-react";
import { createPageMetadata } from "@/lib/seo";
import JsonLd from "@/components/JsonLd";
import { homePageSchema, servicesListSchema } from "@/lib/seo";


export const metadata = createPageMetadata(
  "Software Development Company in Navi Mumbai",
  "TejoVik Technology Solutions builds custom software, web and mobile applications, AI-powered solutions and digital products for businesses in India and beyond.",
  "/",
);

const services = [
  { icon: Code2, title: "Custom Software Development", desc: "Tailored, scalable and secure business applications.", tone: "blue" },
  { icon: Smartphone, title: "Web & Mobile App Development", desc: "High-performance web and mobile experiences.", tone: "rose" },
  { icon: BrainCircuit, title: "AI & Data Solutions", desc: "AI-powered applications, automation and intelligent workflows.", tone: "violet" },
  { icon: Cloud, title: "Cloud & DevOps", desc: "Reliable, scalable and cost-optimised cloud solutions.", tone: "green" },
  { icon: Layers3, title: "Product Engineering", desc: "From idea to launch and beyond, we build and scale digital products.", tone: "orange" },
];
const industries = [
  { icon: HeartPulse, label: "Healthcare" }, { icon: GraduationCap, label: "Education" }, { icon: ShoppingCart, label: "E-commerce" }, { icon: Building2, label: "Real Estate" }, { icon: Workflow, label: "Business Operations" },
];
const projects = [
  { slug: "ojasya-biopharma", name: "Ojasya Biopharma", type: "Healthcare · Digital Platform", desc: "A digital presence and platform experience for a biopharma business.", style: "project-health", kind: "BIOPHARMA" },
  { slug: "little-home-school", name: "Little Home School", type: "Education · Web Platform", desc: "A preschool website and management experience for educators and families.", style: "project-school", kind: "LEARNING PLATFORM" },
  { slug: "maruti-niwas-chs", name: "Maruti Niwas CHS", type: "Society · Management", desc: "A society management experience for members, maintenance and records.", style: "project-society", kind: "COMMUNITY ERP" },
];
const steps = [
  { icon: Lightbulb, title: "Discover", desc: "Understand your goals and needs" }, { icon: Layers3, title: "Design", desc: "Create intuitive and scalable design" }, { icon: Code2, title: "Build", desc: "Develop with modern technologies" }, { icon: Rocket, title: "Deliver", desc: "Deploy, support and scale" },
];
function ProjectVisual({ variant, kind }: { variant: string; kind: string }) { return <div className={`project-visual ${variant}`}><div className="visual-glow"/><div className="visual-window"><div className="visual-bar"><i/><i/><i/><span>{kind}</span></div><div className="visual-body"><div className="visual-sidebar"><b/><b/><b/><b/></div><div className="visual-main"><div className="visual-heading"/><div className="visual-kpis"><i/><i/><i/></div><div className="visual-graph"><i/><i/><i/><i/><i/></div><div className="visual-footer-lines"><i/><i/></div></div></div></div><div className="visual-orb orb-a"/><div className="visual-orb orb-b"/></div>; }
export default function HomePage() { return <>
  <JsonLd data={{ "@context": "https://schema.org", "@graph": [homePageSchema, servicesListSchema] }} />
  <section className="reference-hero" id="home"><div className="hero-backdrop"/><div className="container reference-hero-grid"><div className="reference-copy"><div className="hero-pill"><Code2 size={16}/> Software Development Company</div><h1>Turning Ideas Into<br/>Powerful <span>Digital<br className="mobile-break"/> Solutions</span></h1><p>TejoVik partners with businesses to design, develop and scale modern software, web applications, mobile apps and AI-powered solutions that create real business impact.</p><div className="reference-actions"><Link href="/contact" className="gradient-button">Start a Project <ArrowRight size={18}/></Link><Link href="/work" className="outline-button"><span className="play-icon">▶</span> Watch Our Work</Link></div><div className="hero-highlights"><div><Rocket/><span><b>Product-minded</b><small>Engineering</small></span></div><div><Building2/><span><b>Business-first</b><small>Solutions</small></span></div><div><Check/><span><b>Built to scale</b><small>With confidence</small></span></div></div></div><div className="reference-hero-art"><Image src="/hero/tejovik-dashboard.png" alt="Laptop and mobile showing a modern digital product dashboard" fill priority sizes="(max-width: 780px) 100vw, 58vw"/></div></div></section>
  <section className="industry-strip"><div className="container industry-inner"><strong>Technology for<br/>businesses across industries</strong><span className="industry-divider"/>{industries.map(({icon:Icon,label})=><div className="industry-item" key={label}><Icon/><b>{label}</b></div>)}</div></section>
  <section className="services-band" id="services"><div className="container services-layout"><div className="section-lead"><span className="section-tag">WHAT WE DO</span><h2>Our Core Services</h2><p>End-to-end technology services to transform your ideas into successful digital products.</p><Link href="/services" className="text-arrow">Explore All Services <ArrowRight size={16}/></Link></div><div className="service-cards">{services.map(({icon:Icon,title,desc,tone})=><Link href="/services" className={`service-card service-${tone}`} key={title}><Icon className="service-icon"/><h3>{title}</h3><p>{desc}</p><span className="card-arrow"><ArrowUpRight size={17}/></span></Link>)}</div></div></section>
  <section className="proof-process"><div className="container proof-process-grid"><div className="proof-panel"><div className="globe-art"><div className="globe-grid"/><span className="globe-dot dot-one"/><span className="globe-dot dot-two"/></div><div className="proof-stat"><b>End-to-end</b><span>Product delivery</span></div><div className="proof-stat"><b>Modern stack</b><span>Future-ready builds</span></div><div className="proof-stat"><b>Human-first</b><span>Clear collaboration</span></div></div><div className="process-inline"><div className="process-intro"><span className="section-tag">OUR PROCESS</span><h2>Our Development Process</h2><p>A proven, transparent and agile approach to build high-quality solutions.</p></div><div className="process-steps">{steps.map(({icon:Icon,title,desc},i)=><div className="process-step" key={title}><Icon/><b>{title}</b><span>{desc}</span>{i!==steps.length-1&&<ChevronRight className="step-chevron"/>}</div>)}</div></div></div></section>
  <section className="work-section" id="work"><div className="container work-layout"><div className="section-lead work-lead"><span className="section-tag">FEATURED WORK</span><h2>Selected Projects</h2><p>A glimpse of digital experiences and platforms built across different domains.</p><Link href="/work" className="text-arrow">View All Projects <ArrowRight size={16}/></Link></div><div className="project-grid">{projects.map(p=><article className="project-card" key={p.name}><ProjectVisual variant={p.style} kind={p.kind}/><div className="project-meta"><span>{p.type}</span><ArrowUpRight size={17}/></div><h3><Link href={`/work/${p.slug}`}>{p.name}</Link></h3><p>{p.desc}</p></article>)}</div><aside className="work-cta"><span className="cta-chip">LET&apos;S BUILD TOGETHER</span><h2>Have a Project in Mind?</h2><p>Tell us about your idea. We&apos;ll help you turn it into a successful digital product.</p><Link href="/contact" className="gradient-button">Get a Free Consultation <ArrowRight size={17}/></Link><div className="cta-wave"/></aside></div></section>
  <section className="bottom-cta"><div className="container bottom-cta-inner"><div><span className="section-tag">YOUR NEXT CHAPTER STARTS HERE</span><h2>Let&apos;s build something <em>meaningful.</em></h2><p>From first idea to a product that&apos;s ready to grow — let&apos;s make it happen.</p></div><Link href="/contact" className="gradient-button">Start a Conversation <ArrowRight size={18}/></Link></div></section>
</>; }
