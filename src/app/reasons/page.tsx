"use client";

import React, { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { ArrowRight, Heart, Shuffle, Sparkles } from "lucide-react";
import { LOVE_REASONS } from "@/data/reasons";
import { PageShell, SectionHeader } from "@/components/layout/PageShell";
import { FlipReasonCard } from "@/components/reasons/FlipReasonCard";

const READ_KEY = "olw_reasons_read_v1";
const FAV_KEY = "olw_reasons_fav_v1";

export default function ReasonsPage() {
  const [flippedIds, setFlippedIds] = useState<number[]>([]);
  const [readIds, setReadIds] = useState<number[]>([]);
  const [favIds, setFavIds] = useState<number[]>([]);
  const [filter, setFilter] = useState<"all" | "favorites" | "unread">("all");
  const [shuffledOrder, setShuffledOrder] = useState<number[] | null>(null);

  useEffect(() => {
    try {
      const savedRead = window.localStorage.getItem(READ_KEY);
      const savedFav = window.localStorage.getItem(FAV_KEY);
      if (savedRead) setReadIds(JSON.parse(savedRead));
      if (savedFav) setFavIds(JSON.parse(savedFav));
    } catch {
      // ignore storage errors
    }
  }, []);

  const handleFlip = (id: number) => {
    setFlippedIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
    setReadIds((prev) => {
      if (prev.includes(id)) return prev;
      const next = [...prev, id];
      try {
        window.localStorage.setItem(READ_KEY, JSON.stringify(next));
      } catch {
        // ignore storage errors
      }
      return next;
    });
  };

  const toggleFavorite = (id: number) => {
    setFavIds((prev) => {
      const next = prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id];
      try {
        window.localStorage.setItem(FAV_KEY, JSON.stringify(next));
      } catch {
        // ignore storage errors
      }
      return next;
    });
  };

  const handleShuffle = () => {
    const regularIds = LOVE_REASONS.filter((r) => !r.isFinal).map((r) => r.id);
    for (let i = regularIds.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [regularIds[i], regularIds[j]] = [regularIds[j], regularIds[i]];
    }
    setShuffledOrder([...regularIds, 100]);
  };

  const orderedReasons = useMemo(() => {
    const base = shuffledOrder
      ? shuffledOrder
          .map((id) => LOVE_REASONS.find((r) => r.id === id))
          .filter((r): r is NonNullable<typeof r> => Boolean(r))
      : LOVE_REASONS;

    if (filter === "favorites") return base.filter((r) => favIds.includes(r.id));
    if (filter === "unread") return base.filter((r) => !readIds.includes(r.id));
    return base;
  }, [favIds, filter, readIds, shuffledOrder]);

  const progressPct = Math.round((readIds.length / LOVE_REASONS.length) * 100);

  return (
    <PageShell className="py-12 sm:py-16">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeader
          eyebrow="Chapter 05 · 100 Reasons"
          title="100 Reasons Why I Love You"
          subtitle="A hundred little truths about you—tap any card to flip it open, and save your favourites along the way."
        />

        {/* Progress & Toolbar */}
        <div className="mt-10 rounded-3xl glass-card p-5 sm:p-6 space-y-5">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div>
              <p className="text-[11px] uppercase tracking-[0.2em] text-cocoa-soft">
                Discovery Progress
              </p>
              <p className="font-cormorant text-2xl font-semibold text-cocoa mt-0.5">
                {readIds.length} of {LOVE_REASONS.length} reasons discovered
              </p>
            </div>
            <div className="flex flex-wrap items-center gap-2">
              <button
                type="button"
                onClick={() => setFilter("all")}
                className={`rounded-full px-3.5 py-1.5 text-xs font-medium transition-colors ${
                  filter === "all"
                    ? "bg-cocoa text-paper"
                    : "bg-cream-soft text-cocoa-soft hover:text-cocoa"
                }`}
              >
                All (100)
              </button>
              <button
                type="button"
                onClick={() => setFilter("unread")}
                className={`rounded-full px-3.5 py-1.5 text-xs font-medium transition-colors ${
                  filter === "unread"
                    ? "bg-cocoa text-paper"
                    : "bg-cream-soft text-cocoa-soft hover:text-cocoa"
                }`}
              >
                Unread ({LOVE_REASONS.length - readIds.length})
              </button>
              <button
                type="button"
                onClick={() => setFilter("favorites")}
                className={`inline-flex items-center gap-1 rounded-full px-3.5 py-1.5 text-xs font-medium transition-colors ${
                  filter === "favorites"
                    ? "bg-dusty-rose text-paper"
                    : "bg-cream-soft text-cocoa-soft hover:text-cocoa"
                }`}
              >
                <Heart className="w-3 h-3" />
                <span>Favourites ({favIds.length})</span>
              </button>
              <button
                type="button"
                onClick={handleShuffle}
                className="inline-flex items-center gap-1.5 rounded-full bg-paper border border-champagne/70 px-3.5 py-1.5 text-xs font-medium text-cocoa hover:border-dusty-rose transition-colors"
              >
                <Shuffle className="w-3.5 h-3.5 text-dusty-rose" />
                <span>Shuffle</span>
              </button>
              {shuffledOrder && (
                <button
                  type="button"
                  onClick={() => setShuffledOrder(null)}
                  className="text-xs text-cocoa-soft underline underline-offset-4 hover:text-cocoa px-2"
                >
                  Reset Order
                </button>
              )}
            </div>
          </div>

          <div className="w-full h-2.5 rounded-full bg-cream-soft overflow-hidden border border-champagne/35">
            <div
              className="h-full rounded-full bg-gradient-to-r from-blush via-dusty-rose to-champagne transition-all duration-500"
              style={{ width: `${progressPct}%` }}
            />
          </div>
        </div>

        {/* 3-Column Desktop Grid */}
        {orderedReasons.length === 0 ? (
          <div className="mt-12 rounded-3xl bg-paper border border-champagne/55 p-10 text-center max-w-md mx-auto">
            <Sparkles className="w-7 h-7 text-dusty-rose mx-auto mb-3" />
            <p className="font-cormorant text-2xl font-semibold text-cocoa">
              {filter === "favorites"
                ? "No favourite reasons saved yet"
                : "You've discovered all 100 reasons! ♡"}
            </p>
            <button
              type="button"
              onClick={() => setFilter("all")}
              className="mt-4 rounded-full bg-cocoa px-5 py-2 text-xs font-medium text-paper"
            >
              Show All 100
            </button>
          </div>
        ) : (
          <div className="mt-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 sm:gap-6">
            {orderedReasons.map((reason) => (
              <FlipReasonCard
                key={reason.id}
                reason={reason}
                isFlipped={flippedIds.includes(reason.id)}
                isRead={readIds.includes(reason.id)}
                isFavorite={favIds.includes(reason.id)}
                onFlip={() => handleFlip(reason.id)}
                onToggleFavorite={() => toggleFavorite(reason.id)}
              />
            ))}
          </div>
        )}

        <div className="mt-16 text-center">
          <Link
            href="/future"
            className="inline-flex items-center gap-2.5 rounded-full bg-cocoa px-7 py-3.5 text-sm font-medium text-paper shadow-editorial hover:bg-dusty-rose transition-colors"
          >
            <span>Next: Our Future Bucket List</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </div>
    </PageShell>
  );
}

