import type { Metadata } from "next";
import Hero from "@/components/v2/sections/hero";
import Pages from "@/components/v2/sections/pages";
import Experience from "@/components/v2/sections/experience";
import Technologies from "@/components/v2/sections/technologies";

export const revalidate = 86400;

export const metadata: Metadata = { title: { absolute: "Portfolio v2 — Yusuf Opoola" } };
export default function Home() {
  return (
    <>
      <Hero />
      <Pages />
      <Experience />
      <Technologies />
    </>
  );
}
