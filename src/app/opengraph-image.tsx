import { ImageResponse } from "next/og";

export const alt = "netspy: see every request your Node.js server makes";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

const ROWS: [string, string, string, string][] = [
  ["GET", "https://api.github.com/repos/vercel/next.js", "200", "#3fb968"],
  ["POST", "http://localhost:8080/graphql", "200", "#3fb968"],
  ["GET", "https://api.stripe.com/v1/customers", "401", "#e0a526"],
  ["PUT", "https://cms.internal/api/posts/42", "500", "#f0584a"],
];

export default function Image() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          padding: 72,
          background: "linear-gradient(180deg, #13161b 0%, #0f1114 100%)",
          color: "#d7dadd",
          fontFamily: "sans-serif",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 18 }}>
          <div
            style={{
              width: 56,
              height: 56,
              borderRadius: 14,
              background: "#16181b",
              border: "5px solid #5b9dff",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
            }}
          >
            <div style={{ width: 16, height: 16, borderRadius: 8, background: "#3fb968" }} />
          </div>
          <div style={{ fontSize: 40, fontWeight: 700, color: "#fff" }}>netspy</div>
        </div>
        <div style={{ marginTop: 40, fontSize: 64, fontWeight: 700, color: "#fff", lineHeight: 1.1, display: "flex", flexWrap: "wrap" }}>
          See every request your&nbsp;<span style={{ color: "#5b9dff" }}>Node.js server</span>&nbsp;makes
        </div>
        <div
          style={{
            marginTop: 44,
            display: "flex",
            flexDirection: "column",
            border: "1px solid #2e333a",
            borderRadius: 14,
            overflow: "hidden",
            fontFamily: "monospace",
            fontSize: 24,
          }}
        >
          {ROWS.map(([m, url, status, color], i) => (
            <div
              key={url}
              style={{
                display: "flex",
                padding: "12px 22px",
                background: i % 2 ? "#1d2025" : "#20242a",
              }}
            >
              <span style={{ width: 100, color: "#5b9dff", fontWeight: 700 }}>{m}</span>
              <span style={{ flex: 1 }}>{url}</span>
              <span style={{ color, fontWeight: 700 }}>{status}</span>
            </div>
          ))}
        </div>
      </div>
    ),
    size,
  );
}
