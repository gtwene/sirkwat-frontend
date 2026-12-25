import { ImageResponse } from "next/og";

export const alt = "Sirkwat Digitals — Solutions for brands that inspire";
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
          padding: 80,
          background: "#000",
          color: "#fff",
        }}
      >
        <div style={{ display: "flex", fontSize: 34, color: "#dcc6fb" }}>SIRKWAT DIGITALS</div>
        <div style={{ display: "flex", fontSize: 92, fontWeight: 600, lineHeight: 1.05, marginTop: 24, letterSpacing: -3 }}>
          Solutions for brands that inspire
        </div>
        <div style={{ display: "flex", fontSize: 32, color: "#9ca3af", marginTop: 36 }}>
          Web design · Branding · SEO · Digital marketing
        </div>
      </div>
    ),
    size
  );
}
