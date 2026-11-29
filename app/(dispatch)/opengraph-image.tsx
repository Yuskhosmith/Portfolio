import { ImageResponse } from "next/og";
import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { SITE } from "@/lib/data";

export const alt = `The YSK Dispatch — ${SITE.title}`;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

async function loadSerif(italic: boolean) {
  try {
    const family = italic ? "Instrument+Serif:ital@1" : "Instrument+Serif";
    const css = await (await fetch(`https://fonts.googleapis.com/css2?family=${family}`)).text();
    const url = css.match(/src: url\((.+?)\) format\('(opentype|truetype)'\)/)?.[1];
    return url ? await (await fetch(url)).arrayBuffer() : null;
  } catch {
    return null;
  }
}

export default async function OpengraphImage() {
  const [headshot, roman, italic] = await Promise.all([
    readFile(join(process.cwd(), "public/images/headshot.png")),
    loadSerif(false),
    loadSerif(true),
  ]);
  const headshotSrc = `data:image/png;base64,${headshot.toString("base64")}`;
  const fonts = [
    ...(roman ? [{ name: "Serif", data: roman, style: "normal" as const, weight: 400 as const }] : []),
    ...(italic ? [{ name: "Serif", data: italic, style: "italic" as const, weight: 400 as const }] : []),
  ];

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          padding: "48px 64px",
          background: "#F3EEE3",
          color: "#141310",
          fontFamily: fonts.length ? "Serif" : "serif",
        }}
      >
        <div style={{ display: "flex", justifyContent: "center", fontSize: 56, lineHeight: 1 }}>
          The&nbsp;<span style={{ fontStyle: "italic" }}>YSK</span>&nbsp;Dispatch
        </div>
        <div style={{ display: "flex", marginTop: 18, height: 9, borderTop: "4px solid #141310", borderBottom: "1.5px solid #141310" }} />
        <div style={{ display: "flex", flex: 1, alignItems: "center", justifyContent: "space-between" }}>
          <div style={{ display: "flex", flexDirection: "column" }}>
            <div style={{ display: "flex", fontSize: 26, fontFamily: "sans-serif", letterSpacing: 4, color: "#6B6458" }}>
              {`HI, I AM ${SITE.name.toUpperCase()}`}
            </div>
            <div style={{ display: "flex", fontSize: 132, lineHeight: 0.9, marginTop: 20 }}>
              Full-stack&nbsp;
              <span style={{ display: "flex", borderBottom: "22px solid #FFC814", lineHeight: 0.8 }}>web</span>
            </div>
            <div style={{ display: "flex", fontSize: 132, lineHeight: 0.95, fontStyle: "italic" }}>developer</div>
          </div>
          <div
            style={{
              display: "flex",
              alignItems: "flex-end",
              justifyContent: "center",
              width: 280,
              height: 280,
              borderRadius: 140,
              background: "#FFC814",
              border: "3px solid #141310",
              overflow: "hidden",
            }}
          >
            <img src={headshotSrc} width={250} height={250} alt="" />
          </div>
        </div>
      </div>
    ),
    { ...size, fonts },
  );
}
