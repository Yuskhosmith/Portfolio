"use client";

import { useRef } from "react";

const ThumbFollow = ({ children }: { children: React.ReactNode }) => {
  const ref = useRef<HTMLDivElement>(null);
  const frame = useRef(0);

  const move = (e: React.PointerEvent<HTMLDivElement>) => {
    if (e.pointerType !== "mouse") return;
    const el = ref.current;
    if (!el) return;
    const { clientX, clientY } = e;
    cancelAnimationFrame(frame.current);
    frame.current = requestAnimationFrame(() => {
      const r = el.getBoundingClientRect();
      el.style.setProperty("--tx", `${clientX - r.left}px`);
      el.style.setProperty("--ty", `${clientY - r.top}px`);
    });
  };

  return (
    <div ref={ref} className="d-rows" onPointerMove={move}>
      {children}
    </div>
  );
};

export default ThumbFollow;
