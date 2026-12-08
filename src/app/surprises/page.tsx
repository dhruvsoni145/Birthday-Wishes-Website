"use client";

import React, { useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion } from "motion/react";
import { ArrowRight, MailOpen, X } from "lucide-react";
import { OPEN_WHEN_LETTERS } from "@/data/surprises";
import { OpenWhenLetter } from "@/types/content";
import { PageShell, SectionHeader } from "@/components/layout/PageShell";
import { WaxSeal } from "@/components/decorations/BotanicalMotifs";
import { EDITORIAL_EASE } from "@/lib/motion";

export default function SurprisesPage() {
  const [activeLetter, setActiveLetter] = useState<OpenWhenLetter | null>(null);
  const [openedIds, setOpenedIds] = useState<string[]>([]);

  const handleOpenLetter = (letter: OpenWhenLetter) => {
    setActiveLetter(letter);
    if (!openedIds.includes(letter.id)) {
      setOpenedIds((prev) => [...prev, letter.id]);
    }
  };

  return (
    <PageShell className="py-12 sm:py-16">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 space-y-12">
        <SectionHeader
          eyebrow="Chapter 07 · Little Surprises"
          title="Sealed Notes & Secret Wishes"
          subtitle="Wax-sealed letters written for the quiet moments when you need a little warmth."
        />

        {/* OPEN WHEN ENVELOPES */}
        <section aria-labelledby="open-when-heading">
          <div className="mb-6">
            <h2
              id="open-when-heading"
              className="font-cormorant text-3xl font-semibold text-cocoa"
            >
              “Open When...” Envelopes
            </h2>
            <p className="text-sm text-cocoa-soft mt-1">
              Tap any wax-sealed envelope whenever the moment fits.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            {OPEN_WHEN_LETTERS.map((letter) => {
              const wasOpened = openedIds.includes(letter.id);
              const accentBg =
                letter.accent === "blush"
                  ? "from-[#FCF8F3] to-[#F6E4E1]"
                  : letter.accent === "sage"
                    ? "from-[#FCF8F3] to-[#ECEEE6]"
                    : letter.accent === "mauve"
                      ? "from-[#FCF8F3] to-[#F1E8EE]"
                      : "from-[#FCF8F3] to-[#F5EADF]";

              return (
                <motion.button
                  key={letter.id}
                  type="button"
                  whileHover={{ y: -4 }}
                  whileTap={{ scale: 0.99 }}
                  onClick={() => handleOpenLetter(letter)}
                  className={`group relative text-left rounded-3xl bg-gradient-to-br ${accentBg} border border-champagne/70 p-6 sm:p-7 shadow-card hover:shadow-editorial transition-all`}
                >
                  <div className="flex items-start justify-between gap-4">
                    <div>
                      <span className="text-[11px] uppercase tracking-[0.2em] text-dusty-rose font-medium">
                        {wasOpened ? "Opened ✓" : "Sealed Envelope"}
                      </span>
                      <h3 className="mt-1.5 font-cormorant text-2xl sm:text-3xl font-semibold text-cocoa">
                        {letter.title}
                      </h3>
                      <p className="mt-1 text-sm text-cocoa-soft">{letter.subtitle}</p>
                    </div>
                    <WaxSeal label={letter.sealLabel} size="md" />
                  </div>

                  <div className="mt-6 pt-4 border-t border-champagne/45 flex items-center justify-between text-xs font-medium text-cocoa">
                    <span className="inline-flex items-center gap-1.5">
                      <MailOpen className="w-3.5 h-3.5 text-dusty-rose" />
                      <span>Open letter</span>
                    </span>
                    <ArrowRight className="w-4 h-4 text-dusty-rose transition-transform group-hover:translate-x-1" />
                  </div>
                </motion.button>
              );
            })}
          </div>
        </section>

        <div className="pt-2 text-center">
          <Link
            href="/movie"
            prefetch
            className="inline-flex items-center gap-2.5 rounded-full bg-cocoa px-7 py-3.5 text-sm font-medium text-paper shadow-editorial hover:bg-dusty-rose transition-colors"
          >
            <span>Next: Play Our Movie</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </div>

      {/* Open When Letter Modal */}
      <AnimatePresence>
        {activeLetter && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            role="dialog"
            aria-modal="true"
            aria-label={activeLetter.title}
            onClick={() => setActiveLetter(null)}
            className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-cocoa/35 backdrop-blur-sm"
          >
            <motion.div
              initial={{ opacity: 0, y: 20, scale: 0.96 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 14, scale: 0.96 }}
              transition={{ duration: 0.35, ease: EDITORIAL_EASE }}
              onClick={(e) => e.stopPropagation()}
              className="relative w-full max-w-xl rounded-3xl stationery-sheet border border-champagne/80 shadow-2xl p-6 sm:p-10 max-h-[90vh] overflow-y-auto"
            >
              <button
                type="button"
                onClick={() => setActiveLetter(null)}
                aria-label="Close envelope letter"
                className="absolute top-5 right-5 p-2 rounded-full bg-paper border border-champagne/60 text-cocoa hover:text-dusty-rose"
              >
                <X className="w-4 h-4" />
              </button>

              <div className="flex items-center gap-3">
                <WaxSeal label={activeLetter.sealLabel} size="sm" />
                <div>
                  <p className="text-[11px] uppercase tracking-[0.2em] text-dusty-rose font-medium">
                    Secret Letter
                  </p>
                  <h3 className="font-cormorant text-2xl sm:text-3xl font-semibold text-cocoa">
                    {activeLetter.title}
                  </h3>
                </div>
              </div>

              <p className="mt-7 font-script text-3xl text-cocoa">
                {activeLetter.salutation}
              </p>

              <div className="mt-5 space-y-4 text-sm sm:text-[15px] text-cocoa/90 leading-[1.8]">
                {activeLetter.paragraphs.map((p, idx) => (
                  <p key={idx}>{p}</p>
                ))}
              </div>

              <p className="mt-7 pt-5 border-t border-champagne/45 font-script text-2xl text-dusty-rose">
                {activeLetter.closing}
              </p>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </PageShell>
  );
}
