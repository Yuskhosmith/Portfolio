import type { Metadata } from "next";
import Link from "next/link";
import "./(dispatch)/dispatch.css";
import { fontVariables } from "@/lib/fonts";
import { editionInitScript } from "@/lib/theme";

export const metadata: Metadata = {
  title: "Page not found | Yusuf Opoola",
  description: "This page doesn't exist.",
};

export default function GlobalNotFound() {
  return (
    <html lang="en" className={fontVariables} suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: editionInitScript }} />
      </head>
      <body suppressHydrationWarning>
        <header className="d-wrap d-mast">
          <div className="d-mast__top">
            <p className="d-mast__meta">Stop press</p>
            <Link href="/" className="d-logo">
              The <i>YSK</i> Dispatch
            </Link>
            <p className="d-mast__meta d-mast__meta--r">Error 404</p>
          </div>
          <div className="d-dbl" />
        </header>
        <main className="d-wrap d-404">
          <p className="d-kicker">
            <span className="d-hl">Correction</span>Page not found
          </p>
          <h1>
            This page was <i>never printed.</i>
          </h1>
          <p>
            An earlier link pointed to a page that doesn&apos;t exist, or it has moved. We regret the error.
          </p>
          <div className="d-btns">
            <Link href="/" className="d-btn d-btn--fill">
              Back to the front page
            </Link>
            <Link href="/work" className="d-btn">
              See the work
            </Link>
            <Link href="/#classifieds" className="d-btn">
              Get in touch
            </Link>
          </div>
        </main>
      </body>
    </html>
  );
}
