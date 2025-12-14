import { McpServer } from "@modelcontextprotocol/sdk/server/mcp.js";
import TurndownService from "turndown";

import { createrndevClient } from "@rndev/sdk";

const addr = process.env.rndev_API_ADDR;
const apiKey = process.env.rndev_API_KEY;

export const rndevClient = createrndevClient({
  baseUrl: `${addr}/api/v1`,
  headers: {
    "Content-Type": "application/json",
    authorization: `Bearer ${apiKey}`,
  },
});

export const mcpServer = new McpServer({
  name: "rndev",
  version: "0.23.0",
});

export const turndownService = new TurndownService();
