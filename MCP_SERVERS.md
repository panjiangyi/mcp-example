# MCP Server Examples Documentation

This project demonstrates three different Model Context Protocol (MCP) server implementations using different transport protocols. Each server showcases how to build MCP-compatible endpoints using the official `@modelcontextprotocol/sdk` package.

## Overview

The project includes three MCP server examples:

1. **SSE MCP Server** - Server-Sent Events transport (unidirectional streaming)
2. **Streamable HTTP MCP Server** - Streamable HTTP transport (bidirectional streaming)
3. **WebSocket MCP Server** - WebSocket-style transport (full-duplex communication)

All servers are built using Next.js API routes and the official MCP SDK, making them compatible with any MCP client.

## Architecture

### Technology Stack

- **Framework**: Next.js 16 (App Router)
- **MCP SDK**: `@modelcontextprotocol/sdk` (v1.25.1)
- **Transport Layer**: `WebStandardStreamableHTTPServerTransport`
- **Schema Validation**: Zod
- **Language**: TypeScript

### Project Structure

```
app/
├── api/
│   ├── sse/
│   │   └── route.ts          # SSE MCP Server
│   ├── streamable/
│   │   └── route.ts          # Streamable HTTP MCP Server
│   └── websocket/
│       └── route.ts          # WebSocket MCP Server
├── page.tsx                  # Landing page
└── layout.tsx               # Root layout
```

## Server Details

### 1. SSE MCP Server

**Endpoint**: `/api/sse/mcp`

**Transport Protocol**: Server-Sent Events (SSE)

**Characteristics**:
- Unidirectional streaming from server to client
- Uses GET requests for establishing SSE connections
- POST requests for sending messages to the server
- Stateful session management with session IDs

**Registered Tools**:
- `echo` - Echoes back the input message
  - Input: `message` (string) - The message to echo back
  - Output: Text content with the echoed message

**Registered Resources**:
- `example://resource` - Example resource for SSE MCP server
  - MIME Type: `text/plain`
  - Returns a simple text resource

**Usage Example**:
```bash
# GET request to establish SSE connection
curl http://localhost:3000/api/sse/mcp

# POST request to send a tool call
curl -X POST http://localhost:3000/api/sse/mcp \
  -H "Content-Type: application/json" \
  -H "mcp-session-id: <session-id>" \
  -d '{
    "jsonrpc": "2.0",
    "id": 1,
    "method": "tools/call",
    "params": {
      "name": "echo",
      "arguments": {
        "message": "Hello from SSE!"
      }
    }
  }'
```

### 2. Streamable HTTP MCP Server

**Endpoint**: `/api/streamable/mcp`

**Transport Protocol**: Streamable HTTP

**Characteristics**:
- Bidirectional streaming support
- HTTP-based streaming with SSE for server-to-client communication
- Supports GET, POST, and DELETE methods
- Stateful session management
- Can handle both streaming and non-streaming responses

**Registered Tools**:
- `stream_echo` - Echoes back the input message with chunked processing
  - Input:
    - `message` (string) - The message to echo back
    - `chunks` (number, optional) - Number of chunks to process (default: 3)
  - Output: Text content with all processed chunks

**Registered Resources**:
- `example://streamable-resource` - Example resource for Streamable HTTP MCP server
  - MIME Type: `text/plain`
  - Returns a simple text resource

**Usage Example**:
```bash
# GET request to establish SSE stream
curl http://localhost:3000/api/streamable/mcp

# POST request to call streaming tool
curl -X POST http://localhost:3000/api/streamable/mcp \
  -H "Content-Type: application/json" \
  -H "mcp-session-id: <session-id>" \
  -d '{
    "jsonrpc": "2.0",
    "id": 1,
    "method": "tools/call",
    "params": {
      "name": "stream_echo",
      "arguments": {
        "message": "Hello Streamable!",
        "chunks": 5
      }
    }
  }'

# DELETE request to close session
curl -X DELETE http://localhost:3000/api/streamable/mcp \
  -H "mcp-session-id: <session-id>"
```

### 3. WebSocket MCP Server

**Endpoint**: `/api/websocket/mcp`

**Transport Protocol**: Streamable HTTP (WebSocket-style)

**Characteristics**:
- Full-duplex bidirectional communication
- WebSocket-like behavior using Streamable HTTP transport
- Supports real-time message exchange
- Stateful session management
- Optimized for interactive, real-time applications

**Registered Tools**:
- `websocket_echo` - Echoes back the input message with optional streaming
  - Input:
    - `message` (string) - The message to echo back
    - `stream` (boolean, optional) - Whether to process as stream (default: true)
  - Output: Text content with the processed message

**Registered Resources**:
- `example://websocket-resource` - Example resource for WebSocket MCP server
  - MIME Type: `text/plain`
  - Returns a simple text resource

**Usage Example**:
```bash
# GET request to establish connection
curl http://localhost:3000/api/websocket/mcp

# POST request for full-duplex communication
curl -X POST http://localhost:3000/api/websocket/mcp \
  -H "Content-Type: application/json" \
  -H "mcp-session-id: <session-id>" \
  -d '{
    "jsonrpc": "2.0",
    "id": 1,
    "method": "tools/call",
    "params": {
      "name": "websocket_echo",
      "arguments": {
        "message": "Hello WebSocket!",
        "stream": true
      }
    }
  }'
```

## MCP Protocol Methods

All servers support the standard MCP protocol methods:

### Initialization
```json
{
  "jsonrpc": "2.0",
  "id": 1,
  "method": "initialize",
  "params": {
    "protocolVersion": "2024-11-05",
    "capabilities": {},
    "clientInfo": {
      "name": "example-client",
      "version": "1.0.0"
    }
  }
}
```

### List Tools
```json
{
  "jsonrpc": "2.0",
  "id": 2,
  "method": "tools/list"
}
```

### Call Tool
```json
{
  "jsonrpc": "2.0",
  "id": 3,
  "method": "tools/call",
  "params": {
    "name": "echo",
    "arguments": {
      "message": "Hello, MCP!"
    }
  }
}
```

### List Resources
```json
{
  "jsonrpc": "2.0",
  "id": 4,
  "method": "resources/list"
}
```

### Read Resource
```json
{
  "jsonrpc": "2.0",
  "id": 5,
  "method": "resources/read",
  "params": {
    "uri": "example://resource"
  }
}
```

## Session Management

All servers use stateful session management:

1. **Session ID Generation**: Each server generates a unique session ID using `crypto.randomUUID()`
2. **Session Header**: Clients must include the `mcp-session-id` header in subsequent requests
3. **Session Lifecycle**:
   - Session is created on first request (initialization)
   - Session ID is returned in response headers
   - Session persists across multiple requests
   - Session can be closed with DELETE request

## Transport Comparison

| Feature | SSE | Streamable HTTP | WebSocket |
|---------|-----|-----------------|-----------|
| **Direction** | Unidirectional | Bidirectional | Full-Duplex |
| **Streaming** | Server → Client | Both directions | Both directions |
| **Connection** | Long-lived GET | Long-lived GET | Long-lived GET |
| **Message Send** | POST requests | POST requests | POST requests |
| **Use Case** | Notifications, Updates | General purpose | Real-time interactive |

## Development

### Prerequisites

- Node.js 18+
- npm or yarn

### Installation

```bash
npm install
```

### Running the Development Server

```bash
npm run dev
```

The servers will be available at:
- SSE: `http://localhost:3000/api/sse/mcp`
- Streamable: `http://localhost:3000/api/streamable/mcp`
- WebSocket: `http://localhost:3000/api/websocket/mcp`

### Building for Production

```bash
npm run build
npm start
```

## Testing with MCP Clients

### Using Cursor IDE

To connect these MCP servers in Cursor IDE:

1. **Start the development server**:
   ```bash
   npm run dev
   ```

2. **Add the MCP configuration** to Cursor's settings:
   - Open Cursor Settings
   - Navigate to MCP/Extensions settings
   - Add the path to `mcp.json` file or copy the configuration:

   The `mcp.json` file in this project contains:
   ```json
   {
     "mcpServers": {
      "sse-mcp-example": {
        "url": "http://localhost:3000/api/sse/mcp",
        "transport": "sse"
      },
      "streamable-mcp-example": {
        "url": "http://localhost:3000/api/streamable/mcp",
        "transport": "streamable-http"
      },
      "websocket-mcp-example": {
        "url": "http://localhost:3000/api/websocket/mcp",
        "transport": "streamable-http"
      }
     }
   }
   ```

3. **Restart Cursor** to load the MCP servers

4. **Verify connection**: The servers should appear in Cursor's MCP panel

### Using Claude Desktop

You can configure these servers in Claude Desktop's MCP settings:

```json
{
  "mcpServers": {
    "sse-example": {
      "url": "http://localhost:3000/api/sse/mcp"
    },
    "streamable-example": {
      "url": "http://localhost:3000/api/streamable/mcp"
    },
    "websocket-example": {
      "url": "http://localhost:3000/api/websocket/mcp"
    }
  }
}
```

### Using MCP Inspector

You can test the servers using the MCP Inspector tool or any MCP-compatible client.

## Implementation Details

### Server Initialization

Each server follows this pattern:

1. Create `McpServer` instance with server metadata
2. Register tools using `server.registerTool()`
3. Register resources using `server.registerResource()`
4. Create transport instance with session ID generator
5. Connect server to transport
6. Export HTTP handlers (GET, POST, DELETE)

### Tool Registration

Tools are registered with:
- Name identifier
- Configuration object (title, description, inputSchema)
- Handler function that returns `CallToolResult`

### Resource Registration

Resources are registered with:
- Resource name
- URI or URI template
- Metadata (description, mimeType)
- Read callback function

## Best Practices

1. **Error Handling**: Always handle errors in tool and resource callbacks
2. **Validation**: Use Zod schemas for input validation
3. **Session Management**: Properly manage session lifecycle
4. **Resource Cleanup**: Close sessions when done
5. **Type Safety**: Use TypeScript for type safety

## Limitations

- Streaming tools currently return complete results rather than true streaming
- WebSocket transport uses Streamable HTTP under the hood (not native WebSocket)
- Session state is in-memory (not persisted across server restarts)

## Future Enhancements

- [ ] True async generator support for streaming tools
- [ ] Native WebSocket transport implementation
- [ ] Persistent session storage
- [ ] Authentication and authorization
- [ ] Rate limiting
- [ ] Metrics and monitoring

## Resources

- [MCP Specification](https://modelcontextprotocol.io)
- [MCP SDK Documentation](https://github.com/modelcontextprotocol/typescript-sdk)
- [Next.js Documentation](https://nextjs.org/docs)

## License

This is an example project for educational purposes.

