import { ImageResponse } from "next/og";
import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { SITE } from "@/lib/data";

export const alt = SITE.title;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default async function OpengraphImage() {
  const headshot = await readFile(join(process.cwd(), "public/images/headshot.png"));
  const headshotSrc = `data:image/png;base64,${headshot.toString("base64")}`;

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          padding: "80px",
          background: "#020303",
          color: "#E5E5E6",
          fontFamily: "sans-serif",
        }}
      >
        <div style={{ display: "flex", flexDirection: "column", gap: 24, maxWidth: 680 }}>
          <div style={{ fontSize: 36, color: "#7D7E82" }}>{`Hi, I am ${SITE.name}`}</div>
          <div style={{ fontSize: 80, fontWeight: 700, lineHeight: 1.1 }}>Full-stack web developer</div>
          <div style={{ fontSize: 28, color: "#A3A3A3" }}>TypeScript · React · Next.js · Python · Django</div>
        </div>
        <img
          src={headshotSrc}
          width={300}
          height={300}
          alt=""
          style={{ objectFit: "cover", borderRadius: 24, border: "2px solid #19191A" }}
        />
      </div>
    ),
    size,
  );
}
