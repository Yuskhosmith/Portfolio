import type { Metadata } from "next";
import Image from "next/image";
import { ArrowUpRightIcon, GitHubIcon } from "@/components/icons";
import { meta, pad } from "@/components/dispatch/selected-work";
import { externalProps, isExternal } from "@/components/dispatch/project-link";
import { PROJECTS } from "@/lib/data";

export const metadata: Metadata = {
  title: "Work",
  description: "Projects built by Yusuf Opoola, from a learning management system to a video-sharing platform.",
  alternates: { canonical: "/work" },
};

export default function Work() {
  return (
    <div className="d-wrap d-page-head">
      <div className="d-head">
        <h1>
          Every <i>project</i>
        </h1>
        <span className="d-head__num">§ Features — {PROJECTS.length} stories</span>
      </div>
      <p className="d-dek">
        The full archive: shipped products, coursework and the previous edition of this site.
      </p>
      {PROJECTS.map((p, i) => (
        <article key={p.slug} id={p.slug} className="d-spread" data-project aria-labelledby={`${p.slug}-title`}>
          <figure className={i % 2 ? "d-print d-print--r" : "d-print"} data-project-media>
            <span className="d-tape" aria-hidden="true" />
            <span className="d-print__img" style={{ display: "block" }}>
              <Image
                src={p.img}
                alt={`${p.name} screenshot`}
                width={1200}
                height={750}
                sizes="(max-width: 900px) 92vw, 680px"
                loading={i === 0 ? "eager" : "lazy"}
                fetchPriority={i === 0 ? "high" : "auto"}
              />
            </span>
            <figcaption className="d-print__cap">
              Fig. {pad(i + 1)} — {p.name}
            </figcaption>
          </figure>
          <div className="d-spread__text" data-project-text>
            <p className="d-kicker">
              <span className="d-hl">{pad(i + 1)}</span>
              {meta(p)}
            </p>
            <h2 id={`${p.slug}-title`}>{p.name}</h2>
            <p>{p.tagline}</p>
            <div className="d-btns">
              {p.link && (
                <a href={p.link} {...externalProps(p.link)} className="d-btn d-btn--fill" data-magnetic>
                  {isExternal(p.link) ? "Visit the site" : "Open this edition"} <ArrowUpRightIcon className="d-ic" />
                  <span className="sr-only">: {p.name}</span>
                </a>
              )}
              {p.github && (
                <a href={p.github} {...externalProps(p.github)} className="d-btn" data-magnetic>
                  <GitHubIcon className="d-ic" /> Source
                  <span className="sr-only"> code for {p.name}</span>
                </a>
              )}
            </div>
          </div>
        </article>
      ))}
    </div>
  );
}
