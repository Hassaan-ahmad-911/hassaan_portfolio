import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { ImageResponse } from "next/og";
import { profile } from "@/data/portfolio";

export const alt = `${profile.name} — ${profile.role}`;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

/** Social preview in the site's editorial style: giant PORTFOLIO, the B&W cut-out in front. */
export default async function OpengraphImage() {
  const [anton, photo] = await Promise.all([
    readFile(join(process.cwd(), "assets", "Anton-Regular.ttf")),
    readFile(join(process.cwd(), "assets", "og-photo.png")),
  ]);
  const photoSrc = `data:image/png;base64,${photo.toString("base64")}`;
  const label = { fontSize: 20, letterSpacing: 2, color: "#cfcfcf", fontWeight: 700 } as const;

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          position: "relative",
          backgroundColor: "#0a0a0a",
          backgroundImage: "radial-gradient(ellipse at 50% 60%, #3a3a3a 0%, #1a1a1a 55%, #0a0a0a 100%)",
          color: "#ffffff",
          padding: "36px 48px",
        }}
      >
        <div style={{ display: "flex", justifyContent: "space-between", ...label }}>
          <span>{profile.role.toUpperCase()}</span>
          <span>{profile.name.toUpperCase()}</span>
        </div>
        <div style={{ display: "flex", fontFamily: "Anton", fontSize: 284, lineHeight: 0.9, letterSpacing: -3, marginTop: 6 }}>
          PORTFOLIO
        </div>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={photoSrc}
          alt=""
          width={500}
          height={494}
          style={{ position: "absolute", left: 350, bottom: -40 }}
        />
        <div
          style={{
            position: "absolute",
            left: 48,
            right: 48,
            bottom: 36,
            display: "flex",
            justifyContent: "space-between",
            alignItems: "flex-end",
          }}
        >
          <span style={{ display: "flex", fontFamily: "Anton", fontSize: 44, lineHeight: 1 }}>{profile.name.toUpperCase()}</span>
          <span style={label}>WEB · MOBILE · AI</span>
        </div>
      </div>
    ),
    { ...size, fonts: [{ name: "Anton", data: anton, weight: 400, style: "normal" }] },
  );
}
