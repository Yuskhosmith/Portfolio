import Image from "next/image";
import { ArrowUpRightIcon, GitHubIcon } from "@/components/icons";
import { SITE, SOCIALS, TECHNOLOGIES } from "@/lib/data";
import { currentRole, currentStudy } from "@/lib/dispatch";

const delay = (ms: number) => ({ "--delay": `${ms}ms` }) as React.CSSProperties;

const RING = `${SITE.name.toUpperCase()} ✺ SOFTWARE ENGINEER ✺ ${SITE.location.toUpperCase()} ✺ `;

const Title = () => (
  <h1 className="d-title" aria-label="Full-stack web developer">
    <span className="d-title__line" aria-hidden="true">
      <span className="d-word" style={delay(120)}>
        Full-stack&nbsp;
      </span>
      <span className="d-word" style={delay(190)}>
        <span className="d-mark">web</span>
      </span>
    </span>
    <span className="d-title__line" aria-hidden="true">
      <span className="d-word" style={delay(260)}>
        <i>developer</i>
      </span>
    </span>
  </h1>
);

const Sticker = () => (
  <div className="d-sticker">
    <svg className="d-sticker__ring" viewBox="0 0 330 330" aria-hidden="true">
      <defs>
        <path id="ring" d="M165,165 m-150,0 a150,150 0 1,1 300,0 a150,150 0 1,1 -300,0" />
      </defs>
      <text>
        <textPath href="#ring">{RING}</textPath>
      </text>
    </svg>
    <div className="d-sticker__disc">
      <Image
        src="/images/headshot.png"
        alt={`Illustrated portrait of ${SITE.name}`}
        width={398}
        height={398}
        sizes="(max-width: 767px) 160px, 260px"
        loading="eager"
        fetchPriority="high"
      />
    </div>
  </div>
);

const Ticker = () => {
  const stack = TECHNOLOGIES.flatMap((g) => g.items).filter((t) => t.daily || t.kind === "data" || t.kind === "cloud");
  const items = [
    ...(SITE.openToWork ? ["Available for interesting work"] : []),
    ...stack.map((t) => t.name),
    `Based in ${SITE.location.split(",")[0]}`,
  ];
  return (
    <div className="d-ticker">
      <p className="sr-only">{items.join(", ")}</p>
      <div className="d-ticker__track" aria-hidden="true">
        {[0, 1].map((copy) =>
          items.map((item) => (
            <span key={`${copy}-${item}`} className="d-ticker__item" aria-hidden="true">
              {item}
            </span>
          )),
        )}
      </div>
    </div>
  );
};

const Hero = () => {
  const role = currentRole();
  const study = currentStudy();

  return (
    <section id="front" aria-label="Front page">
      <div className="d-wrap">
        <div className="d-hero">
          <div className="d-hero__text">
            <p className="d-kicker d-fade" style={delay(0)}>
              <span className="d-hl">Profile</span>Hi, I am {SITE.name}
            </p>
            <Title />
          </div>
          <Sticker />
        </div>

        <div className="d-cols d-fade" style={delay(420)}>
          <div>
            <p className="d-stand">{SITE.intro}</p>
            <div className="d-btns">
              <a href={SOCIALS.resume} target="_blank" rel="noreferrer noopener" className="d-btn d-btn--fill" data-magnetic>
                Read the résumé <ArrowUpRightIcon className="d-ic" />
              </a>
              <a href={SOCIALS.github} target="_blank" rel="noreferrer noopener" className="d-btn" data-magnetic>
                <GitHubIcon className="d-ic" /> GitHub
              </a>
            </div>
          </div>
          <div className="d-box">
            <h2 className="d-kicker">Currently</h2>
            <p>
              {role && (
                <>
                  <b>{role.title}</b> at {role.company}.
                </>
              )}
              {study && (
                <>
                  <br />
                  Studying for a <b>{study.course}</b> at {study.school}.
                </>
              )}
            </p>
          </div>
          <div className="d-box">
            <h2 className="d-kicker">Status</h2>
            {SITE.openToWork ? (
              <>
                <p>Open to interesting problems and good teams.</p>
                <span className="d-stamp">
                  <span className="d-stamp__dot" aria-hidden="true" />
                  OPEN TO WORK
                </span>
              </>
            ) : (
              <p>Not looking right now, but always happy to talk.</p>
            )}
          </div>
        </div>
      </div>
      <Ticker />
    </section>
  );
};

export default Hero;
