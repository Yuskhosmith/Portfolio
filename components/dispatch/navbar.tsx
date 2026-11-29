"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import EditionToggle from "./edition-toggle";

const LINKS = [
  { name: "Front Page", href: "/", section: "front" },
  { name: "Work", href: "/work", section: "work" },
  { name: "The Route", href: "/#route", section: "route" },
  { name: "Index", href: "/#index", section: "index" },
  { name: "Classifieds", href: "/#classifieds", section: "classifieds" },
];

const Navbar = () => {
  const pathname = usePathname();
  const navRef = useRef<HTMLElement>(null);
  const [stuck, setStuck] = useState(false);
  const [more, setMore] = useState(false);
  const [section, setSection] = useState("front");

  useEffect(() => {
    const mast = document.getElementById("masthead");
    if (!mast) return;
    const io = new IntersectionObserver(([entry]) => setStuck(!entry.isIntersecting));
    io.observe(mast);
    return () => io.disconnect();
  }, []);

  useEffect(() => {
    if (pathname !== "/") return;
    const targets = LINKS.map((l) => document.getElementById(l.section)).filter((el): el is HTMLElement => !!el);
    const onScroll = () => {
      const line = window.innerHeight * 0.35;
      let current = "front";
      for (const el of targets) if (el.getBoundingClientRect().top <= line) current = el.id;
      setSection(current);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, [pathname]);

  useEffect(() => {
    const nav = navRef.current;
    if (!nav) return;
    const update = () => setMore(nav.scrollLeft + nav.clientWidth < nav.scrollWidth - 4);
    const ro = new ResizeObserver(update);
    ro.observe(nav);
    nav.addEventListener("scroll", update, { passive: true });
    return () => {
      ro.disconnect();
      nav.removeEventListener("scroll", update);
    };
  }, []);

  useEffect(() => {
    const nav = navRef.current;
    const active = nav?.querySelector<HTMLElement>("[aria-current]");
    if (!nav || !active || nav.scrollWidth <= nav.clientWidth) return;
    const left = active.offsetLeft - nav.offsetLeft;
    if (left < nav.scrollLeft || left + active.offsetWidth > nav.scrollLeft + nav.clientWidth) {
      nav.scrollTo({ left: left - 16, behavior: "smooth" });
    }
  }, [section, pathname]);

  const isActive = (link: (typeof LINKS)[number]) =>
    pathname === "/" ? section === link.section : pathname.startsWith(link.href) && link.href !== "/";

  return (
    <div className="d-bar" data-stuck={stuck}>
      <div className="d-wrap d-bar__in">
        <Link href="/" className="d-bar__logo" tabIndex={stuck ? 0 : -1} aria-hidden={!stuck}>
          The <i>YSK</i> Dispatch
        </Link>
        <nav ref={navRef} aria-label="Sections" className="d-nav" data-more={more}>
          {LINKS.map((link) => (
            <Link key={link.name} href={link.href} aria-current={isActive(link) ? "page" : undefined}>
              {link.name}
            </Link>
          ))}
        </nav>
        <EditionToggle />
      </div>
    </div>
  );
};

export default Navbar;
