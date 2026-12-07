"use client";

import React, { useRef, useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion } from "motion/react";
import { ArrowRight, Film, Gift, Heart, Sparkles, X } from "lucide-react";
import { SITE_CONFIG } from "@/data/site";
import { PolaroidCard } from "@/components/media/PolaroidCard";
import { BirthdayCake, BotanicalSprig, WaxSeal } from "@/components/decorations/BotanicalMotifs";
import { HeroEnvelope } from "@/components/home/HeroEnvelope";
import { useMusic } from "@/components/providers/MusicProvider";
import {
  EDITORIAL_EASE,
  SPRING_SMOOTH,
  SPRING_SNAPPY,
  fadeUpVariant,
  staggerContainerVariant,
} from "@/lib/motion";

export default function HomePage() {
  const [envelopeOpen, setEnvelopeOpen] = useState(false);
  const [surpriseModalOpen, setSurpriseModalOpen] = useState(false);
  const [candlesLit, setCandlesLit] = useState(true);
  const [wishMessageVisible, setWishMessageVisible] = useState(false);
  const envelopeRef = useRef<HTMLDivElement | null>(null);
  const { startMusic, isPlaying } = useMusic();

  const handleOpenSurprise = () => {
    // Immediate visual state transition first — zero lag
    setEnvelopeOpen(true);
    setSurpriseModalOpen(true);
    if (!isPlaying) {
      window.setTimeout(() => startMusic(), 180);
    }
  };

  const handleToggleCandles = () => {
    setCandlesLit((prev) => {
      const next = !prev;
      if (!next) {
        setWishMessageVisible(true);
      }
      return next;
    });
  };

  return (
    <main className="relative overflow-hidden">
      {/* Subtle botanical corner decorations with gentle breathing motion */}
      <motion.div
        animate={{ rotate: [0, 1.5, 0], y: [0, -4, 0] }}
        transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
        className="pointer-events-none hidden lg:block absolute top-8 left-4 w-32 opacity-55"
      >
        <BotanicalSprig />
      </motion.div>
      <motion.div
        animate={{ rotate: [0, -1.5, 0], y: [0, -4, 0] }}
        transition={{ duration: 8.5, delay: 0.6, repeat: Infinity, ease: "easeInOut" }}
        className="pointer-events-none hidden lg:block absolute top-14 right-4 w-32 opacity-55"
      >
        <BotanicalSprig flip />
      </motion.div>

      {/* HERO SECTION: Left Polaroid | Centered Birthday Greeting & CTA | Right Polaroid */}
      <section className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 pt-8 sm:pt-12 pb-16 sm:pb-24">
        <div className="grid grid-cols-2 lg:grid-cols-12 gap-5 sm:gap-8 lg:gap-6 items-center">
          {/* Left Photograph */}
          <motion.div
            initial={{ opacity: 0, x: -18, y: 12 }}
            animate={{ opacity: 1, x: 0, y: 0 }}
            transition={{ duration: 0.65, ease: EDITORIAL_EASE, delay: 0.12 }}
            className="col-span-1 order-2 lg:order-1 lg:col-span-3 max-w-[270px] mx-auto w-full pt-2 lg:pt-6"
          >
            <PolaroidCard
              photo={SITE_CONFIG.heroPhotos[0].photo}
              caption={SITE_CONFIG.heroPhotos[0].caption}
              dateLabel={SITE_CONFIG.heroPhotos[0].dateLabel}
              tiltDeg={SITE_CONFIG.heroPhotos[0].tiltDeg}
              draggable
              floatDelay={0}
              priority
            />
          </motion.div>

          {/* Center Column: Editorial Heading, To/From Glass Note, Centered Primary CTA */}
          <motion.div
            variants={staggerContainerVariant}
            initial="hidden"
            animate="visible"
            className="col-span-2 order-1 lg:order-2 lg:col-span-6 space-y-5 text-center px-1 sm:px-4"
          >
            <motion.p
              variants={fadeUpVariant}
              className="inline-flex items-center gap-2 rounded-full glass-pill px-4 py-1.5 text-[11px] sm:text-xs uppercase tracking-[0.26em] text-dusty-rose font-medium shadow-xs"
            >
              <Sparkles className="w-3.5 h-3.5" />
              <span>{SITE_CONFIG.occasionLabel}</span>
            </motion.p>

            <motion.div variants={fadeUpVariant} className="space-y-2">
              <h1 className="font-cormorant text-5xl sm:text-6xl xl:text-[66px] font-semibold text-cocoa leading-[1.03] tracking-tight">
                {SITE_CONFIG.heroHeadingLine1}
                <span className="block font-playfair italic font-medium text-dusty-rose mt-1">
                  {SITE_CONFIG.heroHeadingLine2}
                </span>
              </h1>
            </motion.div>

            <motion.p
              variants={fadeUpVariant}
              className="font-playfair italic text-lg sm:text-xl text-cocoa-soft max-w-xl mx-auto"
            >
              {SITE_CONFIG.heroSubtitle}
            </motion.p>

            <motion.p
              variants={fadeUpVariant}
              className="font-script text-2xl sm:text-[27px] text-cocoa"
            >
              {SITE_CONFIG.heroGreeting}
            </motion.p>

            {/* Personal To / From Frosted Glass Stationery Card (Centered) */}
            <motion.div
              variants={fadeUpVariant}
              whileHover={{ y: -3 }}
              transition={SPRING_SMOOTH}
              className="mx-auto max-w-md rounded-2xl glass-card px-5 py-4 flex flex-wrap items-center justify-between gap-4 text-left"
            >
              <div>
                <p className="text-[10px] uppercase tracking-[0.22em] text-cocoa-soft">
                  To
                </p>
                <p className="font-script text-xl text-cocoa">
                  {SITE_CONFIG.recipientName} ♡
                </p>
              </div>
              <span className="hidden sm:block h-8 w-px bg-champagne/55" />
              <div>
                <p className="text-[10px] uppercase tracking-[0.22em] text-cocoa-soft">
                  From
                </p>
                <p className="font-script text-xl text-dusty-rose">
                  {SITE_CONFIG.senderName}
                </p>
              </div>
            </motion.div>

            {/* Centered Primary CTA directly below the text */}
            <motion.div
              variants={fadeUpVariant}
              className="pt-2 flex justify-center"
            >
              <motion.button
                type="button"
                onClick={handleOpenSurprise}
                whileHover={{ scale: 1.03, y: -2 }}
                whileTap={{ scale: 0.96 }}
                transition={SPRING_SNAPPY}
                className="animate-shimmer group inline-flex items-center gap-3 rounded-full bg-cocoa px-8 py-3.5 text-sm sm:text-base font-medium text-paper shadow-editorial hover:bg-dusty-rose transition-colors duration-300 cursor-pointer"
              >
                <span>{SITE_CONFIG.heroCtaLabel}</span>
                <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
              </motion.button>
            </motion.div>
          </motion.div>

          {/* Right Photograph */}
          <motion.div
            initial={{ opacity: 0, x: 18, y: 12 }}
            animate={{ opacity: 1, x: 0, y: 0 }}
            transition={{ duration: 0.65, ease: EDITORIAL_EASE, delay: 0.16 }}
            className="col-span-1 order-3 lg:order-3 lg:col-span-3 max-w-[270px] mx-auto w-full pt-2 lg:pt-6"
          >
            <PolaroidCard
              photo={SITE_CONFIG.heroPhotos[1].photo}
              caption={SITE_CONFIG.heroPhotos[1].caption}
              dateLabel={SITE_CONFIG.heroPhotos[1].dateLabel}
              tiltDeg={SITE_CONFIG.heroPhotos[1].tiltDeg}
              draggable
              floatDelay={1.1}
              priority
            />
          </motion.div>
        </div>

        {/* BELOW HERO: Re-arranged Mail / Envelope Section & Tap-to-Make-a-Wish Cake Section */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{ duration: 0.65, ease: EDITORIAL_EASE }}
          className="mt-14 sm:mt-16 mx-auto max-w-5xl grid grid-cols-1 md:grid-cols-12 gap-8 items-center"
        >
          {/* Central Interactive Mail / Envelope */}
          <div ref={envelopeRef} className="md:col-span-7">
            <HeroEnvelope
              isOpen={envelopeOpen}
              onToggle={() => setEnvelopeOpen((v) => !v)}
            />
          </div>

          {/* Tap to Make a Wish Cake Vignette */}
          <div className="md:col-span-5">
            <motion.div
              whileHover={{ y: -4 }}
              transition={SPRING_SMOOTH}
              className="rounded-3xl glass-editorial p-7 sm:p-8 text-center flex flex-col items-center justify-center space-y-3"
            >
              <p className="text-[11px] uppercase tracking-[0.24em] text-dusty-rose font-medium">
                Birthday Wish · 09 December
              </p>
              <h2 className="font-cormorant text-2xl sm:text-3xl font-semibold text-cocoa">
                Make a Birthday Wish ♡
              </h2>

              <div className="py-1">
                <BirthdayCake
                  candlesLit={candlesLit}
                  onToggleCandles={handleToggleCandles}
                />
              </div>

              <AnimatePresence mode="wait">
                {wishMessageVisible && !candlesLit ? (
                  <motion.p
                    key="wish-made"
                    initial={{ opacity: 0, y: 6 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0 }}
                    className="font-script text-xl text-dusty-rose leading-snug"
                  >
                    May every wish you just made come true, Kashish ♡
                  </motion.p>
                ) : (
                  <motion.p
                    key="wish-prompt"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    className="font-playfair italic text-xs sm:text-sm text-cocoa-soft max-w-xs"
                  >
                    Close your eyes, make a quiet wish, and tap the candles above.
                  </motion.p>
                )}
              </AnimatePresence>
            </motion.div>
          </div>
        </motion.div>
      </section>

      {/* GLASSMORPHISM SURPRISE MODAL WHEN CLICKING "Open Your Surprise ♡ →" */}
      <AnimatePresence>
        {surpriseModalOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.22 }}
            role="dialog"
            aria-modal="true"
            aria-label="Birthday Surprise Greeting"
            onClick={() => setSurpriseModalOpen(false)}
            className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-cocoa/25 backdrop-blur-md"
          >
            <motion.div
              initial={{ opacity: 0, y: 24, scale: 0.94 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 16, scale: 0.96 }}
              transition={SPRING_SMOOTH}
              onClick={(e) => e.stopPropagation()}
              className="relative w-full max-w-lg rounded-[2rem] glass-editorial p-7 sm:p-9 text-center shadow-2xl"
            >
              <button
                type="button"
                onClick={() => setSurpriseModalOpen(false)}
                aria-label="Close surprise greeting"
                className="absolute top-4 right-4 p-2 rounded-full glass-pill text-cocoa hover:text-dusty-rose transition-colors"
              >
                <X className="w-4 h-4" />
              </button>

              <motion.div
                initial={{ scale: 0.7, rotate: -10 }}
                animate={{ scale: 1, rotate: 0 }}
                transition={{ delay: 0.08, ...SPRING_SNAPPY }}
                className="inline-block"
              >
                <WaxSeal label="09" size="lg" />
              </motion.div>

              <p className="mt-5 text-[11px] uppercase tracking-[0.26em] text-dusty-rose font-medium">
                {SITE_CONFIG.occasionLabel}
              </p>
              <h2 className="mt-1.5 font-cormorant text-3xl sm:text-4xl font-semibold text-cocoa">
                Happy Birthday, Kashish ♡
              </h2>
              <p className="mt-3 text-sm sm:text-[15px] text-cocoa-soft leading-relaxed">
                {SITE_CONFIG.envelopePreviewNote}
              </p>

              <div className="mt-7 grid grid-cols-1 sm:grid-cols-2 gap-3">
                <Link
                  href="/letter"
                  prefetch
                  onClick={() => setSurpriseModalOpen(false)}
                  className="animate-shimmer inline-flex items-center justify-center gap-2 rounded-full bg-cocoa px-5 py-3 text-sm font-medium text-paper hover:bg-dusty-rose transition-colors"
                >
                  <span>Open Your Letter</span>
                  <ArrowRight className="w-4 h-4" />
                </Link>
                <Link
                  href="/surprises"
                  prefetch
                  onClick={() => setSurpriseModalOpen(false)}
                  className="inline-flex items-center justify-center gap-2 rounded-full glass-pill px-5 py-3 text-sm font-medium text-cocoa hover:bg-blush/40 transition-colors"
                >
                  <Gift className="w-4 h-4 text-dusty-rose" />
                  <span>Little Surprises</span>
                </Link>
                <Link
                  href="/memories"
                  prefetch
                  onClick={() => setSurpriseModalOpen(false)}
                  className="inline-flex items-center justify-center gap-2 rounded-full glass-pill px-5 py-2.5 text-xs font-medium text-cocoa hover:bg-blush/40 transition-colors"
                >
                  <Heart className="w-3.5 h-3.5 text-dusty-rose" />
                  <span>Our Memories</span>
                </Link>
                <Link
                  href="/movie"
                  prefetch
                  onClick={() => setSurpriseModalOpen(false)}
                  className="inline-flex items-center justify-center gap-2 rounded-full glass-pill px-5 py-2.5 text-xs font-medium text-cocoa hover:bg-blush/40 transition-colors"
                >
                  <Film className="w-3.5 h-3.5 text-dusty-rose" />
                  <span>Play Our Movie</span>
                </Link>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </main>
  );
}
