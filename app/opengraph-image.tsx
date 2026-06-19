import { ImageResponse } from "next/og";

export const alt = "Shami's Fast Food";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OpenGraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          background: "linear-gradient(135deg, #FBF6EC 0%, #F77F6E 45%, #9FD3E8 100%)",
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
        }}
      >
        <div style={{ fontSize: 200, lineHeight: 1 }}>🍔</div>
        <div
          style={{
            marginTop: 24,
            fontSize: 56,
            fontWeight: 700,
            color: "#241F1C",
            letterSpacing: -1,
          }}
        >
          Shami&apos;s Fast Food
        </div>
        <div
          style={{
            marginTop: 16,
            fontSize: 28,
            color: "#241F1C",
            opacity: 0.75,
          }}
        >
          Voor de grote trek, eten op de juiste plek!
        </div>
      </div>
    ),
    { ...size }
  );
}
