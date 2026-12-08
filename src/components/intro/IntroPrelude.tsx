"use client";

import React from "react";
import { motion, useReducedMotion } from "motion/react";
import { Feather } from "lucide-react";
import { BotanicalSprig, WaxSeal } from "@/components/decorations/BotanicalMotifs";
import { EDITORIAL_EASE, SPRING_SNAPPY } from "@/lib/motion";

interface IntroPreludeProps {
  onBegin: () => void;
}

const HEADING_PART_1 = ["Hey", "Kashish,"];
const HEADING_PART_2 = ["Ready", "for", "a", "Little", "Surprise?"];

const PARAGRAPH_1 = "Well... I've been waiting to show you something special.".split(" ");
const PARAGRAPH_2 =
  "A little world filled with memories, love, smiles, and beautiful moments is waiting for you.".split(
    " "
  );
const PARAGRAPH_3 = "And trust me, there's a little surprise at the end.".split(" ");

function TypewriterWords({
  words,
  startDelay,
  step = 0.068,
  className = "",
  showTrailingCursor = false,
}: {
  words: string[];
  startDelay: number;
  step?: number;
  className?: string;
  showTrailingCursor?: boolean;
}) {
  const prefersReduced = useReducedMotion();

  if (prefersReduced) {
    return <span className={className}>{words.join(" ")}</span>;
  }

  return (
    <span className={className}>
      {words.map((word, idx) => (
        <motion.span
          key={`${idx}-${word}`}
          initial={{ opacity: 0, y: 4 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{
            duration: 0.24,
            delay: startDelay + idx * step,
            ease: EDITORIAL_EASE,
          }}
          className="inline-block mr-[0.28em] will-change-[opacity,transform]"
        >
          {word}
        </motion.span>
      ))}
      {showTrailingCursor && (
        <motion.span
          aria-hidden="true"
          initial={{ opacity: 0 }}
          animate={{ opacity: [0, 1, 0] }}
          transition={{
            delay: startDelay + words.length * step,
            duration: 0.95,
            repeat: Infinity,
            ease: "easeInOut",
          }}
          className="inline-block w-[2px] h-[0.9em] align-middle bg-dusty-rose rounded-full ml-0.5"
        />
      )}
    </span>
  );
}

export function IntroPrelude({ onBegin }: IntroPreludeProps) {
  // Pre-calculated sequential timings (all GPU-composited, zero React re-renders)
  const h1Start = 0.15;
  const h2Start = h1Start + HEADING_PART_1.length * 0.095;
  const p1Start = h2Start + HEADING_PART_2.length * 0.085 + 0.18;
  const p2Start = p1Start + PARAGRAPH_1.length * 0.068 + 0.18;
  const p3Start = p2Start + PARAGRAPH_2.length * 0.062 + 0.2;

  return (
    <motion.section
      key="intro-prelude"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0, y: -10, scale: 1.01 }}
      transition={{ duration: 0.32, ease: EDITORIAL_EASE }}
      aria-label="Birthday Letter Introduction"
      className="fixed inset-0 z-50 overflow-y-auto overflow-x-hidden paper-texture flex flex-col justify-center"
    >
      {/* Subtle botanical floral accents */}
      <motion.div
        animate={{ rotate: [0, 1.5, 0], y: [0, -4, 0] }}
        transition={{ duration: 9, repeat: Infinity, ease: "easeInOut" }}
        aria-hidden="true"
        className="pointer-events-none fixed top-4 left-2 sm:top-8 sm:left-8 w-20 sm:w-28 opacity-50"
      >
        <BotanicalSprig />
      </motion.div>

      <motion.div
        animate={{ rotate: [0, -1.5, 0], y: [0, -4, 0] }}
        transition={{ duration: 9.5, delay: 0.8, repeat: Infinity, ease: "easeInOut" }}
        aria-hidden="true"
        className="pointer-events-none fixed bottom-4 right-2 sm:bottom-8 sm:right-8 w-20 sm:w-28 opacity-50"
      >
        <BotanicalSprig flip />
      </motion.div>

      {/* Subtle handwritten margin whispers on desktop */}
      <motion.p
        aria-hidden="true"
        initial={{ opacity: 0 }}
        animate={{ opacity: [0, 0.48, 0.36], y: [0, -8, 0] }}
        transition={{
          opacity: { duration: 1.4, delay: 0.6 },
          y: { duration: 8, repeat: Infinity, ease: "easeInOut" },
        }}
        className="pointer-events-none hidden lg:block fixed top-20 right-16 font-script text-xl text-dusty-rose/80 -rotate-6 select-none"
      >
        just for you, Kashish ♡
      </motion.p>

      <motion.p
        aria-hidden="true"
        initial={{ opacity: 0 }}
        animate={{ opacity: [0, 0.48, 0.36], y: [0, 8, 0] }}
        transition={{
          opacity: { duration: 1.4, delay: 1.0 },
          y: { duration: 9, repeat: Infinity, ease: "easeInOut" },
        }}
        className="pointer-events-none hidden lg:block fixed bottom-20 left-16 font-script text-xl text-cocoa-soft/75 rotate-3 select-none"
      >
        09 December · with love
      </motion.p>

      {/* Main Centered Stationery Canvas */}
      <div className="relative z-10 w-full max-w-3xl mx-auto px-4 sm:px-6 py-8 sm:py-10 text-center">
        {/* Wax seal & writing badge */}
        <motion.div
          initial={{ opacity: 0, y: 10, scale: 0.94 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          transition={{ duration: 0.5, ease: EDITORIAL_EASE }}
          className="flex flex-col items-center gap-3"
        >
          <WaxSeal label="♡" size="md" />
          <span className="inline-flex items-center gap-2 rounded-full glass-pill px-4 py-1 text-[11px] uppercase tracking-[0.26em] text-dusty-rose font-medium">
            <Feather className="w-3.5 h-3.5" />
            <span>A Quiet Note · 09 December</span>
          </span>
        </motion.div>

        {/* Center Heading with Typewriter Word Reveal */}
        <h1 className="mt-5 font-cormorant text-4xl sm:text-5xl md:text-[54px] font-semibold text-cocoa leading-[1.12] tracking-tight">
          <TypewriterWords words={HEADING_PART_1} startDelay={h1Start} step={0.095} />
          <span className="block sm:inline font-playfair italic font-medium text-dusty-rose">
            <TypewriterWords words={HEADING_PART_2} startDelay={h2Start} step={0.085} />
          </span>
        </h1>

        {/* Unified Personal Handwritten Letter Stationery Card */}
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2, ease: EDITORIAL_EASE }}
          className="mt-7 sm:mt-8 mx-auto max-w-2xl rounded-3xl stationery-sheet border border-champagne/65 px-6 sm:px-10 py-6 sm:py-8 shadow-editorial text-center"
        >
          <div className="space-y-4 sm:space-y-5">
            <p className="font-script text-2xl sm:text-[28px] text-cocoa leading-relaxed">
              <TypewriterWords words={PARAGRAPH_1} startDelay={p1Start} step={0.068} />
            </p>

            <p className="font-script text-2xl sm:text-[29px] text-cocoa leading-relaxed">
              <TypewriterWords words={PARAGRAPH_2} startDelay={p2Start} step={0.062} />
            </p>

            <p className="font-script text-2xl sm:text-[28px] text-dusty-rose leading-relaxed">
              <TypewriterWords
                words={PARAGRAPH_3}
                startDelay={p3Start}
                step={0.068}
                showTrailingCursor
              />
            </p>
          </div>

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{
              duration: 0.55,
              delay: p3Start + PARAGRAPH_3.length * 0.068 + 0.15,
              ease: EDITORIAL_EASE,
            }}
            className="mt-5 pt-4 border-t border-champagne/40"
          >
            <p className="text-[11px] sm:text-xs uppercase tracking-[0.26em] text-cocoa-soft font-medium">
              BIRTHDAY - 09 DECEMBER 2026
            </p>
          </motion.div>
        </motion.div>

        {/* Bottom CTA Button */}
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55, delay: 0.75, ease: EDITORIAL_EASE }}
          className="mt-7 sm:mt-8 flex flex-col items-center gap-2.5"
        >
          <motion.button
            type="button"
            onClick={onBegin}
            whileHover={{ scale: 1.04, y: -2 }}
            whileTap={{ scale: 0.97 }}
            transition={SPRING_SNAPPY}
            className="animate-shimmer inline-flex items-center justify-center rounded-full bg-cocoa px-9 py-3.5 text-base sm:text-lg font-medium tracking-wide text-paper shadow-envelope hover:bg-dusty-rose transition-colors duration-300 cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-dusty-rose focus-visible:ring-offset-2 focus-visible:ring-offset-cream"
          >
            Yes, Let&apos;s Begin ♡
          </motion.button>
          <span className="text-[11px] uppercase tracking-[0.22em] text-cocoa-soft/80">
            Tap to enter Our Little World
          </span>
        </motion.div>
      </div>
    </motion.section>
  );
}
