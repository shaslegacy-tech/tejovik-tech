import { McpServer } from "@modelcontextprotocol/sdk/server/mcp.js";
import { StreamableHTTPServerTransport } from "@modelcontextprotocol/sdk/server/streamableHttp.js";
import type { NextApiRequest, NextApiResponse } from "next";
import {
  agentBusinessProfile,
  agentExpertise,
  agentKeyPages,
} from "@/lib/agent-data";
import { mcpServerName, mcpServerVersion } from "@/lib/mcp-server-card";

export const config = {
  api: {
    bodyParser: { sizeLimit: "16kb" },
  },
};

function applyCorsHeaders(response: NextApiResponse): void {
  response.setHeader("Access-Control-Allow-Origin", "*");
  response.setHeader("Access-Control-Allow-Methods", "GET, POST, OPTIONS");
  response.setHeader(
    "Access-Control-Allow-Headers",
    "Accept, Content-Type, Last-Event-ID, MCP-Protocol-Version, MCP-Session-Id",
  );
  response.setHeader(
    "Access-Control-Expose-Headers",
    "MCP-Protocol-Version, MCP-Session-Id",
  );
  response.setHeader("Cache-Control", "no-store");
}

function createServer(): McpServer {
  const server = new McpServer({
    name: mcpServerName,
    version: mcpServerVersion,
  });

  server.registerTool(
    "get_business_profile",
    {
      title: "Get public business profile",
      description: "Return TejoVik's public business identity and contact information.",
      inputSchema: {},
      annotations: { readOnlyHint: true, openWorldHint: false },
    },
    async () => ({
      content: [{ type: "text", text: JSON.stringify(agentBusinessProfile) }],
    }),
  );

  server.registerTool(
    "list_expertise",
    {
      title: "List areas of expertise",
      description: "List TejoVik's publicly stated areas of expertise.",
      inputSchema: {},
      annotations: { readOnlyHint: true, openWorldHint: false },
    },
    async () => ({
      content: [{ type: "text", text: JSON.stringify(agentExpertise) }],
    }),
  );

  server.registerTool(
    "list_key_pages",
    {
      title: "List key website pages",
      description: "Return public company, services, portfolio, contact, and policy page links.",
      inputSchema: {},
      annotations: { readOnlyHint: true, openWorldHint: false },
    },
    async () => ({
      content: [{ type: "text", text: JSON.stringify(agentKeyPages) }],
    }),
  );

  return server;
}

export default async function handler(
  request: NextApiRequest,
  response: NextApiResponse,
) {
  applyCorsHeaders(response);

  if (request.method === "OPTIONS") {
    response.status(204).end();
    return;
  }

  if (request.method !== "GET" && request.method !== "POST") {
    response.setHeader("Allow", "GET, POST, OPTIONS");
    response.status(405).json({ error: "Method not allowed" });
    return;
  }

  const server = createServer();
  const transport = new StreamableHTTPServerTransport({
    sessionIdGenerator: undefined,
  });

  try {
    await server.connect(transport);
    await transport.handleRequest(request, response, request.body);
  } catch (error) {
    console.error("MCP request failed", error);
    if (!response.headersSent) {
      response.status(500).json({ error: "MCP request failed" });
    } else if (!response.writableEnded) {
      response.end();
    }
  } finally {
    try {
      await server.close();
    } catch (error) {
      console.error("Could not close the MCP server connection", error);
    }
  }
}
