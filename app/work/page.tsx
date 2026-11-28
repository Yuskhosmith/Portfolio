import type { Metadata } from "next";
import Image from "next/image";
import { GitHubIcon, LinkIcon } from "@/components/icons";
import { PROJECTS } from "@/lib/data";
import { cn } from "@/lib/utils";

export const metadata: Metadata = {
  title: "Work",
  description: "Projects built by Yusuf Opoola — from a learning management system to a video-sharing platform.",
  alternates: { canonical: "/work" },
};

export default function Work() {
  return (
    <>
      <header className="space-y-2 mt-28 mb-12">
        <h1 className="text-text font-semibold text-4xl md:text-6xl leading-normal">Work.</h1>
        <p className="text-accent">Check out the projects I worked on!</p>
      </header>
      {PROJECTS.map((item, index) => (
        <section
          key={item.name}
          data-reveal
          aria-labelledby={`project-${index}`}
          className={cn("grid md:grid-cols-2 gap-8 md:gap-12 items-center", index === 0 ? "mt-24 mb-42" : "my-42")}
        >
          <div className="space-y-4 text-accent">
            {item.tag && (
              <span className="bg-blue-600/10 block w-max text-sm rounded-lg px-4 text-blue-500 py-1.5">
                {item.tag}
              </span>
            )}
            <h2 id={`project-${index}`} className="text-4xl text-text font-bold">{item.name}</h2>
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

          <figure className={cn("w-full h-full overflow-hidden", index % 2 === 1 && "md:order-first")}>
            <Image
              src={item.img}
              alt={`${item.name} screenshot`}
              width={1200}
              height={750}
              sizes="(min-width: 768px) 50vw, 100vw"
              draggable={false}
              className="object-cover w-full h-auto rounded-md border border-white/10"
            />
          </figure>
        </section>
      ))}
    </>
  );
}
