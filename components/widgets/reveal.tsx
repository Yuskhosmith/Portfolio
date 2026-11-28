"use client";

import { useEffect } from "react";
import { usePathname } from "next/navigation";

/**
 * Fades in every element marked with `data-reveal` as it scrolls into view.
 * Content stays visible without JS, and the CSS skips the motion when the
 * visitor prefers reduced motion.
 */
const Reveal = () => {
  const pathname = usePathname();

  useEffect(() => {
    const elements = document.querySelectorAll<HTMLElement>("[data-reveal]:not(.revealed)");
    if (!("IntersectionObserver" in window)) {
      elements.forEach((el) => el.classList.add("revealed"));
      return;
    }
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("revealed");
            observer.unobserve(entry.target);
          }
        });
      },
      { rootMargin: "0px 0px -10% 0px" },
    );
    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, [pathname]);

  return null;
};

export default Reveal;
