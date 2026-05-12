import { ImageResponse } from "next/og";

export const runtime = "edge";

export const size = { width: 180, height: 180 };
export const contentType = "image/png";

/** PNG home-screen icon (SVG favicons are uneven on older iOS). */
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
          background: "#1f1b19",
          borderRadius: 40,
        }}
      >
        <div
          style={{
            position: "relative",
            width: 104,
            height: 118,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
          }}
        >
          <div
            style={{
              width: 96,
              height: 112,
              background:
                "linear-gradient(165deg, #FFDC4B 0%, #E66E19 45%, #8f4210 100%)",
              borderRadius: "48% 48% 42% 42% / 56% 56% 36% 36%",
            }}
          />
          <div
            style={{
              position: "absolute",
              left: 22,
              top: 28,
              width: 38,
              height: 58,
              background: "linear-gradient(180deg, #FFDC4B 0%, rgba(255,220,75,0.2) 100%)",
              borderRadius: "50%",
              opacity: 0.95,
            }}
          />
        </div>
      </div>
    ),
    { ...size }
  );
}
