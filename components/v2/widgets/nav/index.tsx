"use client";

import { useEffect, useLayoutEffect, useRef, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { cn } from "@/lib/utils";
import { getMotion } from "@/lib/motion/loader";
import ThemeToggle from "@/components/v2/widgets/theme-toggle";

const links = [
  { name: "Home", link: "/v2" },
  { name: "Work", link: "/v2/work" },
  { name: "About", link: "/v2/about" },
  { name: "Contact", link: "/v2/contact" },
];

type FlipState = ReturnType<NonNullable<ReturnType<typeof getMotion>>["Flip"]["getState"]>;

const Nav = () => {
  const pathname = usePathname();
  const [isScrolled, setIsScrolled] = useState(false);
  const navRef = useRef<HTMLElement>(null);
  const flipState = useRef<FlipState | null>(null);

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 8);
    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const captureIndicator = () => {
    const motion = getMotion();
    const el = navRef.current?.querySelector("[data-flip-id='nav-indicator']");
    flipState.current = motion && el ? motion.Flip.getState(el) : null;
  };

  useLayoutEffect(() => {
    const motion = getMotion();
    const state = flipState.current;
    flipState.current = null;
    const indicator = navRef.current?.querySelector("[data-flip-id='nav-indicator']");
    if (!motion || !state || !indicator || motion.prefersReducedMotion()) return;
    const tween = motion.Flip.from(state, { targets: indicator, duration: 0.4, ease: "power3.inOut" });
    return () => {
      tween.progress(1).kill();
    };
  }, [pathname]);

  return (
    <header
      className={cn(
        "fixed top-0 left-0 right-0 z-50 pb-4 w-full border-b transition-colors duration-300",
        isScrolled ? "bg-background/70 backdrop-blur-md border-border" : "bg-transparent border-transparent",
      )}
    >
      <p className="mb-4 border-b border-border bg-secondary px-4 py-2 text-center text-xs text-primary">
        You&apos;re viewing <span className="font-semibold text-text">Portfolio v2</span>, an archived edition of this site.{" "}
        <Link href="/" className="whitespace-nowrap font-medium text-text underline underline-offset-2 hover:opacity-80">
          Back to the current site →
        </Link>
      </p>
      <div className="mx-auto flex w-fit items-center gap-2">
        <nav
          ref={navRef}
          aria-label="Main"
          className="bg-secondary border border-border shadow-card rounded-full p-1 flex justify-center w-fit text-xs md:text-sm"
        >
          {links.map((link) => {
            const isActive = pathname === link.link;
            return (
              <Link
                href={link.link}
                key={link.link}
                aria-current={isActive ? "page" : undefined}
                onClick={isActive ? undefined : captureIndicator}
                className={cn(
                  "relative isolate rounded-full px-4 md:px-5 py-3 font-medium transition-colors duration-300",
                  isActive ? "text-background" : "text-primary hover:text-text",
                )}
              >
                {isActive && (
                  <span
                    data-flip-id="nav-indicator"
                    aria-hidden="true"
                    className="absolute inset-0 -z-10 rounded-full bg-text"
                  />
                )}
                {link.name}
              </Link>
            );
          })}
        </nav>
        <ThemeToggle />
      </div>
    </header>
  );
};

export default Nav;
