import type { Metadata, Viewport } from "next";
import { GeistMono } from "geist/font/mono";
import { GeistSans } from "geist/font/sans";
import { SmoothScroll } from "@/components/SmoothScroll";
import { SITE } from "@/lib/site";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL(SITE.url),
  title: {
    default: "netspy: see every request your Node.js server makes",
    template: "%s · netspy",
  },
  description: SITE.description,
  keywords: [
    "netspy",
    "node.js",
    "network inspector",
    "server-side fetch",
    "next.js",
    "debugging",
    "devtools",
    "mcp",
    "model context protocol",
  ],
  authors: [{ name: SITE.author, url: SITE.authorUrl }],
  openGraph: {
    type: "website",
    url: SITE.url,
    siteName: "netspy",
    title: "netspy: see every request your Node.js server makes",
    description: SITE.description,
  },
  twitter: {
    card: "summary_large_image",
    title: "netspy: see every request your Node.js server makes",
    description: SITE.description,
  },
  alternates: { canonical: "/" },
};

export const viewport: Viewport = {
  themeColor: "#0f1114",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className={`${GeistSans.variable} ${GeistMono.variable}`}>
      <body className="min-h-dvh">
        <SmoothScroll />
        {children}
      </body>
    </html>
  );
}
