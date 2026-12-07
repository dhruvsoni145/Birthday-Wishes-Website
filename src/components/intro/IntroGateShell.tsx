"use client";

import React from "react";
import { MotionConfig } from "motion/react";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion } from "motion/react";
import { useIntro } from "@/components/intro/IntroContext";
import { IntroPrelude } from "@/components/intro/IntroPrelude";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { ScrollProgress } from "@/components/layout/ScrollProgress";
import { ScrollToTopButton } from "@/components/layout/ScrollToTopButton";
import { RouteWarmer } from "@/components/layout/RouteWarmer";
import { EDITORIAL_EASE } from "@/lib/motion";

export function IntroGateShell({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const { hasEnteredHome, enterHome } = useIntro();

  const showingIntro = pathname === "/" && !hasEnteredHome;

  return (
    <MotionConfig reducedMotion="user">
      <RouteWarmer />
      <AnimatePresence>
        {showingIntro && (
          <IntroPrelude key="intro-screen" onBegin={enterHome} />
        )}
      </AnimatePresence>

      {!showingIntro && (
        <motion.div
          key="main-experience"
          initial={{ opacity: 0.85 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.2, ease: EDITORIAL_EASE }}
          className="relative z-10 min-h-screen flex flex-col"
        >
          <ScrollProgress />
          <Navbar />
          <div className="flex-1">{children}</div>
          <Footer />
          <ScrollToTopButton />
        </motion.div>
      )}
    </MotionConfig>
  );
}
