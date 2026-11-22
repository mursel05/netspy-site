import {
  ArrowRight,
  Bot,
  EyeOff,
  Filter,
  Layers,
  Lock,
  MousePointerClick,
  Plug,
  Radio,
  Terminal,
  Zap,
} from "lucide-react";
import { CodeBlock } from "@/components/CodeBlock";
import { CopyButton } from "@/components/CopyButton";
import { HeroIntro } from "@/components/HeroIntro";
import { GitHubIcon, Logo, NpmIcon } from "@/components/icons";
import { Nav } from "@/components/Nav";
import { PanelDemo } from "@/components/PanelDemo";
import { Reveal } from "@/components/Reveal";
import { SITE, getLatestVersion } from "@/lib/site";

const INSTALL = "npx netspy npm run dev";

const STEPS = [
  {
    icon: Terminal,
    title: "Wrap your dev command",
    body: "Put netspy in front of the command you already run. Next.js, Remix, Express, or any Node 18+ process.",
    code: "netspy npm run dev",
  },
  {
    icon: Plug,
    title: "Requests are intercepted",
    body: "netspy preloads a small hook with --require that patches the global fetch and the http/https modules. No framework plugins and no code changes.",
    code: "NODE_OPTIONS=--require …/intercept.cjs",
  },
  {
    icon: Radio,
    title: "Watch them live",
    body: "Every server-side request shows up in a DevTools-style panel at 127.0.0.1:4000 as it happens: method, URL, status, duration.",
    code: "http://127.0.0.1:4000",
  },
];

const FEATURES = [
  {
    icon: Zap,
    title: "fetch, http and https",
    body: "Captures the global fetch (undici) and the classic http/https modules, so axios, got and SDKs built on them show up too.",
  },
  {
    icon: Layers,
    title: "Works with any framework",
    body: "SSR data fetching, React Server Components, route handlers, startup code. Nothing framework-specific is patched.",
  },
  {
    icon: MousePointerClick,
    title: "Request details",
    body: "Click a row to see request and response headers, the request body, timing and errors such as ECONNREFUSED.",
  },
  {
    icon: Filter,
    title: "Filter and clear",
    body: "Narrow the list by URL, clear the log in every open tab, and keep up to 1,000 requests per session.",
  },
  {
    icon: Bot,
    title: "MCP for AI agents",
    body: "netspy mcp lets Claude, Cursor or VS Code answer \"why is this request failing?\" from your real traffic.",
  },
  {
    icon: Lock,
    title: "Local and private",
    body: "The panel listens on 127.0.0.1 only and rejects foreign Host headers. Nothing leaves your machine.",
  },
];

const OPTIONS = [
  ["-p, --port <n>", "Panel port (default 4000). If it's taken, the next free port is used."],
  ["--no-open", "Don't open the panel in your browser."],
  ["-h, --help", "Show help."],
  ["-v, --version", "Show the version."],
];

const TOOLS = [
  ["get_requests", "List captured requests, filtered by method, status (404, \"5xx\", \"error\", \"pending\"), URL or time range."],
  ["get_failed_requests", "HTTP errors (status ≥ 400) and network errors, with error messages and a failure type."],
  ["get_slow_requests", "Completed requests at or above a threshold (default 1000 ms), slowest first."],
  ["get_request_details", "One request by id: timing, status, error, redacted headers, body metadata."],
  ["analyze_network_activity", "Totals, failure rate, status and host distribution, p50/p95 latency, slowest and most repeated endpoints."],
];

const PROMPTS = [
  "Why is my API request failing?",
  "Show me all requests returning 500 errors.",
  "Which endpoints respond slower than 500 ms?",
  "Do you see duplicate calls I could dedupe?",
];

const MCP_JSON = `{
  "mcpServers": {
    "netspy": {
      "command": "npx",
      "args": ["-y", "netspy", "mcp"]
    }
  }
}`;

function SectionHeading({ eyebrow, title, body }: { eyebrow: string; title: string; body?: string }) {
  return (
    <Reveal className="mx-auto mb-12 max-w-2xl text-center">
      <p className="mb-3 font-mono text-xs uppercase tracking-[0.2em] text-accent">{eyebrow}</p>
      <h2 className="text-3xl font-semibold tracking-tight text-white sm:text-4xl">{title}</h2>
      {body && <p className="mt-4 text-pretty text-dim">{body}</p>}
    </Reveal>
  );
}

export default async function Home() {
  const version = await getLatestVersion();

  return (
    <>
      <Nav version={version} />

      <main id="top">
        {/* Hero */}
        <section className="relative overflow-hidden">
          <div className="bg-grid pointer-events-none absolute inset-0" aria-hidden />
          <div
            className="pointer-events-none absolute left-1/2 top-[-220px] h-[480px] w-[900px] -translate-x-1/2 rounded-full bg-accent/15 blur-[120px]"
            aria-hidden
          />
          <HeroIntro className="relative mx-auto max-w-6xl px-5 pb-24 pt-20 sm:pt-28">
            <div className="mx-auto max-w-3xl text-center">
              <a
                data-hero
                href={SITE.changelog}
                target="_blank"
                rel="noreferrer"
                className="mb-7 inline-flex items-center gap-2 rounded-full border border-line bg-surface/80 px-3 py-1 text-xs text-dim transition-colors hover:border-accent/60 hover:text-text"
              >
                <span className="size-1.5 rounded-full bg-ok" />
                {version ? `v${version} is out` : "Now stable"}: see what&apos;s new
                <ArrowRight className="size-3" />
              </a>
              <h1
                data-hero
                className="text-balance text-4xl font-semibold tracking-tight text-white sm:text-6xl"
              >
                See every request your <span className="text-accent">Node.js server</span> makes
              </h1>
              <p data-hero className="mx-auto mt-6 max-w-2xl text-pretty text-lg text-dim">
                Server-side requests never reach your browser&apos;s Network tab. netspy wraps your
                dev command and shows them in a live, DevTools-style panel.
              </p>

              <div data-hero className="mt-9 flex flex-col items-center justify-center gap-3 sm:flex-row">
                <div className="flex items-center gap-2 rounded-lg border border-line bg-surface py-1 pl-4 pr-1 font-mono text-sm">
                  <span className="select-none text-dim">$</span>
                  <span className="text-text">{INSTALL}</span>
                  <CopyButton text={INSTALL} />
                </div>
                <a
                  href={SITE.github}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex h-10 items-center gap-2 rounded-lg bg-white px-4 text-sm font-medium text-bg transition-colors hover:bg-white/85"
                >
                  <GitHubIcon /> Star on GitHub
                </a>
              </div>
              <p data-hero className="mt-4 text-xs text-dim">
                Free and open source · MIT · Node 18+ · macOS, Linux, Windows
              </p>
            </div>

            <div data-hero-panel className="mx-auto mt-16 max-w-4xl">
              <PanelDemo />
              <p className="mt-3 text-center text-xs text-dim">
                Interactive preview with sample data. Try the filter.
              </p>
            </div>
          </HeroIntro>
        </section>

        {/* How it works */}
        <section id="how-it-works" className="scroll-mt-20 border-t border-line/60 py-24">
          <div className="mx-auto max-w-6xl px-5">
            <SectionHeading
              eyebrow="How it works"
              title="One command, no setup"
              body="No SDK to install in your app and no config file. netspy runs your command with a preloaded hook and serves the panel next to it."
            />
            <Reveal stagger as="ul" className="grid gap-5 md:grid-cols-3">
              {STEPS.map((s, i) => (
                <li key={s.title} className="rounded-xl border border-line bg-surface/60 p-6">
                  <div className="mb-5 flex items-center gap-3">
                    <span className="flex size-9 items-center justify-center rounded-lg border border-line bg-panel text-accent">
                      <s.icon className="size-4" />
                    </span>
                    <span className="font-mono text-xs text-dim">0{i + 1}</span>
                  </div>
                  <h3 className="mb-2 font-medium text-white">{s.title}</h3>
                  <p className="mb-5 text-sm leading-relaxed text-dim">{s.body}</p>
                  <code className="block truncate rounded-md border border-line bg-panel px-3 py-2 font-mono text-xs text-text">
                    {s.code}
                  </code>
                </li>
              ))}
            </Reveal>
          </div>
        </section>

        {/* Features */}
        <section id="features" className="scroll-mt-20 border-t border-line/60 py-24">
          <div className="mx-auto max-w-6xl px-5">
            <SectionHeading
              eyebrow="Features"
              title="The Network tab, for your server"
              body="Debug SSR data fetching, third-party APIs and internal services without sprinkling console.log everywhere."
            />
            <Reveal stagger as="ul" className="grid gap-px overflow-hidden rounded-xl border border-line bg-line sm:grid-cols-2 lg:grid-cols-3">
              {FEATURES.map((f) => (
                <li key={f.title} className="bg-bg p-7 transition-colors hover:bg-surface/70">
                  <f.icon className="mb-4 size-5 text-accent" />
                  <h3 className="mb-2 font-medium text-white">{f.title}</h3>
                  <p className="text-sm leading-relaxed text-dim">{f.body}</p>
                </li>
              ))}
            </Reveal>
          </div>
        </section>

        {/* Usage */}
        <section id="usage" className="scroll-mt-20 border-t border-line/60 py-24">
          <div className="mx-auto grid max-w-6xl gap-12 px-5 lg:grid-cols-2">
            <Reveal className="min-w-0">
              <p className="mb-3 font-mono text-xs uppercase tracking-[0.2em] text-accent">Usage</p>
              <h2 className="text-3xl font-semibold tracking-tight text-white sm:text-4xl">
                Install once, wrap anything
              </h2>
              <p className="mt-4 text-dim">
                Run it with npx or install it globally. netspy only reads its own options{" "}
                <em className="text-text not-italic">before</em> the command, so everything after it
                reaches your command unchanged. Its exit code is your command&apos;s exit code.
              </p>
              <div className="mt-8 overflow-hidden rounded-lg border border-line">
                <table className="w-full text-left text-sm">
                  <tbody>
                    {OPTIONS.map(([flag, desc]) => (
                      <tr key={flag} className="border-b border-line last:border-0">
                        <td className="whitespace-nowrap bg-surface px-4 py-3 font-mono text-xs text-accent">
                          {flag}
                        </td>
                        <td className="px-4 py-3 text-dim">{desc}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </Reveal>
            <Reveal className="min-w-0 space-y-4">
              <CodeBlock label="install" prompt code="npm install -g netspy" />
              <CodeBlock
                label="examples"
                prompt
                code={[
                  "netspy npm run dev",
                  "netspy -p 9000 npm run dev",
                  "netspy node server.js",
                  "# flags after the command go to the command",
                  "netspy next dev -p 3001",
                  "# env vars for the command (Windows too)",
                  "netspy PORT=3001 node server.js",
                  "# one quoted argument runs through your shell",
                  'netspy "npm run build && npm start"',
                ].join("\n")}
              />
            </Reveal>
          </div>
        </section>

        {/* MCP */}
        <section id="mcp" className="scroll-mt-20 border-t border-line/60 py-24">
          <div className="mx-auto max-w-6xl px-5">
            <SectionHeading
              eyebrow="MCP server"
              title="Let your AI agent read real traffic"
              body="netspy mcp exposes captured requests to any MCP client, so the agent answers from what your server actually did instead of guessing."
            />
            <div className="grid gap-8 lg:grid-cols-5">
              <Reveal className="min-w-0 space-y-4 lg:col-span-2">
                <CodeBlock label="1 · start your app" prompt code="netspy npm run dev" />
                <CodeBlock label="2 · Claude Code" prompt code="claude mcp add netspy -- npx -y netspy mcp" />
                <CodeBlock label="2 · Claude Desktop, Cursor, VS Code" code={MCP_JSON} />
                <div className="rounded-lg border border-line bg-surface/60 p-4">
                  <p className="mb-3 text-xs uppercase tracking-wide text-dim">Then ask</p>
                  <ul className="space-y-2 text-sm text-text">
                    {PROMPTS.map((p) => (
                      <li key={p} className="flex gap-2">
                        <span className="text-accent">›</span> {p}
                      </li>
                    ))}
                  </ul>
                </div>
              </Reveal>
              <Reveal className="min-w-0 lg:col-span-3">
                <div className="overflow-hidden rounded-xl border border-line">
                  <div className="border-b border-line bg-surface px-5 py-3 text-sm font-medium text-white">
                    Read-only tools
                  </div>
                  <ul>
                    {TOOLS.map(([name, desc]) => (
                      <li key={name} className="border-b border-line px-5 py-4 last:border-0">
                        <code className="font-mono text-sm text-accent">{name}</code>
                        <p className="mt-1 text-sm text-dim">{desc}</p>
                      </li>
                    ))}
                  </ul>
                </div>
                <div className="mt-6 grid gap-4 sm:grid-cols-2">
                  <div className="rounded-xl border border-line bg-surface/60 p-5">
                    <EyeOff className="mb-3 size-5 text-ok" />
                    <h3 className="mb-1 font-medium text-white">Secrets redacted</h3>
                    <p className="text-sm text-dim">
                      Authorization, cookies, API keys, tokens and sensitive query parameters become
                      [REDACTED] before the agent sees them. Bodies are hidden unless you pass
                      --include-bodies.
                    </p>
                  </div>
                  <div className="rounded-xl border border-line bg-surface/60 p-5">
                    <Lock className="mb-3 size-5 text-ok" />
                    <h3 className="mb-1 font-medium text-white">Local and read-only</h3>
                    <p className="text-sm text-dim">
                      stdio transport, no network listener. The tools can&apos;t run commands, send
                      requests or change netspy&apos;s state.
                    </p>
                  </div>
                </div>
              </Reveal>
            </div>
          </div>
        </section>

        {/* CTA */}
        <section className="border-t border-line/60 py-24">
          <Reveal className="mx-auto max-w-3xl px-5 text-center">
            <h2 className="text-balance text-3xl font-semibold tracking-tight text-white sm:text-4xl">
              Stop guessing what your server is calling
            </h2>
            <p className="mt-4 text-dim">Try it on your project now. It takes one command.</p>
            <div className="mx-auto mt-8 flex max-w-md items-center gap-2 rounded-lg border border-line bg-surface py-1 pl-4 pr-1 font-mono text-sm">
              <span className="select-none text-dim">$</span>
              <span className="flex-1 text-left text-text">{INSTALL}</span>
              <CopyButton text={INSTALL} />
            </div>
            <div className="mt-6 flex justify-center gap-3 text-sm">
              <a
                href={SITE.github}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 rounded-lg border border-line px-4 py-2 text-text transition-colors hover:border-accent"
              >
                <GitHubIcon /> GitHub
              </a>
              <a
                href={SITE.npm}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 rounded-lg border border-line px-4 py-2 text-text transition-colors hover:border-accent"
              >
                <NpmIcon /> npm
              </a>
            </div>
          </Reveal>
        </section>
      </main>

      <footer className="border-t border-line/60">
        <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-4 px-5 py-8 text-sm text-dim sm:flex-row">
          <div className="flex items-center gap-2">
            <Logo className="size-5" />
            <span>
              netspy · MIT License · by{" "}
              <a href={SITE.authorUrl} target="_blank" rel="noreferrer" className="text-text hover:text-accent">
                {SITE.author}
              </a>
            </span>
          </div>
          <div className="flex gap-5">
            <a href={SITE.changelog} target="_blank" rel="noreferrer" className="hover:text-text">
              Changelog
            </a>
            <a href={SITE.issues} target="_blank" rel="noreferrer" className="hover:text-text">
              Issues
            </a>
            <a href={SITE.npm} target="_blank" rel="noreferrer" className="hover:text-text">
              npm
            </a>
          </div>
        </div>
      </footer>
    </>
  );
}
