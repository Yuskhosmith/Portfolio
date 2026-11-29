import type { Metadata } from "next";
import Hero from "@/components/dispatch/hero";
import SelectedWork from "@/components/dispatch/selected-work";
import Route from "@/components/dispatch/route";
import IndexDiplomas from "@/components/dispatch/index-diplomas";
import Classifieds from "@/components/dispatch/classifieds";

export const revalidate = 86400;

export const metadata: Metadata = { alternates: { canonical: "/" } };

export default function FrontPage() {
  return (
    <>
      <Hero />
      <SelectedWork />
      <Route />
      <IndexDiplomas />
      <Classifieds />
    </>
  );
}
