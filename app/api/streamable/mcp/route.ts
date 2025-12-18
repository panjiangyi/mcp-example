import { NextRequest } from "next/server";
import { McpServer } from "@modelcontextprotocol/sdk/server/mcp.js";
import { WebStandardStreamableHTTPServerTransport } from "@modelcontextprotocol/sdk/server/webStandardStreamableHttp.js";
import { z } from "zod";
import { randomUUID } from "crypto";

// Create MCP server instance
const server = new McpServer({
  name: "streamable-mcp-example",
  version: "1.0.0",
});

// Register a tool that can stream responses
server.registerTool(
  "stream_echo",
  {
    title: "Stream Echo Tool",
    description: "Echoes back the input message with streaming support",
    inputSchema: {
      message: z.string().describe("The message to echo back"),
      chunks: z.number().optional().describe("Number of chunks to stream"),
    },
  },
  async ({ message, chunks = 3 }) => {
    // For streaming, we return the final result
    // The transport layer handles streaming automatically
    const chunkTexts: string[] = [];
    for (let i = 0; i < chunks; i++) {
      chunkTexts.push(`Chunk ${i + 1}/${chunks}: ${message}`);
      // Simulate some processing time
      await new Promise((resolve) => setTimeout(resolve, 100));
    }
    return {
      content: [
        {
          type: "text",
          text: chunkTexts.join("\n"),
        },
      ],
    };
  }
);

// Register a resource
server.registerResource(
  "streamable_example",
  "example://streamable-resource",
  {
    description: "An example resource for Streamable HTTP MCP server",
    mimeType: "text/plain",
  },
  async () => {
    return {
      contents: [
        {
          uri: "example://streamable-resource",
          mimeType: "text/plain",
          text: "This is an example resource from Streamable HTTP MCP server",
        },
      ],
    };
  }
);

// Create transport instance (stateful mode)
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

