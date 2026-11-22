import { cacheLife } from "next/cache";

export const SITE = {
  name: "netspy",
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "https://netspy-js.vercel.app",
  description:
    "See every request your Node.js server makes. Wrap your dev command and watch server-side fetch, http and https calls in a live panel, then let AI agents read them over MCP.",
  github: "https://github.com/mursel05/netspy",
  npm: "https://www.npmjs.com/package/netspy",
  changelog: "https://github.com/mursel05/netspy/blob/main/CHANGELOG.md",
  issues: "https://github.com/mursel05/netspy/issues",
  author: "Mursal Haxverdiyev",
  authorUrl: "https://mursal.dev",
} as const;

/** Latest published version, cached for an hour. Falls back to null if npm is unreachable. */
export async function getLatestVersion(): Promise<string | null> {
  "use cache";
  cacheLife("hours");
  try {
    const res = await fetch("https://registry.npmjs.org/netspy/latest");
    if (!res.ok) return null;
    const data: unknown = await res.json();
    if (data && typeof data === "object" && "version" in data && typeof data.version === "string") {
      return data.version;
    }
    return null;
  } catch {
    return null;
  }
}
