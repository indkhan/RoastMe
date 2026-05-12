import { ImageResponse } from "next/og";

export const runtime = "edge";

export const alt = "RoastMe — AI roasts";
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
          alignItems: "center",
          justifyContent: "center",
          background: "linear-gradient(145deg, #2A2422 0%, #141110 55%, #231f1d 100%)",
        }}
      >
        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: 36,
          }}
        >
          <div
            style={{
              width: 112,
              height: 128,
              background:
                "linear-gradient(165deg, #FFDC4B 0%, #E66E19 48%, #8f4210 100%)",
              borderRadius: "48% 48% 42% 42% / 56% 56% 36% 36%",
            }}
          />
          <div style={{ display: "flex", flexDirection: "column" }}>
            <span
              style={{
                fontSize: 88,
                fontWeight: 800,
                color: "#faf8f6",
                letterSpacing: -3,
              }}
            >
              RoastMe
            </span>
            <span style={{ fontSize: 30, color: "#b8aea8", marginTop: 8 }}>
              AI roasts. Share at your own risk.
            </span>
          </div>
        </div>
      </div>
    ),
    { ...size }
  );
}
