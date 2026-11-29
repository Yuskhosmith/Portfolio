import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeftIcon } from "@/components/icons";

export const metadata: Metadata = { title: "Page not found" };

export default function NotFound() {
  return (
    <section className="mt-28 mb-40 space-y-6">
      <p className="section-title">Error 404</p>
      <h1 className="text-text font-semibold text-4xl md:text-6xl leading-[1.1] tracking-[-0.035em]">Page not found.</h1>
      <p className="text-accent max-w-prose">
        The page you&apos;re looking for doesn&apos;t exist or has moved. Try one of these instead:
      </p>
      <div className="flex flex-wrap gap-2">
        <Link href="/v2" className="btn">
          <ArrowLeftIcon />
          Back home
        </Link>
        <Link href="/v2/work" className="btn">
          See my work
        </Link>
        <Link href="/v2/contact" className="btn">
          Contact me
        </Link>
      </div>
    </section>
  );
}
