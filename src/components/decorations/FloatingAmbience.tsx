"use client";

import React from "react";
import { motion, useReducedMotion } from "motion/react";

const FLOATING_PETALS = [
  { id: "p-1", left: "10%", delay: 0, duration: 16, size: 11 },
  { id: "p-2", left: "48%", delay: 2.2, duration: 18, size: 12 },
  { id: "p-3", left: "86%", delay: 1.1, duration: 15, size: 10 },
];

export function FloatingAmbience() {
  const prefersReduced = useReducedMotion();

  if (prefersReduced) return null;

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 overflow-hidden z-0 contain-strict"
    >
      {/* Ultra-lightweight GPU-only drifting petals (zero blur filters) */}
      {FLOATING_PETALS.map((petal) => (
        <motion.span
          key={petal.id}
          initial={{ y: "-6vh", opacity: 0, rotate: 0 }}
          animate={{
            y: "106vh",
            opacity: [0, 0.45, 0.35, 0],
            rotate: [0, 180],
          }}
          transition={{
            duration: petal.duration,
            delay: petal.delay,
            repeat: Infinity,
            ease: "linear",
          }}
          style={{
            left: petal.left,
            width: petal.size,
            height: petal.size * 1.35,
          }}
          className="absolute top-0 rounded-full bg-blush/70 border border-paper/50 will-change-transform"
        />
      ))}
    </div>
  );
}
