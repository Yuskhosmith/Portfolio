import { ArrowUpIcon, GitHubIcon, LinkedInIcon, XIcon } from "@/components/icons";
import { SITE, SOCIALS } from "@/lib/data";

const socials = [
  { name: "GitHub", link: SOCIALS.github, icon: <GitHubIcon className="h-5 w-5" /> },
  { name: "LinkedIn", link: SOCIALS.linkedin, icon: <LinkedInIcon className="h-5 w-5" /> },
  { name: "X", link: SOCIALS.x, icon: <XIcon className="h-5 w-5" /> },
];

const Footer = () => (
  <footer className="mt-24 border-t border-accent/20">
    <div className="mx-auto max-w-[1024px] w-11/12 py-8 flex flex-col-reverse gap-6 md:flex-row md:items-center md:justify-between text-sm text-accent">
      <div className="space-y-1 text-center md:text-left">
        <p>
          © {new Date().getFullYear()} {SITE.name}
        </p>
        <p>
          Inspired by{" "}
          <a href="https://www.eggsy.xyz" target="_blank" rel="noreferrer noopener" className="underline hover:text-text">
            Eggsy
          </a>{" "}
          &amp;{" "}
          <a
            href="https://www.robertligthart.com"
            target="_blank"
            rel="noreferrer noopener"
            className="underline hover:text-text"
          >
            Robert Ligthart
          </a>
        </p>
      </div>
      <div className="flex items-center justify-center gap-2">
        {socials.map((s) => (
          <a
            key={s.name}
            href={s.link}
            target="_blank"
            rel="noreferrer noopener"
            aria-label={s.name}
            title={s.name}
            className="grid place-items-center h-10 w-10 rounded-lg text-text hover:bg-secondary transition"
          >
            {s.icon}
          </a>
        ))}
        <a
          href="#top"
          className="ml-2 inline-flex items-center gap-1.5 rounded-lg px-3 py-2 text-text hover:bg-secondary transition"
        >
          <ArrowUpIcon />
          Back to top
        </a>
      </div>
    </div>
  </footer>
);

export default Footer;
