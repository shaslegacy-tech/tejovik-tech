import { mcpServerCard } from "@/lib/mcp-server-card";
import {
  createPublicJsonOptionsResponse,
  createPublicJsonResponse,
} from "@/lib/public-json";

export const runtime = "nodejs";

export function GET(request: Request) {
  return createPublicJsonResponse(
    request,
    mcpServerCard,
    "application/mcp-server-card+json; charset=utf-8",
  );
}

export function HEAD(request: Request) {
  return createPublicJsonResponse(
    request,
    mcpServerCard,
    "application/mcp-server-card+json; charset=utf-8",
  );
}

export function OPTIONS() {
  return createPublicJsonOptionsResponse();
}
