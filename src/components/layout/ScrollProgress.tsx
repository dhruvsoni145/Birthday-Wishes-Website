"use client";

import React from "react";
import { motion, useScroll } from "motion/react";

export function ScrollProgress() {
  const { scrollYProgress } = useScroll();

  return (
    <motion.div
      aria-hidden="true"
      style={{ scaleX: scrollYProgress }}
      className="fixed top-0 left-0 right-0 h-[2.5px] bg-gradient-to-r from-blush via-dusty-rose to-champagne origin-left z-50 pointer-events-none will-change-transform"
    />
  );
}
