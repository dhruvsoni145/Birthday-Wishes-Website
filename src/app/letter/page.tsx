"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion } from "motion/react";
import { ArrowRight, BookOpen, Eye, MailOpen, RotateCcw } from "lucide-react";
import { BIRTHDAY_LETTER } from "@/data/letter";
import { PageShell, SectionHeader } from "@/components/layout/PageShell";
import { BotanicalSprig, WaxSeal } from "@/components/decorations/BotanicalMotifs";
import { PolaroidCard } from "@/components/media/PolaroidCard";
import { EDITORIAL_EASE } from "@/lib/motion";

export default function LetterPage() {
  const [isOpened, setIsOpened] = useState(false);
  const [visibleParagraphs, setVisibleParagraphs] = useState(0);
  const [showAllImmediate, setShowAllImmediate] = useState(false);

  const totalParagraphs = BIRTHDAY_LETTER.paragraphs.length;
  const allRevealed = visibleParagraphs >= totalParagraphs;

  useEffect(() => {
    if (!isOpened) {
      setVisibleParagraphs(0);
      return;
    }
    if (showAllImmediate) {
      setVisibleParagraphs(totalParagraphs);
      return;
    }
    if (visibleParagraphs >= totalParagraphs) return;

    const timer = window.setTimeout(
      () => {
        setVisibleParagraphs((prev) => Math.min(prev + 1, totalParagraphs));
      },
      visibleParagraphs === 0 ? 450 : 1200
    );
    return () => window.clearTimeout(timer);
  }, [isOpened, showAllImmediate, totalParagraphs, visibleParagraphs]);

  const handleOpen = () => {
    setIsOpened(true);
  };

  const handleReset = () => {
    setIsOpened(false);
    setShowAllImmediate(false);
    setVisibleParagraphs(0);
  };

  return (
    <PageShell className="relative overflow-hidden py-12 sm:py-16">
      <BotanicalSprig className="pointer-events-none hidden lg:block absolute top-10 left-6 w-28 opacity-50" />
      <BotanicalSprig
        flip
        className="pointer-events-none hidden lg:block absolute top-20 right-6 w-28 opacity-50"
      />

      <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
        <SectionHeader
          eyebrow="Chapter 02 · A Letter For You"
          title="Words Kept Just For You"
          subtitle="Break the wax seal whenever you're ready to read."
        />

        <div className="mt-12">
          <AnimatePresence mode="wait">
            {!isOpened ? (
              <motion.div
                key="closed-envelope"
                initial={{ opacity: 0, y: 18 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -14, scale: 0.98 }}
                transition={{ duration: 0.45, ease: EDITORIAL_EASE }}
                className="mx-auto max-w-xl"
              >
                <button
                  type="button"
                  onClick={handleOpen}
                  aria-label="Break wax seal and open birthday letter"
                  className="group relative w-full rounded-3xl bg-paper border border-champagne/75 p-8 sm:p-12 shadow-envelope text-center overflow-hidden focus:outline-none focus-visible:ring-2 focus-visible:ring-dusty-rose"
                >
                  {/* Envelope flap lines */}
                  <svg
                    viewBox="0 0 600 220"
                    preserveAspectRatio="none"
                    className="pointer-events-none absolute top-0 left-0 w-full h-44"
                    aria-hidden="true"
                  >
                    <path
                      d="M0,0 L600,0 L300,195 Z"
                      fill="#F7EFE6"
                      stroke="#D7BEA2"
                      strokeWidth="1.2"
                    />
                  </svg>

                  <div className="relative z-10 pt-16 pb-6 flex flex-col items-center">
                    <motion.div
                      whileHover={{ scale: 1.08, rotate: -3 }}
                      whileTap={{ scale: 0.95 }}
                      transition={{ duration: 0.25 }}
                    >
                      <WaxSeal label="♡" size="lg" />
                    </motion.div>

                    <p className="mt-8 text-[11px] uppercase tracking-[0.24em] text-cocoa-soft">
                      {BIRTHDAY_LETTER.dateLabel}
                    </p>
                    <h2 className="mt-2 font-script text-3xl sm:text-4xl text-cocoa">
                      For Kashish Shah ♡
                    </h2>
                    <span className="mt-6 inline-flex items-center gap-2 rounded-full bg-blush/55 border border-dusty-rose/45 px-5 py-2.5 text-sm font-medium text-cocoa group-hover:bg-dusty-rose group-hover:text-paper transition-colors">
                      <MailOpen className="w-4 h-4" />
                      <span>Open the Letter</span>
                    </span>
                  </div>
                </button>
              </motion.div>
            ) : (
              <motion.div
                key="opened-letter"
                initial={{ opacity: 0, y: 28 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.65, ease: EDITORIAL_EASE }}
                className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-start"
              >
                {/* Stationery Sheet */}
                <div className="lg:col-span-8 rounded-2xl stationery-sheet border border-champagne/70 shadow-envelope p-6 sm:p-10 md:p-12 relative">
                  <div className="flex flex-wrap items-center justify-between gap-3 pb-5 border-b border-champagne/45">
                    <span className="text-[11px] uppercase tracking-[0.22em] text-dusty-rose font-medium">
                      {BIRTHDAY_LETTER.dateLabel}
                    </span>

                    <div className="flex items-center gap-2">
                      {!allRevealed && (
                        <button
                          type="button"
                          onClick={() => setShowAllImmediate(true)}
                          className="inline-flex items-center gap-1.5 rounded-full bg-cream-soft border border-champagne/65 px-3 py-1 text-xs font-medium text-cocoa hover:bg-blush/40 transition-colors"
                        >
                          <Eye className="w-3.5 h-3.5" />
                          <span>Read All Now</span>
                        </button>
                      )}
                      <button
                        type="button"
                        onClick={handleReset}
                        className="inline-flex items-center gap-1.5 rounded-full bg-paper border border-champagne/65 px-3 py-1 text-xs text-cocoa-soft hover:text-cocoa transition-colors"
                      >
                        <RotateCcw className="w-3 h-3" />
                        <span>Re-seal</span>
                      </button>
                    </div>
                  </div>

                  {/* Salutation */}
                  <motion.p
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.5, ease: EDITORIAL_EASE }}
                    className="mt-7 font-script text-3xl sm:text-4xl text-cocoa"
                  >
                    {BIRTHDAY_LETTER.salutation}
                  </motion.p>

                  {/* Paragraphs */}
                  <div className="mt-6 space-y-5 text-[15px] sm:text-base text-cocoa/90 leading-[1.85]">
                    {BIRTHDAY_LETTER.paragraphs.map((paragraph, idx) => {
                      const visible = idx < visibleParagraphs;
                      return (
                        <AnimatePresence key={idx}>
                          {visible && (
                            <motion.p
                              initial={{ opacity: 0, y: 12 }}
                              animate={{ opacity: 1, y: 0 }}
                              transition={{ duration: 0.65, ease: EDITORIAL_EASE }}
                            >
                              {paragraph}
                            </motion.p>
                          )}
                        </AnimatePresence>
                      );
                    })}
                  </div>

                  {/* Signature section appears once letter finishes */}
                  <AnimatePresence>
                    {allRevealed && (
                      <motion.div
                        initial={{ opacity: 0, y: 14 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.65, delay: 0.25, ease: EDITORIAL_EASE }}
                        className="mt-10 pt-6 border-t border-champagne/45 space-y-4"
                      >
                        <p className="font-playfair italic text-base text-cocoa-soft">
                          {BIRTHDAY_LETTER.closingLine}
                        </p>
                        <div className="flex items-center justify-between flex-wrap gap-4">
                          <p className="font-script text-4xl text-dusty-rose">
                            {BIRTHDAY_LETTER.signature}
                          </p>
                          <WaxSeal label="♡" size="sm" />
                        </div>
                        <p className="text-xs sm:text-sm italic text-cocoa-soft bg-cream/75 rounded-xl px-4 py-3 border border-champagne/40">
                          {BIRTHDAY_LETTER.postscript}
                        </p>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>

                {/* Accompanying Polaroid + Next Chapter */}
                <div className="lg:col-span-4 space-y-6">
                  <PolaroidCard
                    photo={BIRTHDAY_LETTER.photo}
                    caption={BIRTHDAY_LETTER.photoCaption}
                    dateLabel="09 December"
                    tiltDeg={2.2}
                  />

                  <div className="rounded-2xl bg-paper border border-champagne/55 p-5 shadow-xs space-y-3">
                    <div className="flex items-center gap-2 text-xs uppercase tracking-[0.2em] text-dusty-rose font-medium">
                      <BookOpen className="w-3.5 h-3.5" />
                      <span>Continue Reading</span>
                    </div>
                    <p className="text-sm text-cocoa-soft">
                      Explore the Polaroid memories and milestones tucked into the next chapters.
                    </p>
                    <Link
                      href="/memories"
                      className="inline-flex items-center gap-2 rounded-full bg-cocoa px-5 py-2.5 text-sm font-medium text-paper hover:bg-dusty-rose transition-colors"
                    >
                      <span>Our Memories</span>
                      <ArrowRight className="w-4 h-4" />
                    </Link>
                  </div>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </PageShell>
  );
}

