import { Server } from "@modelcontextprotocol/sdk/server/index.js";
import { StdioServerTransport } from "@modelcontextprotocol/sdk/server/stdio.js";
import {
  CallToolRequestSchema,
  ListToolsRequestSchema,
} from "@modelcontextprotocol/sdk/types.js";
import { zodToJsonSchema } from "zod-to-json-schema";

import {
  searchPropertiesSchema,
  searchPropertiesHandler,
} from "./tools/search.js";
import {
  getPropertyDetailsSchema,
  getPropertyDetailsHandler,
} from "./tools/details.js";
import {
  filterByBudgetSchema,
  filterByBudgetHandler,
} from "./tools/filter.js";
import {
  getMarketStatsSchema,
  getMarketStatsHandler,
} from "./tools/market.js";
import {
  getNeighborhoodInfoSchema,
  getNeighborhoodInfoHandler,
} from "./tools/neighborhood.js";

import { initDb } from "./database.js";

import fs from "fs";
import path from "path";

const server = new Server(
  { name: "real-estate-pakistan", version: "1.0.0" },
  { capabilities: { tools: { listChanged: true } } }
);


// File logging for debugging startup
const LOG_FILE = "e:/Projects/real-estate-mcp/debug.log";
function debugLog(message: string) {
  const timestamp = new Date().toISOString();
  fs.appendFileSync(LOG_FILE, `[${timestamp}] ${message}\n`);
}

debugLog("Server initializing...");

// ── List tools ────────────────────────────────────────────────────────

server.setRequestHandler(ListToolsRequestSchema, async () => {
  debugLog("Received ListToolsRequest");
  const response = {
    tools: [
      {
        name: "search_properties",
        description:
          "Search Pakistan real estate listings by city, area, and property type.",
        inputSchema: {
          type: "object",
          properties: {
            city: {
              type: "string",
              enum: ["Lahore", "Karachi", "Islamabad", "Rawalpindi"],
              description: "City to search in",
            },
            area: {
              type: "string",
              description: "Specific area or neighbourhood e.g. DHA Phase 6, Gulberg, Clifton",
            },
            type: {
              type: "string",
              enum: ["house", "apartment", "plot"],
              description: "Type of property",
            },
          },
          required: ["city"],
        },
      },
      {
        name: "get_property_details",
        description: "Get full details of a specific property by its ID.",
        inputSchema: {
          type: "object",
          properties: {
            property_id: {
              type: "number",
              description: "The ID of the property to fetch",
            },
          },
          required: ["property_id"],
        },
      },
      {
        name: "filter_by_budget",
        description: "Find properties in a city within a given price range in PKR.",
        inputSchema: {
          type: "object",
          properties: {
            city: {
              type: "string",
              enum: ["Lahore", "Karachi", "Islamabad", "Rawalpindi"],
              description: "City to filter in",
            },
            min_price: {
              type: "number",
              description: "Minimum price in PKR",
            },
            max_price: {
              type: "number",
              description: "Maximum price in PKR",
            },
          },
          required: ["city", "min_price", "max_price"],
        },
      },
      {
        name: "get_market_stats",
        description: "Get real estate market statistics for a city — average prices, total listings, price range.",
        inputSchema: {
          type: "object",
          properties: {
            city: {
              type: "string",
              enum: ["Lahore", "Karachi", "Islamabad", "Rawalpindi"],
              description: "City to get market statistics for",
            },
          },
          required: ["city"],
        },
      },
      {
        name: "get_neighborhood_info",
        description: "Get detailed info about a specific neighbourhood or list all neighbourhoods in a city.",
        inputSchema: {
          type: "object",
          properties: {
            city: {
              type: "string",
              enum: ["Lahore", "Karachi", "Islamabad", "Rawalpindi"],
              description: "City to get neighbourhood information for",
            },
            neighborhood_name: {
              type: "string",
              description: "Specific neighbourhood name to get detailed info for",
            },
          },
          required: ["city"],
        },
      },
    ],
  };
  debugLog(`Returning ${response.tools.length} tools`);
  return response;
});


// ── Call tools ────────────────────────────────────────────────────────

server.setRequestHandler(CallToolRequestSchema, async (request) => {
  const { name, arguments: args } = request.params;
  debugLog(`Received CallToolRequest: ${name}`);

  try {
    let result: string;
    // ... rest of logic ...

    switch (name) {
      case "search_properties":
        result = await searchPropertiesHandler(
          searchPropertiesSchema.parse(args)
        );
        break;
      case "get_property_details":
        result = await getPropertyDetailsHandler(
          getPropertyDetailsSchema.parse(args)
        );
        break;
      case "filter_by_budget":
        result = await filterByBudgetHandler(
          filterByBudgetSchema.parse(args)
        );
        break;
      case "get_market_stats":
        result = await getMarketStatsHandler(
          getMarketStatsSchema.parse(args)
        );
        break;
      case "get_neighborhood_info":
        result = await getNeighborhoodInfoHandler(
          getNeighborhoodInfoSchema.parse(args)
        );
        break;
      default:
        throw new Error(`Unknown tool: ${name}`);
    }

    return {
      content: [{ type: "text", text: result }],
    };
  } catch (error) {
    return {
      content: [
        {
          type: "text",
          text: `Error: ${error instanceof Error ? error.message : String(error)}`,
        },
      ],
      isError: true,
    };
  }
});

// ── Start ─────────────────────────────────────────────────────────────

async function main() {
  try {
    debugLog("Starting main...");
    const transport = new StdioServerTransport();
    await server.connect(transport);
    debugLog("Server connected to Stdio transport.");

    debugLog("Initializing database...");
    initDb();
    debugLog("Database initialized successfully.");

    console.error("Real Estate Pakistan MCP server running...");
  } catch (error) {
    debugLog(`CRITICAL STARTUP ERROR: ${error}`);
    if (error instanceof Error) {
      debugLog(`Stack: ${error.stack}`);
    }
  }
}

main();