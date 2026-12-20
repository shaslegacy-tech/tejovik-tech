import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Insights",
  description: "Practical perspectives on software engineering, generative AI, cloud and digital product experiences from TejoVik.",
  alternates: { canonical: "/blog" },
};

export default function BlogLayout({ children }: { children: React.ReactNode }) {
  return children;
}
