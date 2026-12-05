import { ImageResponse } from "next/og";

// Home-screen icon for iOS/Android, rendered to PNG at build time. Matches icon.svg.
export const size = { width: 180, height: 180 };
export const contentType = "image/png";

export default function AppleIcon() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          background: "#2b2622",
          color: "#f5f0e8",
          fontFamily: "Georgia, serif",
          fontSize: 132,
          position: "relative",
        }}
      >
        <span style={{ marginTop: -8, marginRight: 16 }}>R</span>
        <div style={{ position: "absolute", right: 30, bottom: 44, width: 26, height: 26, borderRadius: 13, background: "#e0875c" }} />
      </div>
    ),
    size,
  );
}
