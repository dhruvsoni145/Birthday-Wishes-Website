"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";
import { CHAPTER_LINKS } from "@/data/site";

/**
 * Prefetches every chapter route in the background right after mount
 * so button clicks and navbar links resolve immediately without lag.
 */
export function RouteWarmer() {
  const router = useRouter();

  useEffect(() => {
    const id = window.setTimeout(() => {
      CHAPTER_LINKS.forEach((chap) => {
        router.prefetch(chap.href);
      });
    }, 60);
    return () => window.clearTimeout(id);
  }, [router]);

  return null;
}
