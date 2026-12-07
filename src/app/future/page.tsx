"use client";

import React, { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { motion } from "motion/react";
import { ArrowRight, Check, Plus, Sparkles } from "lucide-react";
import { FUTURE_DREAMS } from "@/data/future";
import { FutureCategory, FutureDream } from "@/types/content";
import { PageShell, SectionHeader } from "@/components/layout/PageShell";
import { ArchivalPhoto } from "@/components/media/ArchivalPhoto";
import { EDITORIAL_EASE } from "@/lib/motion";

const CATEGORIES: Array<"All" | FutureCategory> = [
  "All",
  "Places We Want to Visit",
  "Things We Want to Experience",
  "Little Everyday Dreams",
  "Promises for the Future",
];

const CHECKED_KEY = "olw_future_checked_v1";
const CUSTOM_DREAMS_KEY = "olw_future_custom_v1";

export default function FuturePage() {
  const [activeCategory, setActiveCategory] = useState<"All" | FutureCategory>("All");
  const [checkedIds, setCheckedIds] = useState<string[]>([]);
  const [customDreams, setCustomDreams] = useState<FutureDream[]>([]);
  const [newDreamTitle, setNewDreamTitle] = useState("");
  const [newDreamCategory, setNewDreamCategory] = useState<FutureCategory>(
    "Places We Want to Visit"
  );

  useEffect(() => {
    try {
      const savedChecked = window.localStorage.getItem(CHECKED_KEY);
      const savedCustom = window.localStorage.getItem(CUSTOM_DREAMS_KEY);
      if (savedChecked) setCheckedIds(JSON.parse(savedChecked));
      if (savedCustom) setCustomDreams(JSON.parse(savedCustom));
    } catch {
      // ignore storage errors
    }
  }, []);

  const allDreams = useMemo(() => [...FUTURE_DREAMS, ...customDreams], [customDreams]);

  const visibleDreams = useMemo(() => {
    if (activeCategory === "All") return allDreams;
    return allDreams.filter((d) => d.category === activeCategory);
  }, [activeCategory, allDreams]);

  const toggleCheck = (id: string) => {
    setCheckedIds((prev) => {
      const next = prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id];
      try {
        window.localStorage.setItem(CHECKED_KEY, JSON.stringify(next));
      } catch {
        // ignore storage errors
      }
      return next;
    });
  };

  const handleAddDream = (e: React.FormEvent) => {
    e.preventDefault();
    const trimmed = newDreamTitle.trim();
    if (!trimmed) return;
    const item: FutureDream = {
      id: `custom-${Date.now()}`,
      category: newDreamCategory,
      title: trimmed,
      description: "Added together to our little bucket list ♡",
      tag: "Our Dream",
      photo: {
        alt: trimmed,
        slotLabel: "Custom Dream Keepsake",
        aspectRatio: "landscape",
      },
    };
    const next = [...customDreams, item];
    setCustomDreams(next);
    setNewDreamTitle("");
    try {
      window.localStorage.setItem(CUSTOM_DREAMS_KEY, JSON.stringify(next));
    } catch {
      // ignore storage errors
    }
  };

  return (
    <PageShell className="py-12 sm:py-16">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeader
          eyebrow="Chapter 06 · Our Future"
          title="Dreams Still Waiting For Us"
          subtitle="Check off the moments we've lived, dream up new ones, and keep adding pages to our story."
        />

        {/* Progress & Category Filter */}
        <div className="mt-10 rounded-3xl glass-card p-5 sm:p-6 space-y-5">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
            <div>
              <p className="text-[11px] uppercase tracking-[0.2em] text-cocoa-soft">
                Our Bucket List Progress
              </p>
              <p className="font-cormorant text-2xl font-semibold text-cocoa mt-0.5">
                {checkedIds.length} of {allDreams.length} dreams lived together ♡
              </p>
            </div>

            <div className="flex flex-wrap gap-2">
              {CATEGORIES.map((cat) => (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setActiveCategory(cat)}
                  className={`rounded-full px-3.5 py-1.5 text-xs font-medium transition-colors ${
                    activeCategory === cat
                      ? "bg-cocoa text-paper"
                      : "bg-cream-soft text-cocoa-soft hover:bg-blush/40 hover:text-cocoa"
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>
          </div>

          <div className="w-full h-2 rounded-full bg-cream-soft overflow-hidden">
            <div
              className="h-full rounded-full bg-gradient-to-r from-sage via-champagne to-dusty-rose transition-all duration-500"
              style={{
                width: `${allDreams.length ? Math.round((checkedIds.length / allDreams.length) * 100) : 0}%`,
              }}
            />
          </div>
        </div>

        {/* Cards Grid */}
        <div className="mt-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-7">
          {visibleDreams.map((dream, index) => {
            const done = checkedIds.includes(dream.id);
            return (
              <motion.article
                key={dream.id}
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{ duration: 0.45, delay: Math.min(index * 0.04, 0.2), ease: EDITORIAL_EASE }}
                className={`group rounded-3xl bg-paper border p-4 sm:p-5 shadow-card transition-all flex flex-col justify-between ${
                  done ? "border-sage/75 bg-[#FAF8F2]" : "border-champagne/60"
                }`}
              >
                <div>
                  <div className="relative">
                    <ArchivalPhoto photo={dream.photo} className="rounded-2xl" />
                    <span className="absolute top-3 left-3 rounded-full bg-paper/90 backdrop-blur-xs border border-champagne/60 px-3 py-1 text-[10px] uppercase tracking-[0.18em] text-cocoa font-medium">
                      {dream.tag}
                    </span>
                    {done && (
                      <motion.span
                        initial={{ scale: 0.8, opacity: 0 }}
                        animate={{ scale: 1, opacity: 1 }}
                        className="absolute top-3 right-3 inline-flex items-center gap-1 rounded-full bg-sage text-paper px-3 py-1 text-[10px] uppercase tracking-[0.16em] font-semibold shadow-sm"
                      >
                        <Sparkles className="w-3 h-3" />
                        <span>Lived ♡</span>
                      </motion.span>
                    )}
                  </div>

                  <p className="mt-4 text-[10px] uppercase tracking-[0.2em] text-dusty-rose font-medium">
                    {dream.category}
                  </p>
                  <h2
                    className={`mt-1.5 font-cormorant text-2xl font-semibold leading-snug transition-colors ${
                      done ? "text-cocoa/75 line-through decoration-sage" : "text-cocoa"
                    }`}
                  >
                    {dream.title}
                  </h2>
                  <p className="mt-2 text-sm text-cocoa-soft leading-relaxed">
                    {dream.description}
                  </p>
                </div>

                <div className="mt-5 pt-4 border-t border-champagne/35">
                  <button
                    type="button"
                    onClick={() => toggleCheck(dream.id)}
                    aria-pressed={done}
                    className={`w-full inline-flex items-center justify-between rounded-xl px-4 py-2.5 text-xs font-medium transition-all ${
                      done
                        ? "bg-sage/20 text-cocoa border border-sage/50"
                        : "bg-cream-soft text-cocoa hover:bg-blush/35 border border-champagne/45"
                    }`}
                  >
                    <span>{done ? "Checked off together ♡" : "Mark as lived together"}</span>
                    <span
                      className={`inline-flex items-center justify-center w-5 h-5 rounded-md border transition-colors ${
                        done
                          ? "bg-sage border-sage text-paper"
                          : "bg-paper border-champagne text-transparent"
                      }`}
                    >
                      <Check className="w-3.5 h-3.5" strokeWidth={2.5} />
                    </span>
                  </button>
                </div>
              </motion.article>
            );
          })}
        </div>

        {/* Add Dream Form */}
        <form
          onSubmit={handleAddDream}
          className="mt-14 mx-auto max-w-2xl rounded-3xl bg-paper border border-champagne/65 p-6 sm:p-7 shadow-card"
        >
          <p className="text-[11px] uppercase tracking-[0.22em] text-dusty-rose font-medium">
            Write a New Dream
          </p>
          <h3 className="mt-1 font-cormorant text-2xl font-semibold text-cocoa">
            Add something to our future list ♡
          </h3>
          <div className="mt-4 flex flex-col sm:flex-row gap-3">
            <input
              type="text"
              value={newDreamTitle}
              onChange={(e) => setNewDreamTitle(e.target.value)}
              placeholder="e.g. Watch cherry blossoms in spring..."
              aria-label="New dream title"
              className="flex-1 rounded-full bg-cream-soft border border-champagne/65 px-4 py-2.5 text-sm text-cocoa placeholder:text-cocoa-soft/65 focus:outline-none focus:border-dusty-rose"
            />
            <select
              value={newDreamCategory}
              onChange={(e) => setNewDreamCategory(e.target.value as FutureCategory)}
              aria-label="Dream category"
              className="rounded-full bg-cream-soft border border-champagne/65 px-4 py-2.5 text-xs text-cocoa focus:outline-none focus:border-dusty-rose"
            >
              {CATEGORIES.slice(1).map((cat) => (
                <option key={cat} value={cat}>
                  {cat}
                </option>
              ))}
            </select>
            <button
              type="submit"
              className="inline-flex items-center justify-center gap-1.5 rounded-full bg-cocoa px-5 py-2.5 text-xs font-medium text-paper hover:bg-dusty-rose transition-colors"
            >
              <Plus className="w-4 h-4" />
              <span>Add</span>
            </button>
          </div>
        </form>

        <div className="mt-14 text-center">
          <Link
            href="/surprises"
            className="inline-flex items-center gap-2.5 rounded-full bg-cocoa px-7 py-3.5 text-sm font-medium text-paper shadow-editorial hover:bg-dusty-rose transition-colors"
          >
            <span>Next: Little Surprises</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </div>
    </PageShell>
  );
}

