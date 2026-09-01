import { ImageResponse } from "next/og";

export const alt = "ZETA.UZ";

export const size = {
  width: 1200,
  height: 630,
};

export const contentType = "image/png";

const verticalLines = Array.from({ length: 13 }, (_, index) => index);
const horizontalLines = Array.from({ length: 8 }, (_, index) => index);

export default function OpenGraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          alignItems: "stretch",
          background: "#f4f0e7",
          color: "#171c1f",
          display: "flex",
          fontFamily: "sans-serif",
          height: "100%",
          overflow: "hidden",
          position: "relative",
          width: "100%",
        }}
      >
        {verticalLines.map((index) => (
          <div
            key={`vertical-${index}`}
            style={{
              background: "rgba(23, 28, 31, 0.10)",
              bottom: 0,
              left: `${index * (100 / (verticalLines.length - 1))}%`,
              position: "absolute",
              top: 0,
              width: 1,
            }}
          />
        ))}

        {horizontalLines.map((index) => (
          <div
            key={`horizontal-${index}`}
            style={{
              background: "rgba(23, 28, 31, 0.10)",
              height: 1,
              left: 0,
              position: "absolute",
              right: 0,
              top: `${index * (100 / (horizontalLines.length - 1))}%`,
            }}
          />
        ))}

        <div
          style={{
            border: "2px solid #171c1f",
            bottom: 32,
            display: "flex",
            left: 32,
            position: "absolute",
            right: 32,
            top: 32,
          }}
        />

        <div
          style={{
            alignItems: "center",
            background: "#ff4b13",
            color: "#f4f0e7",
            display: "flex",
            fontSize: 28,
            fontWeight: 800,
            height: 72,
            justifyContent: "center",
            left: 32,
            letterSpacing: "0.06em",
            position: "absolute",
            top: 32,
            width: 96,
          }}
        >
          01
        </div>

        <div
          style={{
            alignItems: "center",
            display: "flex",
            flexDirection: "column",
            height: "100%",
            justifyContent: "center",
            padding: "32px 74px",
            position: "relative",
            width: "100%",
          }}
        >
          <div
            style={{
              alignItems: "baseline",
              display: "flex",
              fontSize: 154,
              fontWeight: 900,
              letterSpacing: "-0.08em",
              lineHeight: 1,
            }}
          >
            <span>ZETA</span>
            <span style={{ color: "#ff4b13" }}>.UZ</span>
          </div>

          <div
            style={{
              background: "#ff4b13",
              display: "flex",
              height: 10,
              marginTop: 30,
              width: 380,
            }}
          />
        </div>

        <div
          style={{
            alignItems: "center",
            bottom: 52,
            display: "flex",
            fontSize: 20,
            fontWeight: 800,
            justifyContent: "space-between",
            left: 56,
            letterSpacing: "0.18em",
            position: "absolute",
            right: 56,
          }}
        >
          <span>Z / UZ</span>
          <span>ZETA.UZ</span>
        </div>

        <div
          style={{
            background: "#171c1f",
            display: "flex",
            height: 26,
            position: "absolute",
            right: 32,
            top: 32,
            width: 190,
          }}
        />
        <div
          style={{
            background: "#ff4b13",
            display: "flex",
            height: 26,
            position: "absolute",
            right: 222,
            top: 32,
            width: 52,
          }}
        />
      </div>
    ),
    size,
  );
}
