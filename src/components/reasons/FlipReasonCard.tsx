"use client";

import React from "react";
import { Check, Heart, RotateCw, Sparkles } from "lucide-react";
import { LoveReason } from "@/types/content";

interface FlipReasonCardProps {
  reason: LoveReason;
  isFlipped: boolean;
  isRead: boolean;
  isFavorite: boolean;
  onFlip: () => void;
  onToggleFavorite: () => void;
}

export function FlipReasonCard({
  reason,
  isFlipped,
  isRead,
  isFavorite,
  onFlip,
  onToggleFavorite,
}: FlipReasonCardProps) {
  const formattedNumber = String(reason.id).padStart(3, "0");

  return (
    <div
      className={`perspective-1200 card-vis-auto ${
        reason.isFinal ? "sm:col-span-2 lg:col-span-3" : ""
      }`}
    >
      <div
        style={{ transform: isFlipped ? "rotateY(180deg)" : "rotateY(0deg)" }}
        className={`relative preserve-3d cursor-pointer transition-transform duration-500 ease-out will-change-transform ${reason.isFinal ? "min-h-[250px]" : "min-h-[260px]"
          }`}
        onClick={onFlip}
        role="button"
        tabIndex={0}
        aria-pressed={isFlipped}
        aria-label={`Reason ${reason.id}: ${reason.frontTitle}. Press Enter to flip.`}
        onKeyDown={(e) => {
          if (e.key === "Enter" || e.key === " ") {
            e.preventDefault();
            onFlip();
          }
        }}
      >
        {/* FRONT FACE */}
        <div
          className={`backface-hidden absolute inset-0 rounded-2xl p-6 flex flex-col justify-between border shadow-card transition-shadow hover:shadow-editorial ${reason.isFinal
            ? "bg-gradient-to-br from-paper via-[#F9ECE8] to-[#F3E2D4] border-dusty-rose/70"
            : "bg-paper border-champagne/60"
            }`}
        >
          <div className="flex items-center justify-between gap-2">
            <span
              className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-[11px] font-semibold tracking-wider ${reason.isFinal
                ? "bg-dusty-rose text-paper"
                : "bg-cream-soft text-dusty-rose"
                }`}
            >
              {reason.isFinal && <Sparkles className="w-3 h-3" />}
              <span>#{formattedNumber}</span>
            </span>

            <div className="flex items-center gap-2">
              {isRead && (
                <span
                  title="Discovered"
                  className="inline-flex items-center justify-center w-6 h-6 rounded-full bg-sage/20 text-cocoa"
                >
                  <Check className="w-3.5 h-3.5 text-sage" />
                </span>
              )}
              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  onToggleFavorite();
                }}
                aria-label={isFavorite ? "Remove reason from favourites" : "Add reason to favourites"}
                className="p-1.5 rounded-full hover:bg-blush/40 transition-colors"
              >
                <Heart
                  className={`w-4 h-4 ${isFavorite ? "text-dusty-rose fill-dusty-rose" : "text-cocoa-soft"
                    }`}
                />
              </button>
            </div>
          </div>

          <div className="my-auto py-3">
            <p className="text-[10px] uppercase tracking-[0.2em] text-cocoa-soft">
              {reason.category}
            </p>
            <h2
              className={`mt-2 font-cormorant font-semibold text-cocoa leading-snug ${reason.isFinal ? "text-2xl sm:text-3xl" : "text-2xl"
                }`}
            >
              {reason.frontTitle}
            </h2>
          </div>

          <div className="flex items-center justify-between text-xs text-cocoa-soft pt-3 border-t border-champagne/35">
            <span>Tap to read note</span>
            <RotateCw className="w-3.5 h-3.5 text-dusty-rose" />
          </div>
        </div>

        {/* BACK FACE */}
        <div
          className={`backface-hidden rotate-y-180 absolute inset-0 rounded-2xl p-6 flex flex-col justify-between border shadow-editorial ${reason.isFinal
            ? "bg-gradient-to-br from-[#FBF3EF] to-blush/35 border-dusty-rose"
            : "bg-cream-soft border-dusty-rose/45"
            }`}
        >
          <div className="flex items-center justify-between gap-2">
            <span className="font-cormorant text-sm font-semibold text-dusty-rose">
              Reason #{formattedNumber}
            </span>
            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                onToggleFavorite();
              }}
              aria-label={isFavorite ? "Remove reason from favourites" : "Add reason to favourites"}
              className="p-1.5 rounded-full bg-paper/80 hover:bg-blush/50 transition-colors"
            >
              <Heart
                className={`w-4 h-4 ${isFavorite ? "text-dusty-rose fill-dusty-rose" : "text-cocoa-soft"
                  }`}
              />
            </button>
          </div>

          <p
            className={`my-auto font-playfair italic text-cocoa leading-relaxed ${reason.isFinal ? "text-base sm:text-lg" : "text-sm sm:text-[15px]"
              }`}
          >
            “{reason.backMessage}”
          </p>

          <div className="flex items-center justify-between text-[11px] uppercase tracking-[0.16em] text-cocoa-soft pt-3 border-t border-champagne/45">
            <span>{reason.category}</span>
            <span className="text-dusty-rose">Tap to flip back</span>
          </div>
        </div>
      </div>
    </div>
  );
}
