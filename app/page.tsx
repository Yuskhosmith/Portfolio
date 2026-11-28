import type { Metadata } from "next";
import Hero from "@/components/sections/hero";
import Pages from "@/components/sections/pages";
import Experience from "@/components/sections/experience";
import Technologies from "@/components/sections/technologies";

export const revalidate = 86400;

export const metadata: Metadata = { alternates: { canonical: "/" } };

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
