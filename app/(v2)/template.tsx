"use client";

import { useLayoutEffect, useRef } from "react";
import { getMotion } from "@/lib/motion/loader";

export default function Template({ children }: { children: React.ReactNode }) {
  const ref = useRef<HTMLDivElement>(null);

  useLayoutEffect(() => {
    const motion = getMotion();
    if (!motion || !ref.current || motion.prefersReducedMotion()) return;
    const tween = motion.gsap.fromTo(
      ref.current,
      { autoAlpha: 0, y: 8 },
      { autoAlpha: 1, y: 0, duration: 0.28, ease: "power2.out", clearProps: "all" },
    );
    return () => {
      tween.kill();
    };
  }, []);

  return <div ref={ref}>{children}</div>;
}
