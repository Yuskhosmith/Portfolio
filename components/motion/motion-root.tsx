"use client";

import { useEffect } from "react";
import { usePathname } from "next/navigation";
import { loadMotion } from "@/lib/motion/loader";

const MotionRoot = () => {
  const pathname = usePathname();

  useEffect(() => {
    const root = document.getElementById("main");
    let cleanup: (() => void) | undefined;
    let cancelled = false;

    loadMotion()
      .then(async (motion) => {
        await document.fonts?.ready;
        if (cancelled || !root) return;
        cleanup = motion.animatePage(root);
      })
      .catch(() => {});

    return () => {
      cancelled = true;
      cleanup?.();
    };
  }, [pathname]);

  return null;
};

export default MotionRoot;
