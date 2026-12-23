import Link from "next/link";
import Image from "next/image";
import { ArrowUpRight, Mail, Phone, Github, Linkedin } from "lucide-react";

export default function Footer() {
  return (
    <footer className="site-footer">
      <div className="container">
        <div className="footer-grid">
          <div className="footer-brand">
            <Link href="/" className="brand-lockup brand-footer" aria-label="TejoVik home">
              <Image src="/brand/tejovik-mark.png" alt="" width={52} height={52} className="brand-symbol" />
              <span className="brand-word"><strong>TejoVik<sup>®</sup></strong><small>Technology Solutions</small></span>
            </Link>
            <p>Full-service software development company building digital solutions for modern businesses.</p>
          </div>
          <div><h4>Explore</h4><Link href="/">Home</Link><Link href="/about">About</Link><Link href="/solutions">Solutions</Link><Link href="/work">Selected Work</Link><Link href="/blog">Insights</Link></div>
          <div><h4>Our Services</h4><Link href="/services">Custom Software</Link><Link href="/services">Web &amp; Mobile Apps</Link><Link href="/services">AI &amp; Automation</Link><Link href="/services">Cloud &amp; DevOps</Link><Link href="/services">Product Engineering</Link></div>
          <div className="footer-contact"><h4>Start a Conversation</h4><span>CBD Belapur, Navi Mumbai, Maharashtra, India</span><a href="mailto:tech-info@tejovik.com"><Mail/> tech-info@tejovik.com</a><a href="tel:+919935232465"><Phone/> +91-9935232465</a><a href="mailto:shas.legacy@gmail.com"><Mail/> shas.legacy@gmail.com</a><div className="flex items-center gap-4 pt-2"><a href="https://github.com/shaslegacy-tech" target="_blank" rel="noopener noreferrer" aria-label="TejoVik on GitHub"><Github/></a><a href="https://www.linkedin.com/in/shashi-kant-ojha-mern" target="_blank" rel="noopener noreferrer" aria-label="TejoVik on LinkedIn"><Linkedin/></a></div><Link href="/contact" className="footer-contact-link">Tell us about your project <ArrowUpRight/></Link></div>
        </div>
        <div className="footer-bottom"><span>© {new Date().getFullYear()} TejoVik Technology. All rights reserved.</span><div className="flex gap-5"><Link href="/contact">Contact TejoVik</Link><Link href="/privacy">Privacy</Link><Link href="/terms">Terms</Link></div></div>
      </div>
    </footer>
  );
}
