import { ImageResponse } from "next/og";

export const runtime = "edge";
export const alt = "Strawberry — Hands-Free AI Voice Assistant for Android";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OpenGraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: "64px 72px",
          background: "#000000",
          color: "#FAFAFA",
          fontFamily: "sans-serif",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: "14px" }}>
          <div
            style={{
              width: "16px",
              height: "16px",
              borderRadius: "999px",
              background: "#FF5C6C",
            }}
          />
          <span
            style={{
              fontSize: "24px",
              fontWeight: 600,
              letterSpacing: "0.08em",
              color: "#FF8A96",
              textTransform: "uppercase",
            }}
          >
            Strawberry 2.0 for Android
          </span>
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: "20px", maxWidth: "960px" }}>
          <div style={{ fontSize: "74px", fontWeight: 700, lineHeight: 1.08, letterSpacing: "-0.03em" }}>
            Hands-Free AI Voice Assistant
          </div>
          <div style={{ fontSize: "30px", color: "#A1A1AA", lineHeight: 1.4 }}>
            Natural HD voices, Bluetooth Car Mode, on-device Android actions &amp; instant Free Guest Mode.
          </div>
        </div>

        <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
          <div
            style={{
              display: "flex",
              alignItems: "center",
              background: "#FAFAFA",
              color: "#000000",
              padding: "14px 32px",
              borderRadius: "999px",
              fontSize: "24px",
              fontWeight: 700,
            }}
          >
            strawberry.li
          </div>
          <div style={{ display: "flex", gap: "10px", alignItems: "center" }}>
            {[28, 52, 74, 46, 32].map((h, i) => (
              <div
                key={i}
                style={{
                  width: "10px",
                  height: `${h}px`,
                  borderRadius: "999px",
                  background: "#FF5C6C",
                }}
              />
            ))}
          </div>
        </div>
      </div>
    ),
    { ...size }
  );
}
