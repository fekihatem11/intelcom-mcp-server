import { McpServer } from "@modelcontextprotocol/sdk/server/mcp.js";
import { StdioServerTransport } from "@modelcontextprotocol/sdk/server/stdio.js";
import { z } from "zod";
import { fetchTracking } from "./api.js";
import { formatStatus, formatHistory } from "./formatter.js";
import { validateTrackingId } from "./validators.js";

const server = new McpServer({
  name: "intelcom-tracking",
  version: "1.0.0",
});

server.registerTool(
  "track_package",
  {
    description:
      "Get the current delivery status of an Intelcom package by tracking number. Returns status, ETA, driver name, location, and delivery flags as human-readable text. Use this when the user asks where their package is or wants a status update.",
    inputSchema: {
      tracking_id: z
        .string()
        .describe("Intelcom tracking number (e.g. CRIN25122616208825)"),
      lang: z
        .enum(["en", "fr"])
        .default("en")
        .describe("Response language: 'en' for English, 'fr' for French"),
    },
  },
  async ({ tracking_id, lang }) => {
    const validation = validateTrackingId(tracking_id);
    if (!validation.valid) {
      return {
        content: [
          {
            type: "text" as const,
            text: `Invalid tracking ID "${tracking_id}": ${validation.error}`,
          },
        ],
        isError: true,
      };
    }

    try {
      const response = await fetchTracking(tracking_id.trim().toUpperCase());

      if (!response.success || response.data.code === "not_found") {
        return {
          content: [
            {
              type: "text" as const,
              text: `Package not found: ${tracking_id}. Please verify the tracking number and try again.`,
            },
          ],
          isError: true,
        };
      }

      if (!response.data.result) {
        return {
          content: [
            {
              type: "text" as const,
              text: `No tracking data available for ${tracking_id}.`,
            },
          ],
          isError: true,
        };
      }

      const text = formatStatus(response.data.result, lang);
      return { content: [{ type: "text" as const, text }] };
    } catch (err) {
      const message = err instanceof Error ? err.message : String(err);
      return {
        content: [{ type: "text" as const, text: message }],
        isError: true,
      };
    }
  }
);

server.registerTool(
  "get_tracking_history",
  {
    description:
      "Get the full tracking history of an Intelcom package. Returns a chronological list of all tracking events with timestamps, locations, and status descriptions. Use this when the user wants to see all tracking events or the journey of their package.",
    inputSchema: {
      tracking_id: z
        .string()
        .describe("Intelcom tracking number (e.g. CRIN25122616208825)"),
      lang: z
        .enum(["en", "fr"])
        .default("en")
        .describe("Response language: 'en' for English, 'fr' for French"),
    },
  },
  async ({ tracking_id, lang }) => {
    const validation = validateTrackingId(tracking_id);
    if (!validation.valid) {
      return {
        content: [
          {
            type: "text" as const,
            text: `Invalid tracking ID "${tracking_id}": ${validation.error}`,
          },
        ],
        isError: true,
      };
    }

    try {
      const response = await fetchTracking(tracking_id.trim().toUpperCase());

      if (!response.success || response.data.code === "not_found") {
        return {
          content: [
            {
              type: "text" as const,
              text: `Package not found: ${tracking_id}. Please verify the tracking number and try again.`,
            },
          ],
          isError: true,
        };
      }

      if (!response.data.result) {
        return {
          content: [
            {
              type: "text" as const,
              text: `No tracking data available for ${tracking_id}.`,
            },
          ],
          isError: true,
        };
      }

      const text = formatHistory(response.data.result, lang);
      return { content: [{ type: "text" as const, text }] };
    } catch (err) {
      const message = err instanceof Error ? err.message : String(err);
      return {
        content: [{ type: "text" as const, text: message }],
        isError: true,
      };
    }
  }
);

async function main() {
  const transport = new StdioServerTransport();
  await server.connect(transport);
  console.error("Intelcom MCP server running on stdio");
}

main().catch((err) => {
  console.error("Fatal error:", err);
  process.exit(1);
});
