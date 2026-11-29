import type { Metadata, Viewport } from "next";
import { Inter } from "next/font/google";
import "./v2.css";
import Nav from "@/components/v2/widgets/nav";
import Footer from "@/components/v2/widgets/footer";
import MotionRoot from "@/components/motion/motion-root";
import { themeInitScript } from "@/lib/theme";
import { SITE } from "@/lib/v2/data";

const inter = Inter({ subsets: ["latin"], variable: "--font-inter" });

export const metadata: Metadata = {
  metadataBase: new URL(SITE.url),
  title: {
    default: "Portfolio v2 — Yusuf Opoola",
    template: `%s | Portfolio v2 — ${SITE.name}`,
  },
  robots: { index: false, follow: true },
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

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: dark)", color: "#0A0A0A" },
    { media: "(prefers-color-scheme: light)", color: "#FAFAFA" },
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={inter.variable} data-scroll-behavior="smooth" suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeInitScript }} />
      </head>
      <body id="top" suppressHydrationWarning>
        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[60] focus:rounded-lg focus:bg-text focus:px-4 focus:py-2 focus:text-background"
        >
          Skip to content
        </a>
        <Nav />
        <main id="main" tabIndex={-1} className="mx-auto max-w-[1024px] w-11/12 pt-9 focus:outline-none">
          {children}
        </main>
        <Footer />
        <MotionRoot />
      </body>
    </html>
  );
}
