import type { Project } from "@/lib/data";

export const primaryHref = (p: Project) => p.link ?? p.github ?? "/work";

export const isExternal = (href: string) => /^https?:\/\//.test(href);

export const externalProps = (href: string) =>
  isExternal(href) ? { target: "_blank", rel: "noreferrer noopener" } : {};
