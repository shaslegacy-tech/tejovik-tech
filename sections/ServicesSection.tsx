"use client";
import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowUpRight, Braces, Cloud, Code2, Cpu, Layers3, Smartphone } from "lucide-react";
const services = [
 {no:"01",icon:Code2,title:"Custom Software Development",desc:"Purpose-built applications shaped around your workflows, users and business goals.",tags:["Web platforms","Enterprise apps"]},
 {no:"02",icon:Braces,title:"Web Development",desc:"Fast, accessible and scalable websites and web applications that feel effortless to use.",tags:["Next.js · React","E-commerce"]},
 {no:"03",icon:Smartphone,title:"Mobile App Development",desc:"Connected mobile experiences designed to make everyday interactions simpler.",tags:["Android · iOS","Cross-platform"]},
 {no:"04",icon:Cpu,title:"AI & Automation",desc:"Practical AI-powered features and intelligent workflows that help teams do more.",tags:["AI integration","Workflow automation"]},
 {no:"05",icon:Cloud,title:"Cloud & DevOps",desc:"Reliable deployment pipelines and cloud foundations built for performance and growth.",tags:["Cloud solutions","CI/CD"]},
 {no:"06",icon:Layers3,title:"Product Engineering",desc:"From early product thinking to iteration, engineering and long-term evolution.",tags:["MVP development","Product scaling"]},
];
export default function ServicesSection(){return <section id="services" className="services-section section-pad"><div className="container"><div className="section-intro"><div><span className="section-kicker">WHAT WE DO</span><h2>Technology that moves<br/><em>business forward.</em></h2><p>End-to-end capabilities to turn ambitious ideas into useful, dependable digital products.</p></div><Link href="/services" className="text-link">Explore all services <ArrowUpRight size={17}/></Link></div><div className="service-grid">{services.map((s,i)=>{const Icon=s.icon;return <motion.article key={s.no} className="service-card" initial={{opacity:0,y:22}} whileInView={{opacity:1,y:0}} viewport={{once:true}} transition={{duration:.45,delay:i*.06}}><div className="service-card-top"><span>{s.no}</span><span className="service-icon"><Icon size={22}/></span></div><h3>{s.title}</h3><p>{s.desc}</p><div className="service-tags">{s.tags.map(t=><span key={t}>{t}</span>)}</div><Link href="/services" aria-label={`Learn about ${s.title}`} className="service-arrow"><ArrowUpRight size={18}/></Link></motion.article>})}</div></div></section>}
