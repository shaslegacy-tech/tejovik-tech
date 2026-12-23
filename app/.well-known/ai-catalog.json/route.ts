import { createPublicJsonOptionsResponse, createPublicJsonResponse } from "@/lib/public-json";
import { siteUrl } from "@/lib/seo";

const catalog = {
  specVersion: "0.9",
  host: {
    displayName: "TejoVik Technology Solutions",
    identifier: "tejovik.com",
    documentationUrl: `${siteUrl}/llms.txt`,
    logoUrl: `${siteUrl}/brand/tejovik-mark.png`,
  },
  entries: [
    {
      identifier: "urn:air:tejovik.com:mcp:website",
      type: "application/mcp-server-card+json",
      url: `${siteUrl}/api/mcp/server-card`,
    },
  ],
};

export const runtime = "nodejs";

export function GET(request: Request) {
  return createPublicJsonResponse(
    request,
    catalog,
    "application/ai-catalog+json; charset=utf-8",
  );
}

export function HEAD(request: Request) {
  return createPublicJsonResponse(
    request,
    catalog,
    "application/ai-catalog+json; charset=utf-8",
  );
}

export function OPTIONS() {
  return createPublicJsonOptionsResponse();
}
