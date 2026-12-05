import { ImageResponse } from "next/og";

// Shared 1200×630 link-preview card, in the site's dark palette. Matches apple-icon.tsx.
export const ogSize = { width: 1200, height: 630 };

export function ogCard(title: string, kicker: string) {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: "72px 80px",
          background: "#2b2622",
          color: "#f5f0e8",
          fontFamily: "Georgia, serif",
        }}
      >
        <div style={{ display: "flex", fontSize: 28, letterSpacing: 4, textTransform: "uppercase", color: "#e0875c" }}>
          {kicker}
        </div>
        <div style={{ display: "flex", fontSize: title.length > 60 ? 60 : 76, lineHeight: 1.1, maxWidth: 1000 }}>{title}</div>
        <div style={{ display: "flex", alignItems: "center", fontSize: 30, color: "#cfc6b8" }}>
          <div style={{ width: 18, height: 18, borderRadius: 9, background: "#e0875c", marginRight: 18 }} />
          Rajesh Jadhav · rajeshjadhav.me
        </div>
      </div>
    ),
    ogSize,
  );
}
