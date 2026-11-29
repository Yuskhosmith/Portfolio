"use client";

import { Children, useId, useLayoutEffect, useRef, useState, type ReactNode } from "react";
import { getMotion } from "@/lib/motion/loader";
import { cn } from "@/lib/utils";

type ShowMoreProps = {
  children: ReactNode;
  initial: number;
  label: string;
};

const ShowMore = ({ children, initial, label }: ShowMoreProps) => {
  const [expanded, setExpanded] = useState(false);
  const id = useId();
  const listRef = useRef<HTMLUListElement>(null);
  const buttonRef = useRef<HTMLButtonElement>(null);
  const toggled = useRef(false);
  const items = Children.toArray(children);
  const hiddenCount = items.length - initial;

  useLayoutEffect(() => {
    if (!toggled.current) return;
    const motion = getMotion();
    const refresh = () => motion?.ScrollTrigger.refresh();

    if (!expanded) {
      const button = buttonRef.current;
      if (button && button.getBoundingClientRect().top < 0) button.scrollIntoView({ block: "center" });
      refresh();
      return;
    }

    const revealed = Array.from(listRef.current?.children ?? []).slice(initial);
    if (!motion || motion.prefersReducedMotion()) {
      refresh();
      return;
    }
    const tween = motion.gsap.from(revealed, {
      height: 0,
      autoAlpha: 0,
      duration: 0.45,
      ease: "power2.out",
      stagger: 0.05,
      clearProps: "height,opacity,visibility",
      onComplete: refresh,
    });
    return () => {
      tween.progress(1).kill();
    };
  }, [expanded, initial]);

  const toggle = () => {
    toggled.current = true;
    setExpanded((v) => !v);
  };

  return (
    <div className="card-base !p-0 !gap-0 overflow-hidden">
      <ul ref={listRef} id={id} aria-label={label} className="divide-y divide-border">
        {items.map((item, i) => (
          <li key={i} hidden={!expanded && i >= initial} className="overflow-hidden">
            {item}
          </li>
        ))}
      </ul>
      {hiddenCount > 0 && (
        <div className="relative">
          <div
            aria-hidden="true"
            className={cn(
              "pointer-events-none absolute inset-x-0 -top-8 h-8 bg-gradient-to-b from-transparent to-secondary transition-opacity",
              expanded && "opacity-0",
            )}
          />
          <button
            ref={buttonRef}
            type="button"
            aria-expanded={expanded}
            aria-controls={id}
            onClick={toggle}
            className="flex w-full items-center justify-center gap-2 border-t border-border py-3 text-sm font-medium text-text transition hover:bg-background/40 focus-visible:-outline-offset-2"
          >
            {expanded ? "Show less" : `Show ${hiddenCount} more`}
            <span aria-hidden="true" className="text-accent">
              {expanded ? "↑" : "↓"}
            </span>
          </button>
        </div>
      )}
    </div>
  );
};

export default ShowMore;
