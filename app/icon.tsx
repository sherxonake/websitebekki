import { ImageResponse } from "next/og";

export const size = {
  width: 64,
  height: 64,
};

export const contentType = "image/png";

export default function Icon() {
  return new ImageResponse(
    (
      <div
        style={{
          alignItems: "center",
          background: "#1e2326",
          color: "#f5f2ea",
          display: "flex",
          fontFamily: "sans-serif",
          fontSize: 42,
          fontWeight: 900,
          height: "100%",
          justifyContent: "center",
          letterSpacing: "-0.08em",
          position: "relative",
          width: "100%",
        }}
      >
        Z
        <span
          style={{
            background: "#ff5a1f",
            bottom: 7,
            display: "flex",
            height: 8,
            position: "absolute",
            right: 7,
            width: 8,
          }}
        />
      </div>
    ),
    size,
  );
}
