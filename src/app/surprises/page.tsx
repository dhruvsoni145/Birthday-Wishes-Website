"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion } from "motion/react";
import { ArrowRight, Heart, MailOpen, RefreshCw, Sparkles, X } from "lucide-react";
import { OPEN_WHEN_LETTERS, RANDOM_LOVE_NOTES } from "@/data/surprises";
import { OpenWhenLetter } from "@/types/content";
import { PageShell, SectionHeader } from "@/components/layout/PageShell";
import { WaxSeal } from "@/components/decorations/BotanicalMotifs";
import { ScratchCard } from "@/components/surprises/ScratchCard";
import { EDITORIAL_EASE } from "@/lib/motion";

const HEARTS_KEY = "olw_hidden_hearts_v1";

export default function SurprisesPage() {
  const [activeLetter, setActiveLetter] = useState<OpenWhenLetter | null>(null);
  const [openedIds, setOpenedIds] = useState<string[]>([]);
  const [noteIndex, setNoteIndex] = useState(0);
  const [foundHearts, setFoundHearts] = useState<number[]>([]);

  useEffect(() => {
    try {
      const saved = window.localStorage.getItem(HEARTS_KEY);
      if (saved) setFoundHearts(JSON.parse(saved));
    } catch {
      // ignore storage errors
    }
  }, []);

  const handleOpenLetter = (letter: OpenWhenLetter) => {
    setActiveLetter(letter);
    if (!openedIds.includes(letter.id)) {
      setOpenedIds((prev) => [...prev, letter.id]);
    }
  };

  const drawNextNote = () => {
    setNoteIndex((prev) => (prev + 1) % RANDOM_LOVE_NOTES.length);
  };

  const discoverHeart = (heartId: number) => {
    setFoundHearts((prev) => {
      if (prev.includes(heartId)) return prev;
      const next = [...prev, heartId];
      try {
        window.localStorage.setItem(HEARTS_KEY, JSON.stringify(next));
      } catch {
        // ignore storage errors
      }
      return next;
    });
  };

  const renderHiddenHeart = (heartId: number, label: string) => {
    const found = foundHearts.includes(heartId);
    return (
      <button
        type="button"
        onClick={() => discoverHeart(heartId)}
        aria-label={found ? `Hidden heart ${heartId} discovered` : `Discover hidden heart: ${label}`}
        title={found ? "Found ♡" : "Ooh, what's this little heart?"}
        className={`inline-flex items-center justify-center w-7 h-7 rounded-full transition-all ${found
          ? "bg-dusty-rose/20 text-dusty-rose scale-110"
          : "text-champagne hover:text-dusty-rose hover:scale-125"
          }`}
      >
        <Heart className={`w-3.5 h-3.5 ${found ? "fill-dusty-rose" : ""}`} />
      </button>
    );
  };

  const allHeartsFound = foundHearts.length >= 5;

  return (
    <PageShell className="py-12 sm:py-16">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 space-y-14">
        <div className="relative">
          <SectionHeader
            eyebrow="Chapter 07 · Little Surprises"
            title="Sealed Notes & Secret Wishes"
            subtitle="Interactive envelopes for different moods, a scratch-to-reveal keepsake, love notes, and five tiny hidden hearts tucked across this page."
          />
          {/* Hidden Heart #1 */}
          <div className="mt-3 flex justify-center">
            {renderHiddenHeart(1, "Near the title")}
          </div>
        </div>

        {/* 1. OPEN WHEN ENVELOPES */}
        <section aria-labelledby="open-when-heading">
          <div className="flex flex-wrap items-center justify-between gap-3 mb-6">
            <div>
              <h2
                id="open-when-heading"
                className="font-cormorant text-3xl font-semibold text-cocoa"
              >
                “Open When...” Envelopes
              </h2>
              <p className="text-sm text-cocoa-soft">
                Tap any wax-sealed envelope whenever the moment fits.
              </p>
            </div>
            {/* Hidden Heart #2 */}
            {renderHiddenHeart(2, "Beside Open When")}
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

        {/* 2. SCRATCH TO REVEAL */}
        <section aria-label="Scratch to reveal keepsake" className="relative">
          <div className="flex justify-end mb-2">
            {/* Hidden Heart #3 */}
            {renderHiddenHeart(3, "Above the scratch card")}
          </div>
          <ScratchCard />
        </section>

        {/* 3. RANDOM LOVE NOTE GENERATOR + HIDDEN HEART COLLECTOR */}
        <section className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
          {/* Random Love Note Generator */}
          <div className="lg:col-span-7 rounded-3xl glass-card p-6 sm:p-8 flex flex-col justify-between">
            <div className="flex items-center justify-between gap-2">
              <div>
                <p className="text-[11px] uppercase tracking-[0.2em] text-dusty-rose font-medium">
                  Pocket Love Notes
                </p>
                <h2 className="mt-1 font-cormorant text-3xl font-semibold text-cocoa">
                  Draw a Little Note ♡
                </h2>
              </div>
              {/* Hidden Heart #4 */}
              {renderHiddenHeart(4, "Inside Love Notes")}
            </div>

            <div className="my-6 rounded-2xl stationery-sheet border border-champagne/55 p-6 min-h-[140px] flex items-center justify-center text-center">
              <AnimatePresence mode="wait">
                <motion.p
                  key={noteIndex}
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -8 }}
                  transition={{ duration: 0.28, ease: EDITORIAL_EASE }}
                  className="font-script text-2xl sm:text-3xl text-cocoa leading-relaxed"
                >
                  “{RANDOM_LOVE_NOTES[noteIndex]}”
                </motion.p>
              </AnimatePresence>
            </div>

            <div className="flex items-center justify-between gap-4">
              <span className="text-xs text-cocoa-soft">
                Note {noteIndex + 1} of {RANDOM_LOVE_NOTES.length}
              </span>
              <button
                type="button"
                onClick={drawNextNote}
                className="inline-flex items-center gap-2 rounded-full bg-cocoa px-5 py-2.5 text-xs sm:text-sm font-medium text-paper hover:bg-dusty-rose transition-colors"
              >
                <RefreshCw className="w-3.5 h-3.5" />
                <span>Draw Another Note</span>
              </button>
            </div>
          </div>

          {/* Hidden Heart Discovery Card */}
          <div className="lg:col-span-5 rounded-3xl glass-card p-6 sm:p-8 flex flex-col justify-between">
            <div>
              <div className="flex items-center justify-between">
                <p className="text-[11px] uppercase tracking-[0.2em] text-dusty-rose font-medium">
                  Mini Treasure Hunt
                </p>
                {/* Hidden Heart #5 */}
                {renderHiddenHeart(5, "In the Treasure Hunt card")}
              </div>
              <h2 className="mt-1 font-cormorant text-3xl font-semibold text-cocoa">
                Hidden Hearts Found: {foundHearts.length} / 5
              </h2>
              <p className="mt-2 text-sm text-cocoa-soft leading-relaxed">
                Five subtle champagne hearts are hidden across this page. Tap each one as you spot it!
              </p>

              <div className="mt-5 flex items-center gap-2.5">
                {[1, 2, 3, 4, 5].map((id) => {
                  const found = foundHearts.includes(id);
                  return (
                    <span
                      key={id}
                      className={`inline-flex items-center justify-center w-9 h-9 rounded-full border transition-all ${found
                        ? "bg-dusty-rose border-dusty-rose text-paper scale-105"
                        : "bg-paper border-champagne/65 text-champagne"
                        }`}
                    >
                      <Heart className={`w-4 h-4 ${found ? "fill-paper" : ""}`} />
                    </span>
                  );
                })}
              </div>
            </div>

            {allHeartsFound ? (
              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                className="mt-6 rounded-2xl bg-paper border border-dusty-rose/55 p-4"
              >
                <p className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-[0.16em] text-dusty-rose">
                  <Sparkles className="w-3.5 h-3.5" />
                  <span>All 5 Hearts Discovered!</span>
                </p>
                <p className="mt-1.5 font-script text-xl text-cocoa">
                  Bonus promise: One extra tight hug + dessert of your choice whenever we meet next ♡
                </p>
              </motion.div>
            ) : (
              <p className="mt-6 text-xs italic text-cocoa-soft">
                Hint: Look near headings, cards, and even right inside this section!
              </p>
            )}
          </div>
        </section>

        <div className="pt-4 text-center">
          <Link
            href="/movie"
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

