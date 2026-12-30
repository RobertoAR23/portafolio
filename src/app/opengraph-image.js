import { ImageResponse } from "next/og";
import { readFile } from "node:fs/promises";
import { join } from "node:path";

// Preview card shown when the site link is shared (LinkedIn, WhatsApp, X, Slack…).
// Next.js renders it to a PNG at build time and adds the og:image meta tags.
export const alt = "Roberto Arregui · Full Stack Developer";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

const parchment = "#f6ecd7";
const raised = "#fff7e6";
const frame = "#886027";
const gold = "#c9a227";
const ink = "#173d22";
const muted = "#476447";

function Corner({ top, left }) {
  return (
    <div
      style={{
        position: "absolute",
        width: 56,
        height: 56,
        [top ? "top" : "bottom"]: 34,
        [left ? "left" : "right"]: 34,
        [top ? "borderTop" : "borderBottom"]: `4px solid ${gold}`,
        [left ? "borderLeft" : "borderRight"]: `4px solid ${gold}`,
      }}
    />
  );
}

function Triforce() {
  return (
    <svg width="92" height="80" viewBox="0 0 32 28">
      <g fill="#e8b923" stroke="#6e4820" strokeWidth="1.2" strokeLinejoin="round">
        <path d="M16 1 L23 13.5 L9 13.5 Z" />
        <path d="M9 13.5 L16 26 L2 26 Z" />
        <path d="M23 13.5 L30 26 L16 26 Z" />
      </g>
    </svg>
  );
}

export default async function OpengraphImage() {
  const almendra = await readFile(join(process.cwd(), "src/assets/fonts/Almendra-Bold.ttf"));

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          padding: 22,
          background: parchment,
        }}
      >
        <div
          style={{
            position: "relative",
            flex: 1,
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            justifyContent: "center",
            border: `4px solid ${gold}`,
            outline: `6px solid ${frame}`,
            outlineOffset: -16,
            background: `linear-gradient(145deg, ${raised}, ${parchment})`,
            boxShadow: `10px 12px 0 ${frame}`,
          }}
        >
          <Corner top left />
          <Corner top />
          <Corner left />
          <Corner />

          <Triforce />
          <div
            style={{
              marginTop: 18,
              fontFamily: "Almendra",
              fontSize: 96,
              color: gold,
              textShadow: `3px 3px 0 ${frame}`,
              lineHeight: 1,
            }}
          >
            Roberto Arregui
          </div>
          <div style={{ marginTop: 18, fontSize: 38, fontWeight: 700, color: ink }}>
            Full Stack Developer
          </div>
          <div
            style={{
              marginTop: 26,
              padding: "10px 26px",
              border: `2px solid ${frame}`,
              background: raised,
              fontSize: 26,
              color: muted,
            }}
          >
            React · Angular · TypeScript · Node.js · NestJS
          </div>
          <div style={{ marginTop: 26, fontSize: 24, color: muted }}>Ciudad de México</div>
        </div>
      </div>
    ),
    {
      ...size,
      fonts: [{ name: "Almendra", data: almendra, style: "normal", weight: 700 }],
    }
  );
}
