"use client";

import React from "react";
import Link from "next/link";
import { AnimatePresence, motion } from "motion/react";
import { ArrowRight, Film, Heart, Sparkles } from "lucide-react";
import { WaxSeal } from "@/components/decorations/BotanicalMotifs";
import { SITE_CONFIG } from "@/data/site";
import { EDITORIAL_EASE, SPRING_SMOOTH, SPRING_SNAPPY } from "@/lib/motion";

interface HeroEnvelopeProps {
  isOpen: boolean;
  onToggle: () => void;
}

const SPARKLE_BURST = [
  { x: -64, y: -42, delay: 0.02 },
  { x: 68, y: -38, delay: 0.06 },
  { x: -42, y: -74, delay: 0.1 },
  { x: 46, y: -70, delay: 0.14 },
  { x: 0, y: -86, delay: 0.08 },
];

export function HeroEnvelope({ isOpen, onToggle }: HeroEnvelopeProps) {
  return (
    <div className="relative mx-auto w-full max-w-[470px]">
      {/* Soft blush ambient halo behind envelope (static for smooth scroll) */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -inset-6 rounded-[40px] bg-gradient-to-br from-blush/45 via-champagne/25 to-mauve/20 blur-2xl opacity-55"
      />

      {/* Celebratory sparkles when envelope opens */}
      <AnimatePresence>
        {isOpen && (
          <div aria-hidden="true" className="pointer-events-none absolute inset-x-0 top-6 flex justify-center z-30">
            {SPARKLE_BURST.map((sp, i) => (
              <motion.span
                key={i}
                initial={{ opacity: 0, x: 0, y: 0, scale: 0.4 }}
                animate={{
                  opacity: [0, 1, 0],
                  x: sp.x,
                  y: sp.y,
                  scale: [0.5, 1.15, 0.6],
                }}
                transition={{ duration: 0.9, delay: sp.delay, ease: EDITORIAL_EASE }}
                className="absolute text-dusty-rose"
              >
                <Sparkles className="w-4 h-4" />
              </motion.span>
            ))}
          </div>
        )}
      </AnimatePresence>

      <div className="relative rounded-3xl glass-editorial shadow-envelope overflow-visible">
        <AnimatePresence mode="wait" initial={false}>
          {!isOpen ? (
            <motion.button
              key="envelope-closed"
              type="button"
              onClick={onToggle}
              initial={{ opacity: 0, scale: 0.98 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.97, y: -6 }}
              whileHover={{ y: -3 }}
              whileTap={{ scale: 0.985 }}
              transition={SPRING_SNAPPY}
              aria-label="Open birthday surprise envelope"
              className="group relative w-full text-left focus:outline-none focus-visible:ring-2 focus-visible:ring-dusty-rose rounded-3xl overflow-hidden"
            >
              {/* Champagne ribbon bands */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 z-20 overflow-hidden rounded-3xl"
              >
                <div
                  className="absolute inset-y-0 left-1/2 -translate-x-1/2 w-5 opacity-85 transition-transform duration-300 group-hover:scale-x-110"
                  style={{
                    background:
                      "linear-gradient(90deg, rgba(215,190,162,0.45) 0%, rgba(242,226,208,0.96) 50%, rgba(215,190,162,0.45) 100%)",
                  }}
                />
                <div
                  className="absolute inset-x-0 top-1/2 -translate-y-1/2 h-5 opacity-85 transition-transform duration-300 group-hover:scale-y-110"
                  style={{
                    background:
                      "linear-gradient(180deg, rgba(215,190,162,0.45) 0%, rgba(242,226,208,0.96) 50%, rgba(215,190,162,0.45) 100%)",
                  }}
                />
              </div>

              <div className="relative h-64 sm:h-72 w-full overflow-hidden rounded-3xl bg-gradient-to-b from-[#FCF8F3]/90 to-[#F3E5D8]/85">
                {/* Top envelope flap */}
                <svg
                  viewBox="0 0 460 155"
                  preserveAspectRatio="none"
                  className="absolute top-0 left-0 w-full h-36 sm:h-40 z-10 drop-shadow-sm transition-transform duration-300 origin-top group-hover:-translate-y-0.5"
                  aria-hidden="true"
                >
                  <path
                    d="M0,0 L460,0 L230,145 Z"
                    fill="#FCF8F3"
                    stroke="#D7BEA2"
                    strokeWidth="1.2"
                  />
                </svg>

                {/* Bottom side fold lines */}
                <svg
                  viewBox="0 0 460 280"
                  preserveAspectRatio="none"
                  className="absolute inset-0 w-full h-full"
                  aria-hidden="true"
                >
                  <path
                    d="M0,280 L170,150 M460,280 L290,150"
                    stroke="#D7BEA2"
                    strokeOpacity="0.6"
                    strokeWidth="1.2"
                  />
                </svg>

                {/* Wax Seal */}
                <motion.div
                  animate={{ y: [0, -3, 0] }}
                  transition={{ duration: 3.2, repeat: Infinity, ease: "easeInOut" }}
                  className="absolute left-1/2 top-[50%] -translate-x-1/2 -translate-y-1/2 z-30 flex flex-col items-center"
                >
                  <WaxSeal label="♡" size="lg" className="group-hover:scale-110 transition-transform duration-300" />
                </motion.div>

                {/* Addressing label */}
                <div className="absolute bottom-4 left-5 right-5 z-20 flex items-end justify-between">
                  <div>
                    <p className="text-[10px] uppercase tracking-[0.2em] text-cocoa-soft">
                      Sealed With Love · 09 Dec
                    </p>
                    <p className="font-script text-xl text-cocoa">
                      For {SITE_CONFIG.recipientName}
                    </p>
                  </div>
                  <span className="inline-flex items-center gap-1.5 rounded-full glass-pill px-3.5 py-1.5 text-[11px] font-medium text-dusty-rose group-hover:bg-blush/45 transition-colors">
                    <Sparkles className="w-3 h-3" />
                    <span>Tap to unseal</span>
                  </span>
                </div>
              </div>
            </motion.button>
          ) : (
            <motion.div
              key="envelope-opened"
              initial={{ opacity: 0, y: 20, scale: 0.96 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 10, scale: 0.97 }}
              transition={SPRING_SMOOTH}
              className="relative p-6 sm:p-8 rounded-3xl"
            >
              <div className="flex items-center justify-between gap-2 pb-4 border-b border-champagne/45">
                <div className="inline-flex items-center gap-2 text-xs uppercase tracking-[0.2em] text-dusty-rose font-medium">
                  <Sparkles className="w-3.5 h-3.5" />
                  <span>Your Birthday Surprise</span>
                </div>
                <button
                  type="button"
                  onClick={onToggle}
                  className="rounded-full glass-pill px-3 py-1 text-xs text-cocoa-soft hover:text-cocoa transition-colors"
                >
                  Fold envelope
                </button>
              </div>

              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.35, delay: 0.08, ease: EDITORIAL_EASE }}
                className="mt-5 space-y-3"
              >
                <p className="font-script text-2xl sm:text-[28px] text-cocoa">
                  Happy Birthday, Kashish ♡
                </p>
                <p className="text-sm sm:text-[15px] text-cocoa-soft leading-relaxed">
                  {SITE_CONFIG.envelopePreviewNote}
                </p>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.35, delay: 0.15, ease: EDITORIAL_EASE }}
                className="mt-6 grid grid-cols-1 sm:grid-cols-2 gap-2.5"
              >
                <Link
                  href="/letter"
                  prefetch
                  className="inline-flex items-center justify-center gap-2 rounded-full bg-cocoa px-4 py-2.5 text-sm font-medium text-paper hover:bg-dusty-rose transition-colors shadow-sm"
                >
                  <span>Read Your Letter</span>
                  <ArrowRight className="w-4 h-4" />
                </Link>
                <Link
                  href="/surprises"
                  prefetch
                  className="inline-flex items-center justify-center gap-2 rounded-full glass-pill px-4 py-2.5 text-sm font-medium text-cocoa hover:bg-blush/40 transition-colors"
                >
                  <Heart className="w-3.5 h-3.5 text-dusty-rose" />
                  <span>Little Surprises</span>
                </Link>
                <Link
                  href="/reasons"
                  prefetch
                  className="inline-flex items-center justify-center gap-2 rounded-full glass-pill px-4 py-2.5 text-sm font-medium text-cocoa hover:bg-blush/40 transition-colors"
                >
                  <Sparkles className="w-3.5 h-3.5 text-dusty-rose" />
                  <span>100 Reasons</span>
                </Link>
                <Link
                  href="/movie"
                  prefetch
                  className="inline-flex items-center justify-center gap-2 rounded-full glass-pill px-4 py-2.5 text-sm font-medium text-cocoa hover:bg-blush/40 transition-colors"
                >
                  <Film className="w-3.5 h-3.5 text-dusty-rose" />
                  <span>Watch Our Movie</span>
                </Link>
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}
