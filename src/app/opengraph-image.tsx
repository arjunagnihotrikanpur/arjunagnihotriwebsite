import { ImageResponse } from "next/og";
import { siteConfig } from "@/lib/site-config";

export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default async function OpengraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
          alignItems: "flex-start",
          backgroundColor: "#0b0b0d",
          padding: "80px",
          position: "relative",
        }}
      >
        <div
          style={{
            position: "absolute",
            top: 0,
            left: 0,
            right: 0,
            bottom: 0,
            backgroundImage:
              "radial-gradient(circle at 85% 15%, rgba(227,179,65,0.22) 0%, transparent 55%)",
          }}
        />
        <p
          style={{
            fontSize: 26,
            letterSpacing: 4,
            color: "#e3b341",
            textTransform: "uppercase",
            margin: 0,
          }}
        >
          Kanpur · Lucknow · Delhi
        </p>
        <h1
          style={{
            fontSize: 76,
            color: "#f4f1e8",
            fontWeight: 700,
            margin: "24px 0 0 0",
            lineHeight: 1.1,
            maxWidth: 980,
          }}
        >
          {siteConfig.brand}
        </h1>
        <p
          style={{
            fontSize: 32,
            color: "#948f82",
            margin: "20px 0 0 0",
          }}
        >
          Systems That Scale — Web · App · AI
        </p>
      </div>
    ),
    { ...size },
  );
}
