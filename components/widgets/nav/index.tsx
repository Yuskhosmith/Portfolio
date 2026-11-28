"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { cn } from "@/lib/utils";
import ThemeToggle from "@/components/widgets/theme-toggle";

const links = [
  { name: "Home", link: "/" },
  { name: "Work", link: "/work" },
  { name: "About", link: "/about" },
  { name: "Contact", link: "/contact" },
];

const Nav = () => {
  const pathname = usePathname();
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 8);
    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <header
      className={cn(
        "fixed top-0 left-0 right-0 z-50 py-4 w-full border-b transition-colors duration-300",
        isScrolled
          ? "bg-background/70 backdrop-blur-md border-border"
          : "bg-transparent border-transparent",
      )}
    >
      <div className="mx-auto flex w-fit items-center gap-2">
        <nav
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
                className={cn(
                  "rounded-full px-4 md:px-5 py-3 font-medium transition-colors",
                  isActive ? "bg-text text-background" : "text-primary hover:text-text",
                )}
              >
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
