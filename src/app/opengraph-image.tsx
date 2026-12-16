import { ImageResponse } from "next/og";
import { SITE } from "@/content/site";

export const alt = `${SITE.name}: ${SITE.tagline}`;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OpengraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
          padding: 88,
          background: "#040a08",
          backgroundImage: "radial-gradient(circle at 85% 0%, rgba(16,185,129,0.45), transparent 55%)",
          color: "white",
        }}
      >
        <div style={{ fontSize: 30, letterSpacing: 6, color: "#6ee7b7" }}>{SITE.name}</div>
        <div style={{ fontSize: 84, fontWeight: 700, marginTop: 28, lineHeight: 1.1 }}>Your Growth Is Our Business.</div>
        <div style={{ fontSize: 32, marginTop: 32, color: "#94a3b8" }}>{SITE.tagline}</div>
      </div>
    ),
    size,
  );
}
