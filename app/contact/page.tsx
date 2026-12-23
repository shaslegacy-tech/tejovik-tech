import ContactSection from "@/sections/ContactSection";
import JsonLd from "@/components/JsonLd";

import {
  createPageMetadata,
  breadcrumbSchema,
  siteUrl,
  websiteId,
  organizationId,
} from "@/lib/seo";

export const metadata = createPageMetadata(
  "Contact",
  "Tell TejoVik about your software, web, mobile, AI or cloud project and start a conversation with our team.",
  "/contact",
);

export default function ContactPage() {
  return (
    <main>
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "ContactPage",
          "@id": `${siteUrl}/contact#webpage`,
          url: `${siteUrl}/contact`,
          name: "Contact TejoVik",
          description:
            "Tell TejoVik about your software, web, mobile, AI or cloud project and start a conversation with our team.",
          isPartOf: { "@id": websiteId },
          about: { "@id": organizationId },
          mainEntity: { "@id": organizationId },
          breadcrumb: breadcrumbSchema([
            { name: "Home", path: "/" },
            { name: "Contact", path: "/contact" },
          ]),
        }}
      />

      <ContactSection />
    </main>
  );
}