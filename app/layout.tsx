import type { Metadata } from "next";
import { DM_Sans, Manrope } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import JsonLd from "@/components/JsonLd";
import { organizationSchema, websiteSchema } from "@/lib/seo";

const dmSans = DM_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
  display: "swap",
  variable: "--font-dm-sans",
});

const manrope = Manrope({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
  display: "swap",
  variable: "--font-manrope",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://tejovik.com"),
  title: {
    default: "TejoVik Technology | Software, Web, AI & Cloud Solutions",
    template: "%s | TejoVik Technology",
  },
  description: "TejoVik is a software development company in Navi Mumbai building custom software, web and mobile applications, AI solutions and cloud platforms.",
  applicationName: "TejoVik Technology",
  keywords: ["TejoVik", "software development", "web development", "custom software", "mobile app development", "AI solutions", "cloud and DevOps"],
  alternates: { canonical: "/" },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
      "max-video-preview": -1,
    },
  },
  authors: [{ name: "TejoVik Technology", url: "https://tejovik.com/about" }],
  creator: "TejoVik Technology",
  publisher: "TejoVik Technology",
  category: "Technology",
  icons: {
    icon: [{ url: "/favicon.ico", type: "image/svg+xml" }],
    shortcut: "/favicon.ico",
  },
  openGraph: {
    title: "TejoVik Technology | Turning Ideas Into Powerful Digital Solutions",
    description: "Custom software, web and mobile applications, AI solutions and product engineering.",
    url: "https://tejovik.com",
    siteName: "TejoVik Technology",
    locale: "en_IN",
    type: "website",
    images: [{ url: "/og.png", width: 1200, height: 630, alt: "TejoVik Technology — Digital Solutions" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "TejoVik Technology | Digital Solutions",
    description: "Custom software, web and mobile applications, AI solutions and product engineering.",
    images: ["/og.png"],
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${dmSans.variable} ${manrope.variable}`}>
      <body>
        <JsonLd data={{ "@context": "https://schema.org", "@graph": [organizationSchema, websiteSchema] }} />
        <a className="skip-link" href="#main-content">Skip to content</a>
        <Navbar />
        <div id="main-content">{children}</div>
        <Footer />
      </body>
    </html>
  );
}
