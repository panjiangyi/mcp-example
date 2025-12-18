"use client";

export default function Home() {
  // Get current page origin (protocol + hostname + port)
  const protocol = typeof window !== "undefined" && window.location.protocol === "https:" ? "https" : "http";
  const hostname = typeof window !== "undefined" ? window.location.hostname : "mcp-exmaple.top";
  const port = typeof window !== "undefined" && window.location.port ? `:${window.location.port}` : "";
  const fullBaseUrl = `${protocol}://${hostname}${port}`;

  const mcpServers = [
    {
      id: "sse",
      name: "SSE MCP Example",
      description: "Server-Sent Events (SSE) transport protocol for MCP servers. Unidirectional streaming from server to client.",
      endpoint: `${fullBaseUrl}/api/sse`,
      transport: "sse",
      transportDisplay: "SSE",
      badge: "Unidirectional",
      serverKey: "sse-mcp-example",
    },
    {
      id: "streamable",
      name: "Streamable MCP Example",
      description: "Streamable HTTP transport protocol for MCP servers. HTTP-based streaming with bidirectional support.",
      endpoint: `${fullBaseUrl}/api/streamable/mcp`,
      transport: "streamable-http",
      transportDisplay: "Streamable HTTP",
      badge: "Bidirectional",
      serverKey: "streamable-mcp-example",
    },
  ];

  const generateMcpJson = (server: typeof mcpServers[0]) => {
    const config = {
      mcpServers: {
        [server.serverKey]: {
          url: server.endpoint,
          transport: server.transport,
        },
      },
    };
    return JSON.stringify(config, null, 2);
  };

  return (
    <div className="min-h-screen bg-linear-to-br from-zinc-50 via-white to-zinc-50 dark:from-zinc-950 dark:via-black dark:to-zinc-950">
      <main className="container mx-auto px-4 py-12 sm:py-16 lg:py-20 sm:px-6 lg:px-8">
        {/* Header Section */}
        <header className="text-center mb-12 sm:mb-16">
          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-zinc-900 dark:text-zinc-50 mb-4 tracking-tight">
            MCP Server Examples
          </h1>
          <p className="text-lg sm:text-xl text-zinc-600 dark:text-zinc-400 max-w-2xl mx-auto">
            Explore different transport protocols for Model Context Protocol (MCP) servers
          </p>
        </header>

        {/* MCP Server Cards */}
        <section className="grid gap-8 md:grid-cols-2 max-w-5xl mx-auto">
          {mcpServers.map((server) => (
            <article
              key={server.id}
              className="group relative bg-white dark:bg-zinc-900 rounded-2xl border border-zinc-200 dark:border-zinc-800 p-8 shadow-sm hover:shadow-xl transition-all duration-300 hover:border-zinc-300 dark:hover:border-zinc-700 hover:-translate-y-1"
            >
              {/* Badge and Transport */}
              <div className="flex items-center justify-between mb-6">
                <span className="inline-flex items-center px-3 py-1.5 rounded-full text-xs font-semibold bg-blue-100 text-blue-800 dark:bg-blue-900/30 dark:text-blue-300">
                  {server.badge}
                </span>
                <span className="text-xs font-mono text-zinc-500 dark:text-zinc-400 bg-zinc-100 dark:bg-zinc-800 px-2 py-1 rounded">
                  {server.transportDisplay}
                </span>
              </div>

              {/* Title */}
              <h2 className="text-2xl font-semibold text-zinc-900 dark:text-zinc-50 mb-4">
                {server.name}
              </h2>

              {/* Description */}
              <p className="text-zinc-600 dark:text-zinc-400 mb-8 text-base leading-relaxed">
                {server.description}
              </p>

              {/* Endpoint URL */}
              <div className="mt-auto">
                <label className="block text-xs font-medium text-zinc-700 dark:text-zinc-300 mb-3 uppercase tracking-wide">
                  Endpoint URL
                </label>
                <div className="flex items-center gap-2 p-4 bg-zinc-50 dark:bg-zinc-800 rounded-lg border border-zinc-200 dark:border-zinc-700 group-hover:border-blue-300 dark:group-hover:border-blue-700 transition-colors">
                  <code className="flex-1 text-sm font-mono text-zinc-900 dark:text-zinc-100 break-all">
                    {server.endpoint}
                  </code>
                  <button
                    onClick={() => {
                      const mcpJson = generateMcpJson(server);
                      navigator.clipboard.writeText(mcpJson);
                    }}
                    className="shrink-0 p-2 text-zinc-500 hover:text-blue-600 dark:hover:text-blue-400 transition-colors rounded hover:bg-zinc-200 dark:hover:bg-zinc-700"
                    aria-label="Copy MCP server JSON configuration"
                    title="Copy MCP server JSON configuration"
                  >
                    <svg
                      className="w-5 h-5"
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                      xmlns="http://www.w3.org/2000/svg"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M8 16H6a2 2 0 01-2-2V6a2 2 0 012-2h8a2 2 0 012 2v2m-6 12h8a2 2 0 002-2v-8a2 2 0 00-2-2h-8a2 2 0 00-2 2v8a2 2 0 002 2z"
                      />
                    </svg>
                  </button>
                </div>
              </div>
            </article>
          ))}
        </section>

        {/* Footer Section */}
        <footer className="mt-16 text-center">
          <p className="text-sm text-zinc-500 dark:text-zinc-400">
            Model Context Protocol (MCP) Server Examples
          </p>
        </footer>
      </main>
    </div>
  );
}
