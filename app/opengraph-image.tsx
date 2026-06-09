import { ImageResponse } from "next/og";

export const alt = "Vels Industries — AI agents that work for you";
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
          justifyContent: "space-between",
          padding: "72px",
          backgroundColor: "#08080b",
          backgroundImage:
            "radial-gradient(900px 520px at 82% 8%, rgba(139,92,246,0.35), transparent 60%), radial-gradient(720px 520px at 2% 100%, rgba(99,102,241,0.28), transparent 60%)",
          fontFamily: "sans-serif",
        }}
      >
        {/* Brand row */}
        <div style={{ display: "flex", alignItems: "center", gap: "20px" }}>
          <div
            style={{
              position: "relative",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              width: "64px",
              height: "64px",
              borderRadius: "999px",
              border: "3px solid rgba(139,92,246,0.5)",
            }}
          >
            <div
              style={{
                width: "30px",
                height: "30px",
                borderRadius: "999px",
                backgroundColor: "#8b5cf6",
              }}
            />
            <div
              style={{
                position: "absolute",
                top: "2px",
                right: "2px",
                width: "14px",
                height: "14px",
                borderRadius: "999px",
                backgroundColor: "#a78bfa",
              }}
            />
          </div>
          <div style={{ display: "flex", fontSize: "30px", fontWeight: 700, color: "#f6f7f9" }}>
            Vels Industries
          </div>
        </div>

        {/* Headline */}
        <div style={{ display: "flex", flexDirection: "column", gap: "20px" }}>
          <div
            style={{
              display: "flex",
              fontSize: "76px",
              fontWeight: 800,
              letterSpacing: "-0.03em",
              lineHeight: 1.04,
              color: "#f6f7f9",
              maxWidth: "900px",
            }}
          >
            AI agents that work for you
          </div>
          <div style={{ display: "flex", fontSize: "30px", color: "#9aa1ae", maxWidth: "820px" }}>
            Autonomous AI agents for business — built, integrated and supported.
          </div>
        </div>

        {/* Tag */}
        <div
          style={{
            display: "flex",
            fontSize: "22px",
            letterSpacing: "0.18em",
            color: "#a78bfa",
            textTransform: "uppercase",
          }}
        >
          AI · Automation
        </div>
      </div>
    ),
    { ...size },
  );
}
