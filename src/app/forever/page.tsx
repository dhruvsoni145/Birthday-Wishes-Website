"use client";

import React from "react";
import Link from "next/link";
import Image from "next/image";
import { motion } from "motion/react";
import { ArrowLeft, Film, Heart } from "lucide-react";
import { FOREVER_CHAPTER } from "@/data/forever";
import { PageShell } from "@/components/layout/PageShell";
import { ArchivalPhoto } from "@/components/media/ArchivalPhoto";
import { BotanicalSprig } from "@/components/decorations/BotanicalMotifs";
import { EDITORIAL_EASE, fadeUpVariant, staggerContainerVariant } from "@/lib/motion";

export default function ForeverPage() {
  return (
    <PageShell className="relative overflow-hidden py-12 sm:py-16">
      <BotanicalSprig className="pointer-events-none hidden lg:block absolute bottom-12 left-6 w-32 opacity-45" />
      <BotanicalSprig
        flip
        className="pointer-events-none hidden lg:block absolute bottom-12 right-6 w-32 opacity-45"
      />

      <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
        {/* Large Sunset Photograph with Soft Warm Overlay */}
        <motion.div
          initial={{ opacity: 0, scale: 0.985 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.9, ease: EDITORIAL_EASE }}
          className="relative rounded-[2rem] overflow-hidden border border-champagne/75 shadow-envelope bg-paper"
        >
          <div className="relative w-full">
            {FOREVER_CHAPTER.sunsetPhoto.src ? (
              <Image
                src={FOREVER_CHAPTER.sunsetPhoto.src}
                alt={FOREVER_CHAPTER.sunsetPhoto.alt}
                width={1200}
                height={1600}
                priority
                sizes="(max-width: 1024px) 100vw, 1024px"
                className="w-full h-auto block"
              />
            ) : (
              <ArchivalPhoto
                photo={FOREVER_CHAPTER.sunsetPhoto}
                priority
                className="border-0"
              />
            )}
            {/* Soft warm cream-blush-champagne editorial fade at bottom edge */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-x-0 bottom-0 h-36 sm:h-48"
              style={{
                background:
                  "linear-gradient(180deg, rgba(247,240,232,0) 0%, rgba(252,248,243,0.78) 68%, rgba(252,248,243,1) 100%)",
              }}
            />
          </div>

          {/* Closing Editorial Message */}
          <motion.div
            variants={staggerContainerVariant}
            initial="hidden"
            animate="visible"
            className="relative px-6 sm:px-12 md:px-16 pb-12 sm:pb-16 pt-8 text-center max-w-3xl mx-auto"
          >
            <motion.p
              variants={fadeUpVariant}
              className="text-[11px] uppercase tracking-[0.26em] text-dusty-rose font-medium"
            >
              {FOREVER_CHAPTER.eyebrow}
            </motion.p>

            <motion.h1
              variants={fadeUpVariant}
              className="mt-3 font-cormorant text-4xl sm:text-5xl md:text-[56px] font-semibold text-cocoa leading-[1.08]"
            >
              {FOREVER_CHAPTER.heading}
            </motion.h1>

            <div className="mt-7 space-y-5 text-base sm:text-lg text-cocoa/90 font-playfair leading-[1.85]">
              {FOREVER_CHAPTER.paragraphs.map((p, idx) => (
                <motion.p key={idx} variants={fadeUpVariant}>
                  {p}
                </motion.p>
              ))}
            </div>

            <motion.p
              variants={fadeUpVariant}
              className="mt-8 font-cormorant text-3xl sm:text-4xl italic font-semibold text-dusty-rose"
            >
              {FOREVER_CHAPTER.closingLine}
            </motion.p>

            <motion.div
              variants={fadeUpVariant}
              className="mt-8 pt-6 border-t border-champagne/45 flex flex-col items-center gap-2"
            >
              <span className="font-script text-4xl text-cocoa">
                {FOREVER_CHAPTER.signature}
              </span>
              <span className="text-xs uppercase tracking-[0.22em] text-cocoa-soft">
                {FOREVER_CHAPTER.dateStamp}
              </span>
            </motion.div>
          </motion.div>
        </motion.div>

        {/* Bottom Navigation */}
        <div className="mt-10 flex flex-wrap items-center justify-center gap-4">
          <Link
            href="/"
            className="inline-flex items-center gap-2 rounded-full bg-paper border border-champagne/70 px-6 py-3 text-sm font-medium text-cocoa hover:border-dusty-rose transition-colors"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Back to Birthday Home</span>
          </Link>
          <Link
            href="/movie"
            className="inline-flex items-center gap-2 rounded-full bg-cocoa px-6 py-3 text-sm font-medium text-paper hover:bg-dusty-rose transition-colors"
          >
            <Film className="w-4 h-4" />
            <span>Replay Our Movie</span>
            <Heart className="w-3.5 h-3.5 fill-blush text-blush" />
          </Link>
        </div>
      </div>
    </PageShell>
  );
}

