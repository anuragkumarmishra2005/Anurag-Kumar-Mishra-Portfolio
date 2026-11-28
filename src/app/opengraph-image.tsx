import { ImageResponse } from "next/og";

export const alt = "Anurag Kumar Mishra — Developer, AI/ML Builder & Problem Solver";
export const size = {
  width: 1200,
  height: 630,
};
export const contentType = "image/png";

export default function OgImage() {
  return new ImageResponse(
    (
      <div
        style={{
          background: "#030303",
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: "72px 80px",
          color: "#f4f4f5",
          fontFamily: "sans-serif",
          border: "1px solid rgba(255,255,255,0.08)",
        }}
      >
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            fontSize: 18,
            letterSpacing: "0.22em",
            textTransform: "uppercase",
            color: "#e0a96d",
          }}
        >
          <span>DEVELOPER · AI/ML BUILDER · PROBLEM SOLVER</span>
          <span>NEW DELHI, INDIA</span>
        </div>

        <div style={{ display: "flex", flexDirection: "column" }}>
          <div style={{ fontSize: 80, fontWeight: 700, lineHeight: 1.02, display: "flex", alignItems: "baseline", gap: 22 }}>
            Anurag Kumar{" "}
            <span
              style={{
                fontFamily: "Georgia, serif",
                fontStyle: "italic",
                fontWeight: 400,
                color: "#e0a96d",
              }}
            >
              Mishra
            </span>
          </div>
          <div
            style={{
              marginTop: 24,
              fontSize: 30,
              color: "#a1a1aa",
              maxWidth: 820,
            }}
          >
            I build full-stack apps, ML tools and smart IoT systems.
          </div>
        </div>

        <div
          style={{
            display: "flex",
            gap: 40,
            fontSize: 20,
            color: "#71717a",
            borderTop: "1px solid rgba(255,255,255,0.1)",
            paddingTop: 28,
          }}
        >
          <span>RetailForge (Tauri v2)</span>
          <span>SparkAI (0.81 R²)</span>
          <span>Chat Buddy AI</span>
          <span>Averix & Rotors</span>
        </div>
      </div>
    ),
    { ...size }
  );
}
