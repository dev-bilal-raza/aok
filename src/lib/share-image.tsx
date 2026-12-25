import { ImageResponse } from "next/og";

export const shareImageSize = { width: 1200, height: 630 };

export function shareImage(title: string, detail: string) {
  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", flexDirection: "column", justifyContent: "space-between", padding: 72, background: "#f6ab0a", color: "#141414" }}>
        <div style={{ display: "flex", fontSize: 40 }}>Art of Freelancing Karachi</div>
        <div style={{ display: "flex", flexDirection: "column" }}>
          <div style={{ display: "flex", fontSize: 92, lineHeight: 1.05, letterSpacing: -3 }}>{title}</div>
          <div style={{ display: "flex", marginTop: 28, fontSize: 42 }}>{detail}</div>
        </div>
      </div>
    ),
    shareImageSize,
  );
}
