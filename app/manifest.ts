import type { MetadataRoute } from "next";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "Yuskhosmith's Portfolio",
    short_name: "YSK",
    description: "Bringing Ideas to life, pixel by pixel, code by code 💡",
    start_url: "/",
    display: "standalone",
    background_color: "#fff",
    theme_color: "#fff",
    // "theme_color": "#000000",
    // "background_color": "#ffffff"
    icons: [
      {
        src: "favicon.ico",
        sizes: "64x64 32x32 24x24 16x16",
        type: "image/x-icon",
      },
      {
        src: "logo192.png",
        type: "image/png",
        sizes: "192x192",
      },
      {
        src: "logo512.png",
        type: "image/png",
        sizes: "512x512",
      },
    ],
  };
}
