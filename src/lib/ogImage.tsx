import { ImageResponse } from "next/og";
import { site } from "@/config/site";

export const ogSize = { width: 1200, height: 630 };

export function renderOgImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          alignItems: "center",
          background: "#0B1F3A",
          padding: "0 90px",
          fontFamily: "sans-serif",
        }}
      >
        <svg width="220" height="220" viewBox="0 0 64 64">
          <circle cx="32" cy="32" r="32" fill="#FFC220" />
          <g transform="translate(0 -1)">
            <path
              d="M22 14H42A10 10 0 0 1 52 24V34A10 10 0 0 1 42 44H32L25 51C24 52 22.8 51.4 22.8 50.2V44H22A10 10 0 0 1 12 34V24A10 10 0 0 1 22 14Z"
              fill="#0B1F3A"
            />
            <path d="M21.5 22.5h3.2l2.7 11.5h11.2l2.6-8.7H25.2" fill="none" stroke="#FFC220" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" />
            <circle cx="28.6" cy="38.2" r="1.9" fill="#FFC220" />
            <circle cx="37.2" cy="38.2" r="1.9" fill="#FFC220" />
            <circle cx="47" cy="18" r="10.5" fill="#FFC220" />
            <circle cx="47" cy="18" r="8" fill="#FFFFFF" />
            <path d="M43.4 18.2l2.7 2.7 4.7-5.4" fill="none" stroke="#0B1F3A" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" />
          </g>
        </svg>
        <div style={{ display: "flex", flexDirection: "column", marginLeft: 64 }}>
          <div style={{ fontSize: 84, fontWeight: 700, color: "#FFFFFF", letterSpacing: -2 }}>{site.name}</div>
          <div style={{ fontSize: 38, color: "#FFC220", marginTop: 8 }}>Shopping questions? Talk to a real person.</div>
          <div style={{ fontSize: 26, color: "#CBD5E1", marginTop: 28 }}>Independent, paid shopping assistance</div>
        </div>
      </div>
    ),
    ogSize,
  );
}
