import { ImageResponse } from "next/og";
import { siteConfig } from "@/constants/site";

export const runtime = "edge";
export const alt = siteConfig.title;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OpenGraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: 72,
          background: "#0a192f",
          color: "#ccd6f6",
        }}
      >
        <div style={{ width: 64, height: 6, borderRadius: 999, background: "#64ffda" }} />
        <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
          <div style={{ fontSize: 68, fontWeight: 600, letterSpacing: -2 }}>{siteConfig.name}</div>
          <div style={{ fontSize: 30, color: "#8892b0" }}>
            Building software with purpose, precision, and curiosity.
          </div>
        </div>
        <div style={{ fontSize: 20, color: "#64ffda" }}>laraib-portfolio-eta.vercel.app</div>
      </div>
    ),
    { ...size }
  );
}
