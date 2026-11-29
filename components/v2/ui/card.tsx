import Link from "next/link";
import Image from "next/image";
import type { ReactNode } from "react";
import { ArrowUpRightIcon } from "@/components/icons";
import { cn } from "@/lib/utils";

const isExternal = (href: string) => /^https?:\/\//.test(href);

type CardProps = {
  title: string;
  tagline: string;
  href: string;
};

const Card = ({ title, tagline, href }: CardProps) => (
  <Link href={href} className="card-base card-link group">
    <div className="flex gap-2 items-center justify-between">
      <h3 className="text-text font-medium">{title}</h3>
      <ArrowUpRightIcon className="h-4 w-4 shrink-0 text-accent transition group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-text" />
    </div>
    <p className="text-primary text-sm">{tagline}</p>
  </Link>
);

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

type ContactCardProps = { name: string; tagline: string; link: string; icon: ReactNode };

export const ContactCard = ({ name, tagline, link, icon }: ContactCardProps) => {
  const external = isExternal(link);
  return (
    <a
      href={link}
      className="card-base card-link !flex-row items-center justify-between gap-2"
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
