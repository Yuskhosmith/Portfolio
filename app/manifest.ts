import { SITE } from "@/lib/data";
import type { MetadataRoute } from "next";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "The YSK Dispatch — Yusuf Opoola",
    short_name: "YSK",
    description: SITE.description,
    start_url: "/",
    display: "standalone",
    background_color: "#F3EEE3",
    theme_color: "#F3EEE3",
    icons: [
      {
        src: "/favicon.ico",
        sizes: "64x64 32x32 24x24 16x16",
        type: "image/x-icon",
      },
      {
        src: "/logo192.png",
        type: "image/png",
        sizes: "192x192",
      },
      {
        src: "/logo512.png",
        type: "image/png",
        sizes: "512x512",
      },
    ],
  };
}
