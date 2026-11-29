import type { Metadata } from "next";
import Image from "next/image";
import { GitHubIcon, LinkIcon } from "@/components/icons";
import { PROJECTS } from "@/lib/v2/data";
import { cn } from "@/lib/utils";

export const metadata: Metadata = {
  title: "Work",
  description: "Projects built by Yusuf Opoola — from a learning management system to a video-sharing platform.",
};

export default function Work() {
  return (
    <>
      <header className="space-y-2 mt-28 mb-12">
        <h1 className="text-text font-semibold text-4xl md:text-6xl leading-[1.1] tracking-[-0.035em]">Work.</h1>
        <p className="text-accent">Check out the projects I worked on!</p>
      </header>
      {PROJECTS.map((item, index) => (
        <section
          key={item.name}
          data-project
          aria-labelledby={`project-${index}`}
          className={cn("grid md:grid-cols-2 gap-8 md:gap-12 items-center", index === 0 ? "mt-24 mb-42" : "my-42")}
        >
          <div data-anim="project" data-project-text className="space-y-4 text-accent">
            {item.tag && (
              <span className="inline-flex w-max items-center rounded-full border border-border bg-secondary px-3 py-1 text-xs font-medium text-primary">
                {item.tag}
              </span>
            )}
            <h2 id={`project-${index}`} className="text-4xl text-text font-bold tracking-[-0.025em]">{item.name}</h2>
            <p>{item.tagline}</p>
            <div className="flex flex-wrap gap-2">
              {item.link && (
                <a href={item.link} target="_blank" rel="noreferrer noopener" className="btn">
                  <LinkIcon />
                  <span>Visit<span className="sr-only"> {item.name}</span></span>
                </a>
              )}
              {item.github && (
                <a href={item.github} target="_blank" rel="noreferrer noopener" className="btn">
                  <GitHubIcon />
                  <span>GitHub<span className="sr-only"> repository for {item.name}</span></span>
                </a>
              )}
            </div>
          </div>

          <figure
            data-anim="project"
            data-project-media
            className={cn(
              "w-full overflow-hidden rounded-[14px] border border-border",
              index % 2 === 1 && "md:order-first",
            )}
          >
            <Image
              src={item.img}
              alt={`${item.name} screenshot`}
              width={1200}
              height={750}
              sizes="(min-width: 768px) 50vw, 100vw"
              loading={index === 0 ? "eager" : "lazy"}
              fetchPriority={index === 0 ? "high" : "auto"}
              draggable={false}
              className="block w-full h-auto object-cover scale-110"
            />
          </figure>
        </section>
      ))}
    </>
  );
}
