import { CopyButton } from "./CopyButton";

type CodeBlockProps = {
  code: string;
  /** Label shown in the header, e.g. "terminal" or "mcp.json". */
  label?: string;
  /** Prefix lines with a shell prompt (display only; copying excludes it). */
  prompt?: boolean;
};

export function CodeBlock({ code, label, prompt = false }: CodeBlockProps) {
  const lines = code.split("\n");
  return (
    <div className="overflow-hidden rounded-lg border border-line bg-surface">
      <div className="flex items-center justify-between border-b border-line px-3 py-1">
        <span className="font-mono text-[11px] text-dim">{label}</span>
        <CopyButton text={code} />
      </div>
      <pre className="overflow-x-auto px-4 py-3 font-mono text-[13px] leading-relaxed text-text">
        <code>
          {lines.map((line, i) => (
            <span key={i} className="block">
              {prompt && !line.startsWith("#") && line.trim() !== "" && (
                <span className="select-none text-dim">$ </span>
              )}
              {line.startsWith("#") ? <span className="text-dim">{line}</span> : line}
            </span>
          ))}
        </code>
      </pre>
    </div>
  );
}
