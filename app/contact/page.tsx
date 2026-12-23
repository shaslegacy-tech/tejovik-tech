import ContactSection from "@/sections/ContactSection";
import { createPageMetadata } from "@/lib/seo";

export const metadata = createPageMetadata(
  "Contact TejoVik",
  "Tell TejoVik about your software, web, mobile, AI or cloud project and start a conversation with our team.",
  "/contact",
);

export default function ContactPage() { return <main><ContactSection /></main>; }
