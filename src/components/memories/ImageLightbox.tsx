"use client";

import React, { useEffect } from "react";
import { AnimatePresence, motion } from "motion/react";
import { ChevronLeft, ChevronRight, Heart, MapPin, X } from "lucide-react";
import { MemoryItem } from "@/types/content";
import { ArchivalPhoto } from "@/components/media/ArchivalPhoto";
import { EDITORIAL_EASE } from "@/lib/motion";

interface ImageLightboxProps {
  items: MemoryItem[];
  activeIndex: number | null;
  favorites: string[];
  onClose: () => void;
  onPrev: () => void;
  onNext: () => void;
  onToggleFavorite: (id: string) => void;
}

export function ImageLightbox({
  items,
  activeIndex,
  favorites,
  onClose,
  onPrev,
  onNext,
  onToggleFavorite,
}: ImageLightboxProps) {
  const activeItem = activeIndex !== null ? items[activeIndex] : null;

  useEffect(() => {
    if (!activeItem) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
      if (e.key === "ArrowLeft") onPrev();
      if (e.key === "ArrowRight") onNext();
    };
    window.addEventListener("keydown", handleKey);
    return () => window.removeEventListener("keydown", handleKey);
  }, [activeItem, onClose, onPrev, onNext]);

  return (
    <AnimatePresence>
      {activeItem && activeIndex !== null && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.25 }}
          role="dialog"
          aria-modal="true"
          aria-label={`Memory viewer: ${activeItem.title}`}
          className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-cocoa/35 backdrop-blur-md"
          onClick={onClose}
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.96, y: 10 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: 8 }}
            transition={{ duration: 0.3, ease: EDITORIAL_EASE }}
            onClick={(e) => e.stopPropagation()}
            className="relative w-full max-w-4xl rounded-3xl glass-editorial shadow-2xl overflow-hidden"
          >
            {/* Top Bar */}
            <div className="flex items-center justify-between px-5 py-3.5 border-b border-champagne/40 bg-cream/70">
              <span className="text-xs uppercase tracking-[0.2em] text-cocoa-soft">
                Memory {activeIndex + 1} of {items.length} · {activeItem.category}
              </span>
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => onToggleFavorite(activeItem.id)}
                  aria-label="Toggle favourite memory"
                  className="inline-flex items-center gap-1.5 rounded-full bg-paper border border-champagne/60 px-3 py-1.5 text-xs font-medium text-cocoa hover:border-dusty-rose"
                >
                  <Heart
                    className={`w-3.5 h-3.5 ${favorites.includes(activeItem.id)
                      ? "text-dusty-rose fill-dusty-rose"
                      : "text-cocoa-soft"
                      }`}
                  />
                  <span>{favorites.includes(activeItem.id) ? "Favourited" : "Favourite"}</span>
                </button>
                <button
                  type="button"
                  onClick={onClose}
                  aria-label="Close photo viewer"
                  className="p-2 rounded-full bg-paper border border-champagne/60 text-cocoa hover:text-dusty-rose"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>
            </div>

            {/* Body */}
            <div className="grid grid-cols-1 md:grid-cols-12 items-center">
              <div className="md:col-span-7 p-5 sm:p-7 bg-cream-soft/50 flex items-center justify-center">
                <ArchivalPhoto
                  photo={activeItem.photo}
                  className="rounded-xl shadow-card w-full max-w-sm max-h-[65vh]"
                />
              </div>

              <div className="md:col-span-5 p-6 sm:p-8 space-y-4">
                <p className="text-[11px] uppercase tracking-[0.22em] text-dusty-rose font-medium">
                  {activeItem.dateLabel}
                </p>
                <h2 className="font-cormorant text-3xl font-semibold text-cocoa leading-tight">
                  {activeItem.title}
                </h2>
                <p className="font-script text-2xl text-cocoa leading-snug">
                  “{activeItem.caption}”
                </p>
                {activeItem.locationLabel && (
                  <p className="inline-flex items-center gap-1.5 text-xs text-cocoa-soft pt-1">
                    <MapPin className="w-3.5 h-3.5 text-dusty-rose" />
                    <span>{activeItem.locationLabel}</span>
                  </p>
                )}

                <div className="pt-5 flex items-center gap-3 border-t border-champagne/40">
                  <button
                    type="button"
                    onClick={onPrev}
                    aria-label="Previous memory"
                    className="inline-flex items-center gap-1.5 rounded-full bg-cream-soft border border-champagne/65 px-4 py-2 text-xs font-medium text-cocoa hover:bg-blush/40 transition-colors"
                  >
                    <ChevronLeft className="w-4 h-4" />
                    <span>Previous</span>
                  </button>
                  <button
                    type="button"
                    onClick={onNext}
                    aria-label="Next memory"
                    className="inline-flex items-center gap-1.5 rounded-full bg-cocoa px-4 py-2 text-xs font-medium text-paper hover:bg-dusty-rose transition-colors"
                  >
                    <span>Next</span>
                    <ChevronRight className="w-4 h-4" />
                  </button>
                </div>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

