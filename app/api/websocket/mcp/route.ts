import { NextRequest } from "next/server";
import { McpServer } from "@modelcontextprotocol/sdk/server/mcp.js";
import { WebStandardStreamableHTTPServerTransport } from "@modelcontextprotocol/sdk/server/webStandardStreamableHttp.js";
import { z } from "zod";
import { randomUUID } from "crypto";

// Create MCP server instance
const server = new McpServer({
  name: "websocket-mcp-example",
  version: "1.0.0",
});

// Register a tool with full-duplex support
server.registerTool(
  "websocket_echo",
  {
    title: "WebSocket Echo Tool",
    description: "Echoes back the input message with WebSocket-style full-duplex communication",
    inputSchema: {
      message: z.string().describe("The message to echo back"),
      stream: z.boolean().optional().describe("Whether to stream the response"),
    },
  },
  async ({ message, stream = true }) => {
    if (stream) {
      const words = message.split(" ");
      // For streaming, we return the final result
      // The transport layer handles streaming automatically
      return {
        content: [
          {
            type: "text",
            text: words.join(" "),
          },
        ],
      };
    } else {
      return {
        content: [
          {
            type: "text",
            text: `WebSocket Echo: ${message}`,
          },
        ],
      };
    }
  }
);

// Register a resource
server.registerResource(
  "websocket_example",
  "example://websocket-resource",
  {
    description: "An example resource for WebSocket MCP server",
    mimeType: "text/plain",
  },
  async () => {
    return {
      contents: [
        {
          uri: "example://websocket-resource",
          mimeType: "text/plain",
          text: "This is an example resource from WebSocket MCP server",
        },
      ],
    };
  }
);

// Create transport instance (stateful mode for WebSocket-like behavior)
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

