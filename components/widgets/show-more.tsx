"use client";

import { Children, useId, useState, type ReactNode } from "react";
import { cn } from "@/lib/utils";

type ShowMoreProps = {
  children: ReactNode;
  initial: number;
  label: string;
};

const ShowMore = ({ children, initial, label }: ShowMoreProps) => {
  const [expanded, setExpanded] = useState(false);
  const id = useId();
  const items = Children.toArray(children);
  const hiddenCount = items.length - initial;

  return (
    <div className="card-base !p-0 !gap-0 overflow-hidden">
      <ul id={id} aria-label={label} className="divide-y divide-border">
        {items.map((item, i) => (
          <li key={i} hidden={!expanded && i >= initial}>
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
            type="button"
            aria-expanded={expanded}
            aria-controls={id}
            onClick={() => setExpanded((v) => !v)}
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
