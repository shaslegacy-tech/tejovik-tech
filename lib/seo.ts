import type { Metadata } from "next";

export const siteUrl = "https://tejovik.com";
export const organizationId = `${siteUrl}/#organization`;

export const organizationSchema = {
  "@type": "Organization",
  "@id": organizationId,
  name: "TejoVik Technology",
  alternateName: "TejoVik",
  url: siteUrl,
  logo: `${siteUrl}/brand/tejovik-mark.png`,
  description:
    "TejoVik designs and develops custom software, web and mobile applications, AI-enabled workflows, and cloud solutions.",
  email: "tech-info@tejovik.com",
  telephone: "+91-9935232465",
  address: {
    "@type": "PostalAddress",
    addressLocality: "CBD Belapur, Navi Mumbai",
    addressRegion: "Maharashtra",
    addressCountry: "IN",
  },
  sameAs: [
    "https://github.com/shaslegacy-tech",
    "https://www.linkedin.com/in/shashi-kant-ojha-mern",
  ],
  knowsAbout: [
    "Custom software development",
    "Web and mobile application development",
    "AI and workflow automation",
    "Cloud and DevOps",
    "Digital product engineering",
  ],
};

export const websiteSchema = {
  "@type": "WebSite",
  "@id": `${siteUrl}/#website`,
  name: "TejoVik Technology",
  url: siteUrl,
  inLanguage: "en-IN",
  publisher: { "@id": organizationId },
};

export function breadcrumbSchema(items: { name: string; path: string }[]) {
  return {
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: item.name,
      item: `${siteUrl}${item.path}`,
    })),
  };
}

export function createPageMetadata(title: string, description: string, path: string): Metadata {
  const fullTitle = `${title} | TejoVik Technology`;

  return {
    title,
    description,
    alternates: { canonical: path },
    openGraph: {
      title: fullTitle,
      description,
      url: path,
      type: "website",
      images: [{ url: "/og.png", width: 1200, height: 630, alt: "TejoVik Technology — Digital Solutions" }],
    },
    twitter: {
      card: "summary_large_image",
      title: fullTitle,
      description,
      images: ["/og.png"],
    },
  };
}
