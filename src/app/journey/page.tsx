"use client";

import React, { useRef } from "react";
import Link from "next/link";
import { motion, useScroll, useTransform } from "motion/react";
import { ArrowRight, CalendarHeart, Sparkles } from "lucide-react";
import { JOURNEY_MILESTONES } from "@/data/journey";
import { PageShell, SectionHeader } from "@/components/layout/PageShell";
import { ArchivalPhoto } from "@/components/media/ArchivalPhoto";
import { EDITORIAL_EASE } from "@/lib/motion";

export default function JourneyPage() {
  const timelineRef = useRef<HTMLDivElement | null>(null);
  const { scrollYProgress } = useScroll({
    target: timelineRef,
    offset: ["start 75%", "end 85%"],
  });
  const lineScaleY = useTransform(scrollYProgress, [0, 1], [0, 1]);

  return (
    <PageShell className="py-12 sm:py-16">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <SectionHeader
          eyebrow="Chapter 04 · Our Journey"
          title="The Story of Us"
          subtitle="Every chapter that brought us to today—with room to fill in your real dates and photographs."
        />

        {/* Vertical Timeline */}
        <div ref={timelineRef} className="relative mt-14 sm:mt-18">
          {/* Background track line */}
          <div
            aria-hidden="true"
            className="absolute left-5 md:left-1/2 top-0 bottom-0 w-px -translate-x-1/2 bg-champagne/45"
          />

          {/* Scroll-driven animated drawing line */}
          <motion.div
            aria-hidden="true"
            style={{ scaleY: lineScaleY, originY: 0 }}
            className="absolute left-5 md:left-1/2 top-0 bottom-0 w-[2px] -translate-x-1/2 bg-gradient-to-b from-blush via-dusty-rose to-champagne"
          />

          <div className="space-y-12 sm:space-y-16">
            {JOURNEY_MILESTONES.map((milestone, index) => {
              const isLeft = index % 2 === 0;
              return (
                <motion.article
                  key={milestone.id}
                  initial={{ opacity: 0, y: 26 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.22 }}
                  transition={{ duration: 0.6, ease: EDITORIAL_EASE }}
                  className="relative grid grid-cols-1 md:grid-cols-12 items-center gap-6 md:gap-10 pl-12 md:pl-0"
                >
                  {/* Center Node */}
                  <div
                    aria-hidden="true"
                    className={`absolute left-5 md:left-1/2 top-6 md:top-1/2 -translate-x-1/2 md:-translate-y-1/2 z-10 flex items-center justify-center w-9 h-9 rounded-full border-2 shadow-sm ${
                      milestone.highlight
                        ? "bg-dusty-rose border-paper text-paper"
                        : "bg-paper border-dusty-rose text-dusty-rose"
                    }`}
                  >
                    {milestone.highlight ? (
                      <Sparkles className="w-4 h-4" />
                    ) : (
                      <span className="font-cormorant text-xs font-bold">
                        {milestone.stepNumber}
                      </span>
                    )}
                  </div>

                  {/* Card Content */}
                  <div
                    className={`md:col-span-5 ${
                      isLeft ? "md:col-start-1 md:text-right" : "md:col-start-8 md:text-left"
                    }`}
                  >
                    <motion.div
                      whileHover={{ y: -4 }}
                      transition={{ duration: 0.28 }}
                      className={`rounded-3xl bg-paper border p-6 sm:p-7 shadow-card ${
                        milestone.highlight
                          ? "border-dusty-rose/65 bg-gradient-to-br from-paper to-blush/20"
                          : "border-champagne/60"
                      }`}
                    >
                      <div
                        className={`inline-flex items-center gap-1.5 text-[11px] uppercase tracking-[0.2em] text-dusty-rose font-medium ${
                          isLeft ? "md:flex-row-reverse" : ""
                        }`}
                      >
                        <CalendarHeart className="w-3.5 h-3.5" />
                        <span>{milestone.dateLabel}</span>
                      </div>

                      <h2 className="mt-2 font-cormorant text-3xl font-semibold text-cocoa leading-tight">
                        {milestone.title}
                      </h2>

                      <div className="mt-3 space-y-2.5 text-sm sm:text-[15px] text-cocoa-soft leading-relaxed">
                        {milestone.description.split("\n\n").map((para, pIdx) => (
                          <p key={pIdx}>{para}</p>
                        ))}
                      </div>

                      {milestone.note && (
                        <p className="mt-4 font-script text-xl text-dusty-rose">
                          {milestone.note}
                        </p>
                      )}
                    </motion.div>
                  </div>

                  {/* Milestone Photograph */}
                  <div
                    className={`md:col-span-5 ${
                      isLeft ? "md:col-start-8" : "md:col-start-1 md:row-start-1"
                    }`}
                  >
                    <motion.div
                      whileHover={{ scale: 1.015 }}
                      transition={{ duration: 0.35, ease: EDITORIAL_EASE }}
                      className="rounded-2xl bg-paper p-3 border border-champagne/60 shadow-polaroid"
                    >
                      <ArchivalPhoto photo={milestone.photo} className="rounded-xl" />
                    </motion.div>
                  </div>
                </motion.article>
              );
            })}
          </div>
        </div>

        {/* Next Chapter CTA */}
        <div className="mt-16 text-center">
          <Link
            href="/reasons"
            className="inline-flex items-center gap-2.5 rounded-full bg-cocoa px-7 py-3.5 text-sm font-medium text-paper shadow-editorial hover:bg-dusty-rose transition-colors"
          >
            <span>Next: 100 Reasons Why I Love You</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </div>
    </PageShell>
  );
}

