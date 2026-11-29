import type { Metadata } from "next";
import "./dispatch.css";
import Masthead from "@/components/dispatch/masthead";
import Navbar from "@/components/dispatch/navbar";
import Colophon from "@/components/dispatch/colophon";
import MotionRoot from "@/components/motion/motion-root";
import { fontVariables } from "@/lib/fonts";
import { editionInitScript } from "@/lib/theme";
import { SITE, SOCIALS } from "@/lib/data";

export const metadata: Metadata = {
  metadataBase: new URL(SITE.url),
  title: {
    default: SITE.title,
    template: `%s | ${SITE.name}`,
  },
  description: SITE.description,
  authors: [{ name: SITE.name, url: SITE.url }],
  creator: SITE.name,
  openGraph: {
    type: "website",
    siteName: SITE.name,
    title: SITE.title,
    description: SITE.description,
    locale: "en_US",
  },
  twitter: {
    card: "summary_large_image",
    title: SITE.title,
    description: SITE.description,
    creator: "@yuskhosmith",
  },
  icons: {
    icon: "/favicon.ico",
    apple: "/logo192.png",
  },
};

const personJsonLd = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: SITE.name,
  url: SITE.url,
  jobTitle: "Software Engineer",
  image: `${SITE.url}/images/headshot.png`,
  address: { "@type": "PostalAddress", addressLocality: SITE.location.split(",")[0], addressCountry: "NG" },
  alumniOf: "Lagos State University",
  sameAs: [SOCIALS.github, SOCIALS.linkedin, SOCIALS.x, SOCIALS.instagram],
};

export default function DispatchLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className={fontVariables} data-scroll-behavior="smooth" suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: editionInitScript }} />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(personJsonLd) }} />
      </head>
      <body id="top" suppressHydrationWarning>
        <a href="#main" className="d-skip">
          Skip to content
        </a>
        <Masthead />
        <Navbar />
        <main id="main" tabIndex={-1} style={{ outline: "none" }}>
          {children}
        </main>
        <Colophon />
        <MotionRoot />
      </body>
    </html>
  );
}
