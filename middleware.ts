import { NextResponse, type NextRequest } from "next/server";
import { homepageMarkdown } from "@/lib/homepage-markdown";

const homepageLinks =
  '<https://tejovik.com/markdown>; rel="alternate"; type="text/markdown", <https://tejovik.com/llms.txt>; rel="alternate"; type="text/plain"';

function acceptsMarkdown(acceptHeader: string | null): boolean {
  return (acceptHeader ?? "").split(",").some((mediaRange) => {
    const [mediaType, ...parameters] = mediaRange.split(";").map((part) => part.trim());
    if (mediaType.toLowerCase() !== "text/markdown") return false;

    const quality = parameters.find((parameter) => parameter.startsWith("q="));
    return quality === undefined || Number(quality.slice(2)) > 0;
  });
}

function addVaryAccept(response: Response): void {
  const varyValues = (response.headers.get("Vary") ?? "")
    .split(",")
    .map((value) => value.trim())
    .filter(Boolean);

  if (!varyValues.some((value) => value.toLowerCase() === "accept")) {
    varyValues.push("Accept");
  }

  response.headers.set("Vary", varyValues.join(", "));
}

export function middleware(request: NextRequest) {
  if (acceptsMarkdown(request.headers.get("accept"))) {
    return new Response(homepageMarkdown, {
      headers: {
        "Content-Type": "text/markdown; charset=utf-8",
        "Cache-Control": "public, max-age=300",
        "Vary": "Accept",
        "Link": homepageLinks,
      },
    });
  }

  const response = NextResponse.next();
  response.headers.set("Link", homepageLinks);
  addVaryAccept(response);
  return response;
}

export const config = {
  matcher: ["/"],
};
