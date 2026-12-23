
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
  image: `${siteUrl}/og.png`,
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

  address: {
    "@type": "PostalAddress",
    addressLocality: "CBD Belapur, Navi Mumbai",
    addressRegion: "Maharashtra",
    addressCountry: "IN",
  },

  contactPoint: {
    "@type": "ContactPoint",
    contactType: "business enquiries",
    email: "tech-info@tejovik.com",
    telephone: "+91-9935232465",
    availableLanguage: ["English", "Hindi"],
  },

  sameAs: [
    "https://github.com/shaslegacy-tech",
    "https://www.linkedin.com/in/shashi-kant-ojha-mern",
  ],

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

export const homePageSchema = {
  "@type": "WebPage",
  "@id": `${siteUrl}/#webpage`,
  url: siteUrl,
  name: "Software Development Company in Navi Mumbai | TejoVik",
  description:
    "TejoVik Technology Solutions builds custom software, web and mobile applications, AI-powered solutions and digital products.",
  inLanguage: "en-IN",
  isPartOf: { "@id": websiteId },
  about: { "@id": organizationId },
  mainEntity: { "@id": organizationId },
};

const homepageServices = [
  {
    name: "Custom Software Development",
    description: "Tailored, scalable and secure business applications.",
  },
  {
    name: "Web and Mobile App Development",
    description: "High-performance web and mobile experiences.",
  },
  {
    name: "AI and Data Solutions",
    description: "AI-powered applications, automation and intelligent workflows.",
  },
  {
    name: "Cloud and DevOps",
    description: "Reliable, scalable and cost-optimised cloud solutions.",
  },
  {
    name: "Product Engineering",
    description:
      "Digital products built and supported from idea through launch and growth.",
  },
];

export const servicesListSchema = {
  "@type": "ItemList",
  "@id": `${siteUrl}/#services`,
  name: "TejoVik Technology Solutions services",
  itemListElement: homepageServices.map((service, index) => ({
    "@type": "ListItem",
    position: index + 1,
    item: {
      "@type": "Service",
      ...service,
      provider: { "@id": organizationId },
      areaServed: "India",
      url: `${siteUrl}/services`,
    },
  })),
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
