"use client";

import React from "react";
import { motion } from "motion/react";
import { Heart, Move } from "lucide-react";
import { PhotoAsset } from "@/types/content";
import { ArchivalPhoto } from "./ArchivalPhoto";
import { EDITORIAL_EASE, SPRING_SMOOTH } from "@/lib/motion";

interface PolaroidCardProps {
  photo: PhotoAsset;
  caption: string;
  dateLabel?: string;
  tiltDeg?: number;
  isFavorite?: boolean;
  onToggleFavorite?: () => void;
  onClick?: () => void;
  priority?: boolean;
  draggable?: boolean;
  floatDelay?: number;
  className?: string;
}

export function PolaroidCard({
  photo,
  caption,
  dateLabel,
  tiltDeg = 0,
  isFavorite = false,
  onToggleFavorite,
  onClick,
  priority = false,
  draggable = false,
  floatDelay = 0,
  className = "",
}: PolaroidCardProps) {
  return (
    <motion.article
      initial={{ opacity: 0, y: 16, rotate: tiltDeg }}
      animate={
        draggable
          ? {
              opacity: 1,
              y: [0, -5, 0],
              rotate: tiltDeg,
            }
          : {
              opacity: 1,
              y: 0,
              rotate: tiltDeg,
            }
      }
      transition={
        draggable
          ? {
              opacity: { duration: 0.5, ease: EDITORIAL_EASE },
              y: {
                duration: 5.5,
                delay: floatDelay,
                repeat: Infinity,
                ease: "easeInOut",
              },
              rotate: { duration: 0.5, ease: EDITORIAL_EASE },
            }
          : { duration: 0.45, ease: EDITORIAL_EASE }
      }
      drag={draggable}
      dragSnapToOrigin={draggable}
      dragElastic={0.2}
      dragTransition={{ bounceStiffness: 240, bounceDamping: 20 }}
      whileDrag={
        draggable
          ? { scale: 1.04, rotate: 0, zIndex: 30, cursor: "grabbing" }
          : undefined
      }
      whileHover={{
        rotate: 0,
        y: -6,
        scale: 1.02,
        transition: SPRING_SMOOTH,
      }}
      className={`group relative bg-paper p-3 sm:p-3.5 pb-5 rounded-[6px] shadow-polaroid border border-champagne/45 will-change-transform ${
        draggable ? "cursor-grab active:cursor-grabbing select-none" : ""
      } ${className}`}
    >
      {/* Delicate translucent washi tape detail */}
      <span
        aria-hidden="true"
        className="pointer-events-none absolute -top-2.5 left-1/2 -translate-x-1/2 w-16 h-5 bg-blush/75 border border-paper/60 -rotate-2 shadow-xs z-10"
      />

      {draggable && (
        <span
          aria-hidden="true"
          className="pointer-events-none opacity-0 group-hover:opacity-100 transition-opacity duration-200 absolute top-5 right-5 z-20 inline-flex items-center gap-1 rounded-full glass-pill px-2.5 py-1 text-[10px] uppercase tracking-wider text-cocoa font-medium"
        >
          <Move className="w-2.5 h-2.5 text-dusty-rose" />
          <span>Move</span>
        </span>
      )}

      <div
        onClick={onClick}
        role={onClick ? "button" : undefined}
        tabIndex={onClick ? 0 : undefined}
        onKeyDown={
          onClick
            ? (e) => {
                if (e.key === "Enter" || e.key === " ") {
                  e.preventDefault();
                  onClick();
                }
              }
            : undefined
        }
        aria-label={onClick ? `Open photo: ${caption}` : undefined}
        className={
          onClick
            ? "cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-dusty-rose"
            : ""
        }
      >
        <ArchivalPhoto photo={photo} priority={priority} />
      </div>

      <div className="mt-3.5 flex items-start justify-between gap-2 px-1">
        <div className="min-w-0">
          <p className="font-script text-xl sm:text-[22px] text-cocoa leading-snug">
            {caption}
          </p>
          {dateLabel && (
            <p className="mt-0.5 text-[11px] uppercase tracking-[0.14em] text-cocoa-soft">
              {dateLabel}
            </p>
          )}
        </div>

        {onToggleFavorite && (
          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              onToggleFavorite();
            }}
            aria-label={isFavorite ? "Remove from favourites" : "Add to favourites"}
            aria-pressed={isFavorite}
            className="shrink-0 mt-0.5 p-1.5 rounded-full hover:bg-blush/40 transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-dusty-rose"
          >
            <Heart
              className={`w-4 h-4 transition-all duration-300 ${
                isFavorite
                  ? "text-dusty-rose fill-dusty-rose scale-110"
                  : "text-cocoa-soft hover:text-dusty-rose"
              }`}
            />
          </button>
        )}
      </div>
    </motion.article>
  );
}
