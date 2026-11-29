import Image from "next/image";
import Link from "next/link";
import { ArrowUpRightIcon, GitHubIcon } from "@/components/icons";
import { SITE, SOCIALS } from "@/lib/v2/data";

const TITLE_LINES = ["Full-stack web", "developer"];

const delay = (ms: number) => ({ "--delay": `${ms}ms` }) as React.CSSProperties;

const Title = () => {
  let word = 0;
  return (
    <h1
      aria-label={TITLE_LINES.join(" ")}
      className="mt-2.5 text-4xl md:text-6xl font-semibold leading-[1.05] tracking-[-0.035em] text-text"
    >
      {TITLE_LINES.map((line) => (
        <span key={line} aria-hidden="true" className="block overflow-hidden pb-[0.06em] -mb-[0.06em]">
          {line.split(" ").map((w, i, words) => (
            <span key={w} className="hero-word" style={delay(120 + 60 * word++)}>
              {w}
              {i < words.length - 1 && "\u00a0"}
            </span>
          ))}
        </span>
      ))}
    </h1>
  );
};

const Hero = () => (
  <section className="flex flex-col-reverse mt-32 mb-16 py-10 md:flex-row md:justify-between justify-center items-center gap-10">
    <div className="md:w-8/12 text-center md:text-left">
      {SITE.openToWork && (
        <span style={delay(0)} className="hero-fade mb-5 inline-flex items-center gap-2 rounded-full border border-border bg-secondary px-3 py-1 text-xs font-medium text-primary">
          <span className="h-[7px] w-[7px] rounded-full bg-green-500" aria-hidden="true" />
          Open to new opportunities
        </span>
      )}
      <p style={delay(60)} className="hero-fade text-lg md:text-xl font-semibold text-accent">
        Hi, I am <span className="text-text">{SITE.name}</span>
      </p>
      <Title />
      <p style={delay(400)} className="hero-fade mt-4 max-w-[470px] text-base leading-relaxed text-primary mx-auto md:mx-0">{SITE.intro}</p>
      <div style={delay(500)} className="hero-fade mt-6 flex flex-wrap items-center justify-center md:justify-start gap-2.5">
        <a href={SOCIALS.resume} target="_blank" rel="noreferrer noopener" data-magnetic className="btn btn-primary">
          Resume
          <ArrowUpRightIcon className="h-3.5 w-3.5" />
        </a>
        <a href={SOCIALS.github} target="_blank" rel="noreferrer noopener" data-magnetic className="btn">
          <GitHubIcon className="h-4 w-4 text-text" />
          GitHub
        </a>
        <Link href="/v2/contact" data-magnetic className="btn">
          Contact
        </Link>
      </div>
    </div>

    <div className="hero-pop grid h-[190px] w-[190px] shrink-0 place-items-center rounded-[28px] border border-border bg-secondary shadow-card"
      style={delay(100)}
    >
      <Image
        className="h-40 w-40 object-cover"
        src="/images/headshot.png"
        alt="Portrait of Yusuf Opoola"
        width={160}
        height={160}
        loading="eager"
        fetchPriority="high"
      />
    </div>
  </section>
);

export default Hero;
