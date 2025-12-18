import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "MCP Server Examples - SSE, Streamable HTTP, and WebSocket",
  description: "Explore MCP (Model Context Protocol) server examples with SSE, Streamable HTTP, and WebSocket endpoints. Learn about different transport protocols for MCP servers.",
  keywords: ["MCP", "Model Context Protocol", "SSE", "Server-Sent Events", "WebSocket", "Streamable HTTP", "MCP Server"],
  openGraph: {
    title: "MCP Server Examples",
    description: "Explore MCP server examples with different transport protocols",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased`}
      >
        {children}
      </body>
    </html>
  );
}
