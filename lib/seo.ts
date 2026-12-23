
import type { Metadata } from "next";

export const siteUrl = "https://tejovik.com";
export const organizationId = `${siteUrl}/#organization`;
export const websiteId = `${siteUrl}/#website`;

export const organizationSchema = {
  "@type": "Organization",
  "@id": organizationId,
  name: "TejoVik Technology Solutions",
  alternateName: "TejoVik",
  url: siteUrl,
  logo: `${siteUrl}/brand/tejovik-mark.png`,
  description:
    "TejoVik Technology Solutions is a software development company building custom software, web and mobile applications, AI-powered solutions and cloud platforms for modern businesses.",
  email: "tech-info@tejovik.com",
  telephone: "+91-9935232465",

  // Service-area information instead of publishing a residential address.
  areaServed: [
    {
      "@type": "City",
      name: "Navi Mumbai",
    },
    {
      "@type": "AdministrativeArea",
      name: "Maharashtra, India",
    },
    {
      "@type": "Country",
      name: "India",
    },
  ],

  contactPoint: {
    "@type": "ContactPoint",
    contactType: "business enquiries",
    email: "tech-info@tejovik.com",
    telephone: "+91-9935232465",
    availableLanguage: ["English", "Hindi"],
  },

  knowsAbout: [
    "Custom software development",
    "Web application development",
    "Mobile application development",
    "AI and workflow automation",
    "Cloud computing and DevOps",
    "Digital product engineering",
    "E-commerce development",
  ],
};

export const websiteSchema = {
  "@type": "WebSite",
  "@id": websiteId,
  name: "TejoVik",
  alternateName: "TejoVik Technology Solutions",
  url: siteUrl,
  inLanguage: "en-IN",
  publisher: {
    "@id": organizationId,
  },
};

export function breadcrumbSchema(
  items: { name: string; path: string }[],
) {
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

export function createPageMetadata(
  title: string,
  description: string,
  path: string,
): Metadata {
  const fullTitle = `${title} | TejoVik`;

  return {
    title,
    description,
    alternates: {
      canonical: path,
    },
    openGraph: {
      title: fullTitle,
      description,
      url: path,
      siteName: "TejoVik",
      locale: "en_IN",
      type: "website",
      images: [
        {
          url: "/og.png",
          width: 1200,
          height: 630,
          alt: "TejoVik — Technology Solutions",
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: fullTitle,
      description,
      images: ["/og.png"],
    },
  };
}
