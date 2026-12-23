export type JsonSchema = Record<string, unknown>;

export type WebMcpTool = {
  name: string;
  description: string;
  inputSchema: JsonSchema;
  outputSchema: JsonSchema;
  execute: (input?: Record<string, unknown>) => unknown | Promise<unknown>;
};

declare global {
  interface Window {
    toolManager?: {
      registerTool(
        tool: Pick<WebMcpTool, "name" | "execute"> & {
          naturalLanguageProperties: {
            description: string;
            inputSchema: JsonSchema;
            outputSchema: JsonSchema;
            annotations: {
              readOnlyHint: boolean;
              consequentialHint: boolean;
            };
          };
          execute: WebMcpTool["execute"];
        },
        options?: { signal?: AbortSignal },
      ): Promise<void>;
    };
  }

  interface Navigator {
    modelContext?: {
      registerTool(
        tool: Pick<WebMcpTool, "name" | "description" | "inputSchema" | "execute">,
      ): void | Promise<void>;
      unregisterTool?(name: string): void;
    };
  }
}
