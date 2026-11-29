import Image from "next/image";
import Link from "next/link";
import { ArrowUpRightIcon } from "@/components/icons";
import { PROJECTS, type Project } from "@/lib/data";
import { externalProps, primaryHref } from "./project-link";
import ThumbFollow from "./thumb-follow";

const pad = (n: number) => String(n).padStart(2, "0");

const meta = (p: Project) => [p.tag, ...p.labels].filter(Boolean).join(" · ");

const Cover = ({ project }: { project: Project }) => {
  const href = primaryHref(project);
  return (
    <div className="d-feature">
      <a href={href} {...externalProps(href)} className="d-print" data-develop aria-label={`Visit ${project.name}`}>
        <span className="d-tape" aria-hidden="true" />
        <span className="d-print__img">
          <Image
            src={project.img}
            alt={`${project.name} screenshot`}
            width={1200}
            height={750}
            sizes="(max-width: 900px) 92vw, 680px"
          />
        </span>
        <span className="d-print__cap" aria-hidden="true">
          Fig. 01 — {project.name}, {project.tagline.replace(/^An? /, "").replace(/\.$/, "")}
        </span>
      </a>
      <div className="d-feature__text" data-anim="reveal">
        <span className="d-outline" aria-hidden="true">
          01
        </span>
        <p className="d-kicker">
          <span className="d-hl">Cover story</span>
          {project.tag}
        </p>
        <h3>{project.name}</h3>
        <p>{project.tagline}</p>
        <div className="d-btns">
          {project.link && (
            <a href={project.link} {...externalProps(project.link)} className="d-btn d-btn--fill" data-magnetic>
              Visit the site <ArrowUpRightIcon className="d-ic" />
            </a>
          )}
          {project.github && (
            <a href={project.github} {...externalProps(project.github)} className="d-btn" data-magnetic>
              Source on GitHub
            </a>
          )}
          <Link href={`/work#${project.slug}`} className="d-btn" data-magnetic>
            Read the feature
          </Link>
        </div>
      </div>
    </div>
  );
};

const Row = ({ project, n }: { project: Project; n: number }) => {
  const href = primaryHref(project);
  return (
    <a href={href} {...externalProps(href)} className="d-row" data-anim="reveal">
      <span className="d-row__n">{pad(n)}</span>
      <h3>{project.name}</h3>
      <p>{project.tagline}</p>
      <span className="d-row__t">{meta(project)}</span>
      <span className="d-row__ar" aria-hidden="true">
        ↗
      </span>
      <span className="d-thumb" aria-hidden="true">
        <Image src={project.img} alt="" width={400} height={250} sizes="200px" />
      </span>
    </a>
  );
};

const SelectedWork = () => {
  const [cover, ...rest] = PROJECTS;
  return (
    <section id="work" className="d-section" aria-labelledby="work-title">
      <div className="d-wrap">
        <div className="d-head">
          <h2 id="work-title">
            Selected <i>work</i>
          </h2>
          <span className="d-head__num">§ 02 — Features</span>
        </div>
        <Cover project={cover} />
        <ThumbFollow>
          {rest.map((p, i) => (
            <Row key={p.slug} project={p} n={i + 2} />
          ))}
        </ThumbFollow>
        <div className="d-more">
          <Link href="/work" className="d-btn" data-magnetic>
            Every project, in print →
          </Link>
        </div>
      </div>
    </section>
  );
};

export default SelectedWork;
export { meta, pad };
