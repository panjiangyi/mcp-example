import { NextRequest } from "next/server";
import { McpServer } from "@modelcontextprotocol/sdk/server/mcp.js";
import { WebStandardStreamableHTTPServerTransport } from "@modelcontextprotocol/sdk/server/webStandardStreamableHttp.js";
import { z } from "zod";
import { randomUUID } from "crypto";

// Create MCP server instance
const server = new McpServer({
  name: "sse-mcp-example",
  version: "1.0.0",
});

// Register a simple tool
server.registerTool(
  "echo",
  {
    title: "Echo Tool",
    description: "Echoes back the input message",
    inputSchema: {
      message: z.string().describe("The message to echo back"),
    },
  },
  async ({ message }) => {
    return {
      content: [
        {
          type: "text",
          text: `Echo: ${message}`,
        },
      ],
    };
  }
);

// Register a resource
server.registerResource(
  "example",
  "example://resource",
  {
    description: "An example resource for SSE MCP server",
    mimeType: "text/plain",
  },
  async () => {
    return {
      contents: [
        {
          uri: "example://resource",
          mimeType: "text/plain",
          text: "This is an example resource from SSE MCP server",
        },
      ],
    };
  }
);

// Create transport instance (stateful mode for SSE)
const transport = new WebStandardStreamableHTTPServerTransport({
  sessionIdGenerator: () => randomUUID(),
});

// Connect server to transport
await server.connect(transport);

export async function GET(req: NextRequest) {
  const response = await transport.handleRequest(req);
  return response;
}

export async function POST(req: NextRequest) {
  const body = await req.json().catch(() => undefined);
  const response = await transport.handleRequest(req, { parsedBody: body });
  return response;
}

export async function DELETE(req: NextRequest) {
  const response = await transport.handleRequest(req);
  return response;
}

