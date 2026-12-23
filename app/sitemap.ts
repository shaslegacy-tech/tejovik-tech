import type { MetadataRoute } from "next";
import { articles } from "@/lib/blog";

const projectSlugs = ["ojasya-biopharma", "little-home-school", "maruti-niwas-chs"];
const sitewideLastModified = new Date("2026-12-23T00:00:00.000Z");

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = "https://tejovik.com";
  const staticRoutes = [
    "",
    "/about",
    "/services",
    "/solutions",
    "/work",
    "/blog",
    "/contact",
    "/why-choose-us",
    "/privacy",
    "/terms",
  ];

  return [
    ...staticRoutes.map((route) => ({
      url: `${baseUrl}${route}`,
      lastModified: sitewideLastModified,
      changeFrequency: route === "" ? "weekly" as const : "monthly" as const,
      priority: route === "" ? 1 : route === "/contact" ? 0.8 : 0.7,
    })),
    ...projectSlugs.map((slug) => ({
      url: `${baseUrl}/work/${slug}`,
      lastModified: sitewideLastModified,
      changeFrequency: "monthly" as const,
      priority: 0.6,
    })),
    ...articles.map((article) => ({
      url: `${baseUrl}/blog/${article.slug}`,
      lastModified: sitewideLastModified,
      changeFrequency: "monthly" as const,
      priority: 0.6,
    })),
  ];
}
