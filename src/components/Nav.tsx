import { SITE } from "@/lib/site";
import { GitHubIcon, Logo, NpmIcon } from "./icons";

const LINKS = [
  { href: "#how-it-works", label: "How it works" },
  { href: "#features", label: "Features" },
  { href: "#usage", label: "Usage" },
  { href: "#mcp", label: "MCP" },
];

export function Nav({ version }: { version: string | null }) {
  return (
    <header className="sticky top-0 z-40 border-b border-line/70 bg-bg/80 backdrop-blur-md">
      <nav className="mx-auto flex h-14 max-w-6xl items-center gap-6 px-5">
        <a href="#top" className="flex items-center gap-2 font-semibold tracking-tight text-text">
          <Logo className="size-6" />
          netspy
          {version && (
            <span className="rounded-full border border-line px-2 py-0.5 font-mono text-[11px] font-normal text-dim">
              v{version}
            </span>
          )}
        </a>
        <ul className="hidden items-center gap-5 text-sm text-dim md:flex">
          {LINKS.map((l) => (
            <li key={l.href}>
              <a href={l.href} className="transition-colors hover:text-text">
                {l.label}
              </a>
            </li>
          ))}
        </ul>
        <div className="ml-auto flex items-center gap-1">
          <a
            href={SITE.npm}
            target="_blank"
            rel="noreferrer"
            aria-label="netspy on npm"
            className="rounded-md p-2 text-dim transition-colors hover:bg-white/5 hover:text-text"
          >
            <NpmIcon className="size-[18px]" />
          </a>
          <a
            href={SITE.github}
            target="_blank"
            rel="noreferrer"
            className="flex items-center gap-2 rounded-md p-2 text-sm text-dim transition-colors hover:bg-white/5 hover:text-text"
          >
            <GitHubIcon className="size-[18px]" />
            <span className="hidden sm:inline">GitHub</span>
          </a>
        </div>
      </nav>
    </header>
  );
}
