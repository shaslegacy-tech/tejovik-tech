import { organizationSchema, siteUrl } from "@/lib/seo";

export const agentBusinessProfile = {
  name: organizationSchema.name,
  alternateName: organizationSchema.alternateName,
  url: siteUrl,
  description: organizationSchema.description,
  serviceAreas: organizationSchema.areaServed.map((area) => area.name),
  email: organizationSchema.email,
  telephone: organizationSchema.telephone,
  sameAs: organizationSchema.sameAs,
};

export const agentExpertise = organizationSchema.knowsAbout;

export const agentKeyPages = [
  { name: "Home", url: siteUrl, description: "TejoVik company overview and featured services." },
  { name: "About", url: `${siteUrl}/about`, description: "Company background and approach." },
  { name: "Services", url: `${siteUrl}/services`, description: "Software, application, AI and cloud services." },
  { name: "Solutions", url: `${siteUrl}/solutions`, description: "Technology solutions by business need." },
  { name: "Work", url: `${siteUrl}/work`, description: "Selected public projects and case studies." },
  { name: "Insights", url: `${siteUrl}/blog`, description: "Articles about software, AI and cloud." },
  { name: "Contact", url: `${siteUrl}/contact`, description: "Contact TejoVik about a project." },
  { name: "Privacy Notice", url: `${siteUrl}/privacy`, description: "How enquiry information is handled." },
  { name: "Terms of Use", url: `${siteUrl}/terms`, description: "Terms for using this website." },
];
