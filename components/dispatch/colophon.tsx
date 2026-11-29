import Link from "next/link";
import { SITE, SOCIALS } from "@/lib/data";

const ELSEWHERE = [
  { name: "GitHub", href: SOCIALS.github },
  { name: "LinkedIn", href: SOCIALS.linkedin },
  { name: "X", href: SOCIALS.x },
  { name: "Instagram", href: SOCIALS.instagram },
];

const Colophon = () => (
  <footer>
    <div className="d-wrap d-colo">
      <p>
        <b>Colophon.</b> Set in Instrument Serif, Inter &amp; JetBrains Mono. Printed daily in{" "}
        {SITE.location.split(",")[0]} on Next.js.
        <br />
        <b>Previous edition:</b>{" "}
        <Link href="/v2" className="d-link">
          Portfolio v2 →
        </Link>
      </p>
      <p>
        <b>Elsewhere.</b>{" "}
        {ELSEWHERE.map((s, i) => (
          <span key={s.name}>
            {i > 0 && " · "}
            <a href={s.href} target="_blank" rel="noreferrer noopener">
              {s.name}
            </a>
          </span>
        ))}
      </p>
      <p className="d-colo__r">
        <b>
          © {new Date().getFullYear()} {SITE.name}.
        </b>
        <br />
        <a href="#top">↑ Back to the front page</a>
      </p>
    </div>
    <p className="d-sig" aria-hidden="true">
      {SITE.name.split(" ")[0]} <i>{SITE.name.split(" ").slice(1).join(" ")}</i>
    </p>
  </footer>
);

export default Colophon;
