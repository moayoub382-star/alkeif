import { ImageResponse } from "next/og";

export const size = { width: 32, height: 32 };
export const contentType = "image/png";

// A simple navy monogram (brand primary color) rather than a wordmark
// shrunk illegibly — the "Alkeif" script only reads at header/footer size,
// so tab/bookmark icons use just the initial in the same brand color.
export default function Icon() {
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
          fontSize: 20,
          fontWeight: 600,
        }}
      >
        A
      </div>
    ),
    { ...size }
  );
}
