import { homepageMarkdown } from "@/lib/homepage-markdown";

export function GET() {
  return new Response(homepageMarkdown, {
    headers: {
      "Content-Type": "text/markdown; charset=utf-8",
      "Cache-Control": "public, max-age=3600",
    },
  });
}
