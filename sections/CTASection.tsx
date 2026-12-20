import Link from "next/link";
import { ArrowUpRight, MoveUpRight } from "lucide-react";
export default function CTASection(){return <section className="cta-section"><div className="container cta-inner"><div><span className="section-kicker">YOUR NEXT CHAPTER STARTS HERE</span><h2>Have an idea worth<br/>bringing to life?</h2><p>Let&apos;s turn your next challenge into a thoughtful digital solution.</p></div><Link href="/contact" className="cta-button">Tell us what you&apos;re building <MoveUpRight size={18}/></Link><span className="cta-orbit"/></div></section>}
