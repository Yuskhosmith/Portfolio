import Link from "next/link";
import Image from "next/image";
import type { ReactNode } from "react";
import { ArrowUpRightIcon } from "@/components/icons";
import { cn } from "@/lib/utils";

const isExternal = (href: string) => /^https?:\/\//.test(href);

type CardProps = {
  title: string;
  tagline: string;
  date?: string;
  href?: string;
  badge?: string;
};

const Card = ({ title, tagline, date, href, badge }: CardProps) => {
  const content = (
    <>
      <div className="flex gap-2 items-center justify-between">
        <h3 className="text-text">{title}</h3>
        {date && <span className="text-sm text-accent shrink-0">{date}</span>}
        {href && (
          <ArrowUpRightIcon className="h-4 w-4 shrink-0 text-accent transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-text" />
        )}
      </div>
      <p className="text-primary text-sm flex flex-wrap items-center gap-2">
        <span>{tagline}</span>
        {badge && (
          <span className="rounded-full border border-accent/40 px-2 py-0.5 text-xs text-accent">{badge}</span>
        )}
      </p>
    </>
  );

  return href ? (
    <Link href={href} className="card-base group hover:border-text/60">
      {content}
    </Link>
  ) : (
    <div className="card-base">{content}</div>
  );
};

export default Card;

type TechCardProps = { name: string; src?: string; icon?: ReactNode; invertOnDark?: boolean };

export const TechCard = ({ name, src, icon, invertOnDark }: TechCardProps) => (
  <li className="p-4 border border-accent rounded-md flex gap-2 justify-center bg-secondary space-x-4">
    <div className="rounded-lg flex">
      {src ? (
        <Image
          src={src}
          alt=""
          width={20}
          height={20}
          unoptimized
          className={cn("flex-shrink-0 h-5 w-5", invertOnDark && "dark-invert")}
        />
      ) : (
        icon
      )}
    </div>
    <span className="flex-1 truncate text-sm text-text">{name}</span>
  </li>
);

type PillProps = { name: string; icon: ReactNode; link: string };

export const Pill = ({ name, icon, link }: PillProps) => (
  <a href={link} target="_blank" rel="noreferrer noopener" className="btn">
    {icon}
    <span className="text-sm font-medium">{name}</span>
  </a>
);

type ContactCardProps = { name: string; tagline: string; link: string; icon: ReactNode };

export const ContactCard = ({ name, tagline, link, icon }: ContactCardProps) => {
  const external = isExternal(link);
  return (
    <a
      href={link}
      className="group cursor-pointer flex items-center justify-between p-4 rounded-lg border border-accent/40 space-x-2 bg-secondary transition hover:drop-shadow-ds hover:border-accent"
      {...(external ? { target: "_blank", rel: "noreferrer noopener" } : {})}
    >
      <div className="overflow-x-hidden leading-relaxed space-y-2">
        <h2 className="font-medium text-text truncate">{name}</h2>
        <p className="text-primary text-sm line-clamp-2">{tagline}</p>
      </div>
      <div className="flex-shrink-0">{icon}</div>
    </a>
  );
};
