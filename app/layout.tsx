import type { Metadata } from "next";
import "./globals.css";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

export const metadata: Metadata = {
  metadataBase: new URL("https://tejovik.com"),
  title: {
    default: "TejoVik Technology | Software, Web, AI & Cloud Solutions",
    template: "%s | TejoVik Technology",
  },
  description: "TejoVik partners with businesses to design, develop and scale modern software, web applications, mobile apps and AI-powered digital solutions.",
  applicationName: "TejoVik Technology",
  keywords: ["TejoVik", "software development", "web development", "custom software", "mobile app development", "AI solutions", "cloud and DevOps"],
  openGraph: {
    title: "TejoVik Technology | Turning Ideas Into Powerful Digital Solutions",
    description: "Custom software, web and mobile applications, AI solutions and product engineering.",
    url: "https://tejovik.com",
    siteName: "TejoVik Technology",
    locale: "en_IN",
    type: "website",
    images: [{ url: "/og.png", width: 1200, height: 630, alt: "TejoVik Technology — Digital Solutions" }],
  },
  twitter: { card: "summary_large_image", images: ["/og.png"] },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return <html lang="en"><body><a className="skip-link" href="#main-content">Skip to content</a><Navbar/><div id="main-content">{children}</div><Footer/></body></html>;
}
