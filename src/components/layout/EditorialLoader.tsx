"use client";

import React, { useEffect, useState } from "react";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion } from "motion/react";
import { EDITORIAL_EASE } from "@/lib/motion";

export function EditorialLoader() {
  const [navigating, setNavigating] = useState(false);
  const pathname = usePathname();

  // Trigger instant shimmer immediately on internal link click
  useEffect(() => {
    const handleClick = (e: MouseEvent) => {
      const target = (e.target as HTMLElement | null)?.closest("a");
      if (!target) return;
      const href = target.getAttribute("href");
      if (href && href.startsWith("/") && href !== pathname) {
        setNavigating(true);
      }
    };
    document.addEventListener("click", handleClick, { capture: true });
    return () => document.removeEventListener("click", handleClick, { capture: true });
  }, [pathname]);

  // Clear shimmer shortly after destination mounts
  useEffect(() => {
    if (!navigating) return;
    const t = window.setTimeout(() => setNavigating(false), 220);
    return () => window.clearTimeout(t);
  }, [pathname, navigating]);

  return (
    <AnimatePresence>
      {navigating && (
        <motion.div
          initial={{ scaleX: 0.15, opacity: 1 }}
          animate={{ scaleX: 0.88, opacity: 1 }}
          exit={{ scaleX: 1, opacity: 0 }}
          transition={{ duration: 0.25, ease: EDITORIAL_EASE }}
          aria-hidden="true"
          className="fixed top-0 left-0 right-0 h-[3px] origin-left z-50 bg-gradient-to-r from-blush via-dusty-rose to-champagne shadow-xs pointer-events-none"
        />
      )}
    </AnimatePresence>
  );
}
