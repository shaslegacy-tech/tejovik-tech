import type { Metadata } from "next";
import localFont from "next/font/local";
import "./globals.css";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import JsonLd from "@/components/JsonLd";
import WebMcpTools from "@/components/WebMcpTools";
import { organizationSchema, websiteSchema } from "@/lib/seo";

const dmSans = localFont({
  src: "../public/fonts/dm-sans-latin.woff2",
  weight: "400 800",
  display: "swap",
  variable: "--font-dm-sans",
});

const manrope = localFont({
  src: "../public/fonts/manrope-latin.woff2",
  weight: "400 800",
  display: "swap",
  variable: "--font-manrope",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://tejovik.com"),

  title: {
    default: "TejoVik | Software Development & Technology Solutions",
    template: "%s | TejoVik",
  },

  description:
    "TejoVik Technology Solutions builds custom software, web and mobile applications, AI-powered solutions and cloud platforms for businesses in Navi Mumbai and beyond.",

  applicationName: "TejoVik",

 keywords: [
    "TejoVik",
    "TejoVik Technology Solutions",
    "software development company Navi Mumbai",
    "custom software development",
    "web development",
    "mobile app development",
    "AI automation",
    "cloud and DevOps",
  ],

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
  authors: [
    {
      name: "TejoVik Technology Solutions",
      url: "https://tejovik.com/about",
    },
  ],
  creator: "TejoVik",
  publisher: "TejoVik Technology Solutions",
  category: "Technology",
  icons: {
    icon: [
      { url: "/favicon.ico" },
      { url: "/favicon.ico", type: "image/svg+xml" },
    ],
    shortcut: "/favicon.ico",
    apple: "/apple-touch-icon.png",
  },

  openGraph: {
    title: "TejoVik | Turning Ideas Into Powerful Digital Solutions",
    description:
      "Custom software, web and mobile applications, AI solutions and product engineering by TejoVik.",
    url: "https://tejovik.com",
    siteName: "TejoVik",
    locale: "en_IN",
    type: "website",
    images: [
      {
        url: "/og.png",
        width: 1200,
        height: 630,
        alt: "TejoVik Technology Solutions",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "TejoVik | Technology Solutions",
    description:
      "Custom software, web and mobile applications, AI solutions and product engineering.",
    images: ["/og.png"],
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${dmSans.variable} ${manrope.variable}`}>
      <body>
        <JsonLd data={{ "@context": "https://schema.org", "@graph": [organizationSchema, websiteSchema] }} />
        <WebMcpTools />
        <a className="skip-link" href="#main-content">Skip to content</a>
        <Navbar />
        <div id="main-content">{children}</div>
        <Footer />
      </body>
    </html>
  );
}
