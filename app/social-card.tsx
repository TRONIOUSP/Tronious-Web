/* eslint-disable @next/next/no-img-element -- ImageResponse renders its logo through Satori, not the browser DOM. */
import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { ImageResponse } from "next/og";

export const socialImageSize = {
  width: 1200,
  height: 630,
};

const logoData = await readFile(
  join(process.cwd(), "public", "tronious-logo-dark-mode.png"),
  "base64",
);
const logoSrc = `data:image/png;base64,${logoData}`;

export function createSocialCard() {
  return new ImageResponse(
    (
      <div
        style={{
          position: "relative",
          display: "flex",
          width: "100%",
          height: "100%",
          alignItems: "center",
          justifyContent: "center",
          overflow: "hidden",
          background:
            "radial-gradient(circle at 16% 12%, #17406b 0%, #0f2740 38%, #07131f 78%)",
        }}
      >
        <div
          style={{
            position: "absolute",
            inset: "0 0 auto 0",
            height: 8,
            background: "#4fc3e6",
          }}
        />
        <div
          style={{
            position: "absolute",
            width: 420,
            height: 420,
            right: -150,
            bottom: -210,
            border: "1px solid rgba(127, 220, 242, 0.24)",
            borderRadius: "50%",
          }}
        />
        <div
          style={{
            display: "flex",
            width: 1040,
            height: 470,
            flexDirection: "column",
            alignItems: "center",
            justifyContent: "center",
            border: "1px solid rgba(127, 220, 242, 0.18)",
            background: "rgba(7, 19, 31, 0.28)",
          }}
        >
          <img src={logoSrc} alt="" width={900} />
          <div
            style={{
              display: "flex",
              marginTop: -42,
              color: "#a9bcd0",
              fontFamily: "Arial, Helvetica, sans-serif",
              fontSize: 22,
              letterSpacing: 5,
              textTransform: "uppercase",
            }}
          >
            tronious.com
          </div>
        </div>
      </div>
    ),
    socialImageSize,
  );
}
