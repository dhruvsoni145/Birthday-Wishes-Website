"use client";

import React from "react";
import { motion } from "motion/react";
import { EDITORIAL_EASE } from "@/lib/motion";

export function PageShell({
  children,
  className = "",
}: {
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <motion.main
      initial={{ opacity: 0.9, y: 4 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.16, ease: EDITORIAL_EASE }}
      className={`min-h-[calc(100vh-4.5rem)] ${className}`}
    >
      {children}
    </motion.main>
  );
}

export function SectionHeader({
  eyebrow,
  title,
  subtitle,
  align = "center",
}: {
  eyebrow: string;
  title: string;
  subtitle?: string;
  align?: "center" | "left";
}) {
  return (
    <header
      className={
        align === "center"
          ? "text-center max-w-2xl mx-auto"
          : "text-left max-w-2xl"
      }
    >
      <p className="text-[11px] sm:text-xs uppercase tracking-[0.26em] text-dusty-rose font-medium">
        {eyebrow}
      </p>
      <h1 className="mt-2.5 font-cormorant text-4xl sm:text-5xl md:text-[54px] font-semibold text-cocoa leading-[1.08] tracking-tight">
        {title}
      </h1>
      {subtitle && (
        <p className="mt-4 font-playfair italic text-base sm:text-lg text-cocoa-soft leading-relaxed">
          {subtitle}
        </p>
      )}
    </header>
  );
}
