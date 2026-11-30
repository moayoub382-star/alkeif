import { ImageResponse } from "next/og";

export const size = { width: 180, height: 180 };
export const contentType = "image/png";

// Same navy monogram as icon.tsx, scaled up for the iOS home-screen tile
// (which wants a larger, fully-opaque square — iOS adds its own rounding).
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
          backgroundColor: "#1b2a5e",
          color: "#f5f8ff",
          fontSize: 104,
          fontWeight: 600,
        }}
      >
        A
      </div>
    ),
    { ...size }
  );
}
