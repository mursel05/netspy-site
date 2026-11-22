"use client";

import { useEffect, useRef, useState } from "react";
import { gsap } from "gsap";

type Status = number | "pending" | "error";

type Row = {
  id: number;
  method: string;
  url: string;
  status: Status;
  duration: number | null;
  via: "fetch" | "http" | "https";
  time: string;
};

type Script = Omit<Row, "id" | "time" | "status" | "duration"> & {
  final: Exclude<Status, "pending">;
  ms: number;
};

// Illustrative traffic of a typical Next.js app during a page render.
const SCRIPT: Script[] = [
  { method: "GET", url: "https://api.github.com/repos/vercel/next.js", via: "fetch", final: 200, ms: 182 },
  { method: "POST", url: "http://localhost:8080/graphql", via: "fetch", final: 200, ms: 64 },
  { method: "GET", url: "https://api.stripe.com/v1/customers/cus_9s6XKz", via: "https", final: 401, ms: 211 },
  { method: "GET", url: "http://localhost:8080/api/products?page=2", via: "fetch", final: 200, ms: 38 },
  { method: "PUT", url: "https://cms.internal/api/posts/42", via: "fetch", final: 500, ms: 1260 },
  { method: "GET", url: "http://127.0.0.1:6379/health", via: "http", final: "error", ms: 3 },
  { method: "GET", url: "https://api.example.com/v2/users/me", via: "fetch", final: 200, ms: 97 },
  { method: "DELETE", url: "http://localhost:8080/api/cart/items/7", via: "fetch", final: 204, ms: 41 },
  { method: "GET", url: "https://maps.googleapis.com/maps/api/geocode/json", via: "fetch", final: 200, ms: 344 },
];

const MAX_ROWS = 7;

function clock(date: Date) {
  return date.toTimeString().slice(0, 8);
}

function statusClass(status: Status) {
  if (status === "pending") return "text-dim";
  if (status === "error") return "text-err";
  if (status >= 500) return "text-err";
  if (status >= 400) return "text-warn";
  return "text-ok";
}

// Fixed times for the first render, so server and client markup match.
const INITIAL_TIMES = ["14:02:05", "14:02:07", "14:02:08", "14:02:10"];

function initialRows(): Row[] {
  return SCRIPT.slice(0, 4)
    .map((s, i) => ({
      id: i,
      method: s.method,
      url: s.url,
      via: s.via,
      status: s.final as Status,
      duration: s.ms,
      time: INITIAL_TIMES[i],
    }))
    .reverse();
}

export function PanelDemo() {
  const [rows, setRows] = useState<Row[]>(initialRows);
  const [filter, setFilter] = useState("");
  const tbodyRef = useRef<HTMLTableSectionElement>(null);
  const nextId = useRef(4);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const timers: ReturnType<typeof setTimeout>[] = [];
    const interval = setInterval(() => {
      const id = nextId.current++;
      const s = SCRIPT[id % SCRIPT.length];
      setRows((prev) =>
        [
          { id, method: s.method, url: s.url, via: s.via, status: "pending" as Status, duration: null, time: clock(new Date()) },
          ...prev,
        ].slice(0, MAX_ROWS),
      );
      timers.push(
        setTimeout(() => {
          setRows((prev) =>
            prev.map((r) => (r.id === id ? { ...r, status: s.final, duration: s.ms } : r)),
          );
        }, Math.min(s.ms, 1100) + 250),
      );
    }, 1900);

    return () => {
      clearInterval(interval);
      timers.forEach(clearTimeout);
    };
  }, []);

  // Slide each newly added row in.
  const lastAnimated = useRef(3);
  useEffect(() => {
    const newest = rows[0];
    if (!newest || newest.id <= lastAnimated.current) return;
    lastAnimated.current = newest.id;
    const el = tbodyRef.current?.querySelector(`[data-row="${newest.id}"]`);
    if (el) {
      gsap.fromTo(
        el,
        { opacity: 0, backgroundColor: "rgba(91,157,255,0.18)" },
        { opacity: 1, backgroundColor: "rgba(91,157,255,0)", duration: 1.2, ease: "power2.out" },
      );
    }
  }, [rows]);

  const visible = filter
    ? rows.filter((r) => r.url.toLowerCase().includes(filter.toLowerCase()))
    : rows;
  const pending = rows.filter((r) => r.status === "pending").length;

  return (
    <div
      className="overflow-hidden rounded-xl border border-line bg-panel font-mono text-[12.5px] shadow-[0_30px_80px_-20px_rgba(0,0,0,0.7),0_0_0_1px_rgba(91,157,255,0.06)]"
      role="img"
      aria-label="Animated preview of the netspy panel listing server-side requests"
    >
      <div className="flex items-center gap-2 border-b border-line bg-surface px-3 py-2">
        <span className="flex gap-1.5" aria-hidden>
          <span className="size-2.5 rounded-full bg-[#3a3f46]" />
          <span className="size-2.5 rounded-full bg-[#3a3f46]" />
          <span className="size-2.5 rounded-full bg-[#3a3f46]" />
        </span>
        <span className="ml-2 font-sans text-[13px] font-semibold text-text">Netspy</span>
        <span className="ml-1 hidden items-center gap-1.5 text-[11px] text-dim sm:flex">
          <span className="size-1.5 animate-pulse rounded-full bg-ok" /> live
        </span>
        <input
          value={filter}
          onChange={(e) => setFilter(e.target.value)}
          placeholder="Filter by URL…"
          aria-label="Filter demo requests by URL"
          className="ml-auto w-36 rounded-md border border-line bg-panel px-2 py-1 text-[12px] text-text outline-none placeholder:text-dim focus:border-accent sm:w-48"
        />
        <button
          type="button"
          onClick={() => setRows([])}
          className="rounded-md border border-line px-2 py-1 text-[12px] text-dim transition-colors hover:border-accent hover:text-text"
        >
          Clear
        </button>
      </div>

      <div className="h-[262px] overflow-hidden">
        <table className="w-full table-fixed border-collapse">
          <thead>
            <tr className="border-b border-line text-left text-[11px] uppercase tracking-wide text-dim">
              <th className="w-[68px] px-3 py-1.5 font-medium">Method</th>
              <th className="px-3 py-1.5 font-medium">URL</th>
              <th className="w-[72px] px-3 py-1.5 font-medium">Status</th>
              <th className="hidden w-[80px] px-3 py-1.5 text-right font-medium sm:table-cell">Time</th>
              <th className="hidden w-[64px] px-3 py-1.5 font-medium md:table-cell">Via</th>
            </tr>
          </thead>
          <tbody ref={tbodyRef}>
            {visible.map((r, i) => (
              <tr
                key={r.id}
                data-row={r.id}
                className={`border-b border-line/60 ${i % 2 ? "bg-row-alt" : "bg-row"}`}
              >
                <td className="px-3 py-[7px] font-semibold text-accent">{r.method}</td>
                <td className="truncate px-3 py-[7px] text-text" title={r.url}>
                  {r.url}
                </td>
                <td className={`px-3 py-[7px] font-semibold ${statusClass(r.status)}`}>
                  {r.status === "pending" ? "···" : r.status === "error" ? "ERR" : r.status}
                </td>
                <td className="hidden px-3 py-[7px] text-right text-dim sm:table-cell">
                  {r.duration === null ? "–" : r.duration >= 1000 ? `${(r.duration / 1000).toFixed(2)} s` : `${r.duration} ms`}
                </td>
                <td className="hidden px-3 py-[7px] text-dim md:table-cell">{r.via}</td>
              </tr>
            ))}
          </tbody>
        </table>
        {visible.length === 0 && (
          <p className="px-3 py-10 text-center text-dim">
            {filter ? "No requests match this filter." : "Waiting for requests…"}
          </p>
        )}
      </div>

      <div className="flex justify-between border-t border-line bg-surface px-3 py-1.5 text-[11px] text-dim">
        <span>{rows.length} requests</span>
        <span>{pending} pending</span>
      </div>
    </div>
  );
}
