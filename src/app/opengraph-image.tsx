import { ImageResponse } from "next/og";

export const alt =
  "Abhinav Dixit — Frontend Systems Engineer. Engineering velocity. Designing impact.";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OpenGraphImage() {
  return new ImageResponse(
    <div
      style={{
        position: "relative",
        display: "flex",
        width: "100%",
        height: "100%",
        overflow: "hidden",
        flexDirection: "column",
        padding: "58px 66px",
        color: "#e8e5dd",
        background: "#08080a",
        fontFamily: "Arial, sans-serif",
      }}
    >
      <div
        style={{
          position: "absolute",
          inset: 0,
          opacity: 0.15,
          backgroundImage:
            "linear-gradient(rgba(199,255,60,.18) 1px,transparent 1px),linear-gradient(90deg,rgba(199,255,60,.18) 1px,transparent 1px)",
          backgroundSize: "48px 48px",
        }}
      />
      <div
        style={{
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          paddingBottom: 18,
          borderBottom: "1px solid rgba(232,229,221,.2)",
          fontFamily: "Courier New, monospace",
          fontSize: 14,
          letterSpacing: 3,
          textTransform: "uppercase",
        }}
      >
        <span>Abhinav Dixit / Frontend Systems</span>
        <span style={{ color: "#c7ff3c" }}>ABHINAVDIXIT.COM</span>
      </div>

      <div style={{ display: "flex", flex: 1, flexDirection: "column", justifyContent: "center" }}>
        <div
          style={{
            marginBottom: 20,
            color: "#8b8a86",
            fontFamily: "Courier New, monospace",
            fontSize: 15,
            letterSpacing: 3,
            textTransform: "uppercase",
          }}
        >
          Senior Frontend Engineer · Yatra / CRED
        </div>
        <div
          style={{
            fontFamily: "Georgia, serif",
            fontSize: 100,
            letterSpacing: -6,
            lineHeight: 0.82,
          }}
        >
          Engineering
        </div>
        <div
          style={{
            paddingLeft: 98,
            color: "#c7ff3c",
            fontFamily: "Georgia, serif",
            fontSize: 104,
            fontStyle: "italic",
            letterSpacing: -6,
            lineHeight: 0.86,
          }}
        >
          velocity.
        </div>
        <div
          style={{
            marginTop: 4,
            fontFamily: "Georgia, serif",
            fontSize: 76,
            letterSpacing: -4.5,
            lineHeight: 0.9,
          }}
        >
          Designing impact.
        </div>
      </div>

      <div
        style={{
          display: "flex",
          justifyContent: "space-between",
          paddingTop: 18,
          borderTop: "1px solid rgba(232,229,221,.2)",
          color: "#8b8a86",
          fontFamily: "Courier New, monospace",
          fontSize: 13,
          letterSpacing: 2,
          textTransform: "uppercase",
        }}
      >
        <span>Lighthouse 44 → 92</span>
        <span>LCP 1.6s</span>
        <span>SEO / A11Y 100</span>
        <span style={{ color: "#e8e5dd" }}>React · Next.js · TypeScript</span>
      </div>
    </div>,
    size,
  );
}
