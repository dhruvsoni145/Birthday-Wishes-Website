"use client";

import React, { useEffect, useMemo, useRef, useState } from "react";
import { ChevronLeft, ChevronRight, Heart, LayoutGrid, SlidersHorizontal } from "lucide-react";
import { MEMORIES } from "@/data/memories";
import { PageShell, SectionHeader } from "@/components/layout/PageShell";
import { PolaroidCard } from "@/components/media/PolaroidCard";
import { ImageLightbox } from "@/components/memories/ImageLightbox";

type FilterOption = "All" | "Favourites" | "Moments" | "Dates" | "Adventures" | "Everyday";

const STORAGE_KEY = "olw_favorite_memories_v1";

export default function MemoriesPage() {
  const [viewMode, setViewMode] = useState<"masonry" | "carousel">("masonry");
  const [filter, setFilter] = useState<FilterOption>("All");
  const [favorites, setFavorites] = useState<string[]>([]);
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);
  const carouselRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    try {
      const saved = window.localStorage.getItem(STORAGE_KEY);
      if (saved) {
        setFavorites(JSON.parse(saved));
      }
    } catch {
      // ignore storage errors
    }
  }, []);

  const toggleFavorite = (id: string) => {
    setFavorites((prev) => {
      const next = prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id];
      try {
        window.localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
      } catch {
        // ignore storage errors
      }
      return next;
    });
  };

  const filteredMemories = useMemo(() => {
    if (filter === "All") return MEMORIES;
    if (filter === "Favourites") return MEMORIES.filter((m) => favorites.includes(m.id));
    return MEMORIES.filter((m) => m.category === filter);
  }, [filter, favorites]);

  const scrollCarousel = (dir: -1 | 1) => {
    if (!carouselRef.current) return;
    carouselRef.current.scrollBy({ left: dir * 340, behavior: "smooth" });
  };

  const categories: FilterOption[] = ["All", "Moments", "Dates", "Adventures", "Everyday", "Favourites"];

  return (
    <PageShell className="py-12 sm:py-16">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeader
          eyebrow="Chapter 03 · Our Memories"
          title="Polaroids From Our Story"
          subtitle="Click any photograph to open it in full view, swipe through the album, or mark your favourites ♡"
        />

        {/* Controls Bar */}
        <div className="mt-10 flex flex-col md:flex-row items-center justify-between gap-4 rounded-2xl glass-card p-3.5 sm:p-4">
          <div className="flex flex-wrap items-center justify-center gap-2">
            {categories.map((cat) => {
              const active = filter === cat;
              const label = cat === "Favourites" ? `Favourites ♡ (${favorites.length})` : cat;
              return (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setFilter(cat)}
                  className={`rounded-full px-3.5 py-1.5 text-xs sm:text-sm font-medium transition-colors ${
                    active
                      ? "bg-cocoa text-paper"
                      : "bg-cream-soft text-cocoa-soft hover:bg-blush/40 hover:text-cocoa"
                  }`}
                >
                  {label}
                </button>
              );
            })}
          </div>

          <div className="flex items-center gap-2 rounded-full bg-cream-soft p-1 border border-champagne/45">
            <button
              type="button"
              onClick={() => setViewMode("masonry")}
              className={`inline-flex items-center gap-1.5 rounded-full px-3.5 py-1.5 text-xs font-medium transition-colors ${
                viewMode === "masonry" ? "bg-paper text-cocoa shadow-xs" : "text-cocoa-soft"
              }`}
            >
              <LayoutGrid className="w-3.5 h-3.5" />
              <span>Masonry</span>
            </button>
            <button
              type="button"
              onClick={() => setViewMode("carousel")}
              className={`inline-flex items-center gap-1.5 rounded-full px-3.5 py-1.5 text-xs font-medium transition-colors ${
                viewMode === "carousel" ? "bg-paper text-cocoa shadow-xs" : "text-cocoa-soft"
              }`}
            >
              <SlidersHorizontal className="w-3.5 h-3.5" />
              <span>Carousel</span>
            </button>
          </div>
        </div>

        {/* Empty favourites state */}
        {filteredMemories.length === 0 ? (
          <div className="mt-12 rounded-3xl bg-paper border border-champagne/55 p-12 text-center max-w-lg mx-auto">
            <Heart className="w-8 h-8 text-dusty-rose mx-auto mb-3" />
            <h2 className="font-cormorant text-2xl font-semibold text-cocoa">
              No favourite memories selected yet
            </h2>
            <p className="mt-2 text-sm text-cocoa-soft">
              Tap the little heart icon on any Polaroid card to collect your favourites here.
            </p>
            <button
              type="button"
              onClick={() => setFilter("All")}
              className="mt-5 rounded-full bg-cocoa px-5 py-2 text-xs font-medium text-paper hover:bg-dusty-rose transition-colors"
            >
              View All Memories
            </button>
          </div>
        ) : viewMode === "masonry" ? (
          /* Masonry Gallery */
          <div className="mt-10 columns-1 sm:columns-2 lg:columns-3 gap-6 sm:gap-7 space-y-7">
            {filteredMemories.map((memory, index) => (
              <div key={memory.id} className="break-inside-avoid pt-2">
                <PolaroidCard
                  photo={memory.photo}
                  caption={memory.caption}
                  dateLabel={memory.dateLabel}
                  tiltDeg={memory.tiltDeg}
                  isFavorite={favorites.includes(memory.id)}
                  onToggleFavorite={() => toggleFavorite(memory.id)}
                  onClick={() => setLightboxIndex(index)}
                />
              </div>
            ))}
          </div>
        ) : (
          /* Horizontal Swipe Carousel */
          <div className="mt-10 relative">
            <div className="flex items-center justify-end gap-2 mb-4">
              <button
                type="button"
                onClick={() => scrollCarousel(-1)}
                aria-label="Scroll memories left"
                className="p-2.5 rounded-full bg-paper border border-champagne/60 text-cocoa hover:border-dusty-rose"
              >
                <ChevronLeft className="w-4 h-4" />
              </button>
              <button
                type="button"
                onClick={() => scrollCarousel(1)}
                aria-label="Scroll memories right"
                className="p-2.5 rounded-full bg-paper border border-champagne/60 text-cocoa hover:border-dusty-rose"
              >
                <ChevronRight className="w-4 h-4" />
              </button>
            </div>

            <div
              ref={carouselRef}
              className="flex gap-6 overflow-x-auto snap-x snap-mandatory pb-6 pt-3 px-2"
            >
              {filteredMemories.map((memory, index) => (
                <div
                  key={memory.id}
                  className="snap-center shrink-0 w-[290px] sm:w-[330px]"
                >
                  <PolaroidCard
                    photo={memory.photo}
                    caption={memory.caption}
                    dateLabel={memory.dateLabel}
                    tiltDeg={memory.tiltDeg * 0.5}
                    isFavorite={favorites.includes(memory.id)}
                    onToggleFavorite={() => toggleFavorite(memory.id)}
                    onClick={() => setLightboxIndex(index)}
                  />
                </div>
              ))}
            </div>
          </div>
        )}
      </div>

      {/* Lightbox */}
      <ImageLightbox
        items={filteredMemories}
        activeIndex={lightboxIndex}
        favorites={favorites}
        onClose={() => setLightboxIndex(null)}
        onPrev={() =>
          setLightboxIndex((prev) =>
            prev === null ? null : (prev - 1 + filteredMemories.length) % filteredMemories.length
          )
        }
        onNext={() =>
          setLightboxIndex((prev) =>
            prev === null ? null : (prev + 1) % filteredMemories.length
          )
        }
        onToggleFavorite={toggleFavorite}
      />
    </PageShell>
  );
}

