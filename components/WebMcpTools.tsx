"use client";

import { useEffect } from "react";
import {
  agentBusinessProfile,
  agentExpertise,
  agentKeyPages,
} from "@/lib/agent-data";
import type { WebMcpTool } from "@/types/webmcp";

const emptyInputSchema = {
  type: "object",
  properties: {},
  additionalProperties: false,
};

const tools: WebMcpTool[] = [
  {
    name: "tejovik-get-business-profile",
    description: "Return TejoVik's public business name, service areas, contact details, and verified profile links.",
    inputSchema: emptyInputSchema,
    outputSchema: {
      type: "object",
      properties: {
        name: { type: "string" },
        alternateName: { type: "string" },
        url: { type: "string" },
        description: { type: "string" },
        serviceAreas: { type: "array", items: { type: "string" } },
        email: { type: "string" },
        telephone: { type: "string" },
        sameAs: { type: "array", items: { type: "string" } },
      },
      required: ["name", "url", "description"],
    },
    execute: () => agentBusinessProfile,
  },
  {
    name: "tejovik-list-expertise",
    description: "List TejoVik's publicly stated areas of expertise.",
    inputSchema: emptyInputSchema,
    outputSchema: {
      type: "object",
      properties: {
        expertise: { type: "array", items: { type: "string" } },
      },
      required: ["expertise"],
    },
    execute: () => ({ expertise: agentExpertise }),
  },
  {
    name: "tejovik-list-key-pages",
    description: "List TejoVik's public company, services, work, contact, and policy pages.",
    inputSchema: emptyInputSchema,
    outputSchema: {
      type: "object",
      properties: {
        pages: {
          type: "array",
          items: {
            type: "object",
            properties: {
              name: { type: "string" },
              url: { type: "string" },
              description: { type: "string" },
            },
            required: ["name", "url", "description"],
          },
        },
      },
      required: ["pages"],
    },
    execute: () => ({ pages: agentKeyPages }),
  },
];

export default function WebMcpTools() {
  useEffect(() => {
    const controller = new AbortController();
    const modernManager = window.toolManager;

    if (modernManager) {
      for (const tool of tools) {
        void modernManager
          .registerTool(
            {
              name: tool.name,
              naturalLanguageProperties: {
                description: tool.description,
                inputSchema: tool.inputSchema,
                outputSchema: tool.outputSchema,
                annotations: { readOnlyHint: true, consequentialHint: false },
              },
              execute: tool.execute,
            },
            { signal: controller.signal },
          )
          .catch((error: unknown) => {
            if (!controller.signal.aborted) {
              console.error(`Could not register WebMCP tool ${tool.name}`, error);
            }
          });
      }

      return () => controller.abort();
    }

    const legacyManager = navigator.modelContext;
    if (!legacyManager) return;

    for (const tool of tools) {
      try {
        void Promise.resolve(
          legacyManager.registerTool({
            name: tool.name,
            description: tool.description,
            inputSchema: tool.inputSchema,
            execute: tool.execute,
          }),
        ).catch((error: unknown) => {
          console.error(`Could not register WebMCP tool ${tool.name}`, error);
        });
      } catch (error) {
        console.error(`Could not register WebMCP tool ${tool.name}`, error);
      }
    }

    return () => {
      for (const tool of tools) legacyManager.unregisterTool?.(tool.name);
    };
  }, []);

  return null;
}
