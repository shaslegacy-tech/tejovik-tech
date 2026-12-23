import { createPageMetadata } from "@/lib/seo";

export const metadata = createPageMetadata(
  "Software, AI and Product Insights",
  "Practical perspectives on software engineering, generative AI, cloud and digital product experiences from TejoVik.",
  "/blog",
);

export default function BlogLayout({ children }: { children: React.ReactNode }) {
  return children;
}
