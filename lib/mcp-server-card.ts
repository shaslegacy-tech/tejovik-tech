import { SUPPORTED_PROTOCOL_VERSIONS } from "@modelcontextprotocol/sdk/types.js";
import { siteUrl } from "@/lib/seo";

export const mcpServerName = "com.tejovik/website";
export const mcpServerVersion = "1.0.0";

export const mcpServerCard = {
  $schema: "https://static.modelcontextprotocol.io/schemas/v1/server-card.schema.json",
  name: mcpServerName,
  version: mcpServerVersion,
  title: "TejoVik Website MCP",
  description: "Read TejoVik's public company profile, expertise, and page links.",
  websiteUrl: siteUrl,
  repository: {
    url: "https://github.com/shaslegacy-tech/tejovik-tech",
    source: "github",
  },
  icons: [
    {
      src: `${siteUrl}/brand/tejovik-mark.png`,
      mimeType: "image/png",
    },
  ],
  remotes: [
    {
      type: "streamable-http" as const,
      url: `${siteUrl}/api/mcp`,
      supportedProtocolVersions: SUPPORTED_PROTOCOL_VERSIONS,
    },
  ],
};
