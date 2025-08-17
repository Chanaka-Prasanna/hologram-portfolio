import { ImageResponse } from "next/og";
export const runtime = "edge";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OG() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          background:
            "radial-gradient(circle at 20% 20%, rgba(0,229,255,0.25), transparent 40%), radial-gradient(circle at 80% 30%, rgba(155,92,255,0.25), transparent 40%), #050a1a",
          color: "#e8edf5",
        }}
      >
        <div
          style={{
            border: "1px solid rgba(255,255,255,0.2)",
            padding: 40,
            borderRadius: 20,
          }}
        >
          <div style={{ fontSize: 56, fontWeight: 700 }}>
            Hologram Portfolio
          </div>
          <div style={{ fontSize: 28, opacity: 0.9, marginTop: 8 }}>
            Designing intelligent systems with a sci‑fi touch.
          </div>
        </div>
      </div>
    ),
    { ...size }
  );
}
