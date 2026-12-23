import { createHash } from "node:crypto";

const publicHeaders = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Methods": "GET, HEAD, OPTIONS",
  "Access-Control-Allow-Headers": "Accept, Content-Type, If-None-Match",
  "Access-Control-Expose-Headers": "ETag",
  "Cache-Control": "public, max-age=3600",
  Vary: "Accept",
};

export function createPublicJsonResponse(
  request: Request,
  value: unknown,
  contentType: string,
): Response {
  const body = JSON.stringify(value);
  const etag = `"${createHash("sha256").update(body).digest("hex")}"`;
  const headers = new Headers({
    ...publicHeaders,
    "Content-Type": contentType,
    ETag: etag,
  });
  const validators = request.headers
    .get("if-none-match")
    ?.split(",")
    .map((value) => value.trim().replace(/^W\//, ""));

  if (validators?.includes("*") || validators?.includes(etag)) {
    return new Response(null, { status: 304, headers });
  }

  return new Response(request.method === "HEAD" ? null : body, { headers });
}

export function createPublicJsonOptionsResponse(): Response {
  return new Response(null, { status: 204, headers: publicHeaders });
}
