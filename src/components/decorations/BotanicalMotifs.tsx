"use client";

import React from "react";
import { motion } from "motion/react";

export function BotanicalSprig({
  className = "",
  flip = false,
}: {
  className?: string;
  flip?: boolean;
}) {
  return (
    <svg
      viewBox="0 0 140 180"
      fill="none"
      aria-hidden="true"
      className={`${flip ? "-scale-x-100" : ""} ${className}`}
    >
      <path
        d="M72 172C68 134 66 96 76 48C80 28 88 16 96 8"
        stroke="#A7A78E"
        strokeWidth="1.4"
        strokeLinecap="round"
      />
      <path
        d="M71 132C52 126 36 116 28 100C46 98 62 110 71 132Z"
        fill="#A7A78E"
        fillOpacity="0.22"
        stroke="#A7A78E"
        strokeWidth="1.1"
      />
      <path
        d="M72 104C92 96 108 82 114 66C96 68 80 82 72 104Z"
        fill="#A7A78E"
        fillOpacity="0.18"
        stroke="#A7A78E"
        strokeWidth="1.1"
      />
      <path
        d="M74 74C56 66 44 52 40 34C56 38 68 52 74 74Z"
        fill="#EBCBC6"
        fillOpacity="0.35"
        stroke="#C58D91"
        strokeWidth="1.1"
      />
      <circle cx="96" cy="14" r="5.5" fill="#EBCBC6" fillOpacity="0.6" stroke="#C58D91" strokeWidth="1" />
      <circle cx="84" cy="34" r="3.5" fill="#D7BEA2" fillOpacity="0.55" stroke="#C58D91" strokeWidth="0.9" />
      <circle cx="52" cy="86" r="2.5" fill="#B99AA8" fillOpacity="0.45" />
    </svg>
  );
}

export function WaxSeal({
  label = "♡",
  size = "md",
  className = "",
}: {
  label?: string;
  size?: "sm" | "md" | "lg";
  className?: string;
}) {
  const dimensions =
    size === "sm" ? "h-11 w-11 text-xs" : size === "lg" ? "h-16 w-16 text-base" : "h-14 w-14 text-sm";

  return (
    <span
      className={`relative inline-flex items-center justify-center rounded-full shadow-md select-none ${dimensions} ${className}`}
      style={{
        background:
          "radial-gradient(circle at 32% 30%, #d9a5a8 0%, #c58d91 58%, #a66c71 100%)",
        boxShadow:
          "inset 0 2px 4px rgba(255,255,255,0.4), inset 0 -3px 6px rgba(89,67,63,0.32), 0 6px 14px rgba(89,67,63,0.2)",
      }}
    >
      <span className="absolute inset-1.5 rounded-full border border-[#fcf8f3]/40" />
      <span className="font-cormorant font-semibold tracking-wide text-[#fcf8f3]">
        {label}
      </span>
    </span>
  );
}

export function BirthdayCake({
  candlesLit,
  onToggleCandles,
}: {
  candlesLit: boolean;
  onToggleCandles: () => void;
}) {
  return (
    <button
      type="button"
      onClick={onToggleCandles}
      aria-label={candlesLit ? "Make a wish and blow out the birthday candles" : "Relight the birthday candles"}
      className="group relative inline-flex flex-col items-center focus:outline-none focus-visible:ring-2 focus-visible:ring-dusty-rose rounded-2xl p-2 transition-transform hover:scale-[1.03]"
    >
      <svg viewBox="0 0 120 112" className="w-24 h-24 sm:w-28 sm:h-28 overflow-visible" aria-hidden="true">
        {/* Soft plate */}
        <ellipse cx="60" cy="96" rx="46" ry="7" fill="#D7BEA2" fillOpacity="0.45" />
        <ellipse cx="60" cy="94" rx="40" ry="5" fill="#FCF8F3" stroke="#D7BEA2" strokeWidth="1" />

        {/* Bottom cake tier */}
        <rect x="28" y="64" width="64" height="28" rx="6" fill="#EBCBC6" stroke="#C58D91" strokeWidth="1.2" />
        <path
          d="M28 72 Q36 78 44 72 Q52 78 60 72 Q68 78 76 72 Q84 78 92 72"
          fill="none"
          stroke="#FCF8F3"
          strokeWidth="2.6"
          strokeLinecap="round"
        />

        {/* Top cake tier */}
        <rect x="38" y="42" width="44" height="22" rx="5" fill="#FCF8F3" stroke="#D7BEA2" strokeWidth="1.2" />
        <path
          d="M38 49 Q45 54 52 49 Q60 54 68 49 Q75 54 82 49"
          fill="none"
          stroke="#EBCBC6"
          strokeWidth="2.4"
          strokeLinecap="round"
        />

        {/* Mini heart motif on cake */}
        <path
          d="M60 85 C60 85 55 81.5 55 78.8 C55 77.2 56.3 76 57.8 76 C58.8 76 59.6 76.6 60 77.4 C60.4 76.6 61.2 76 62.2 76 C63.7 76 65 77.2 65 78.8 C65 81.5 60 85 60 85 Z"
          fill="#C58D91"
        />

        {/* Candles */}
        {[48, 60, 72].map((cx, index) => (
          <g key={cx}>
            <rect x={cx - 2} y="25" width="4" height="17" rx="1.5" fill={index === 1 ? "#C58D91" : "#D7BEA2"} />
            <line x1={cx} y1="22" x2={cx} y2="25" stroke="#59433F" strokeWidth="1" />
            {candlesLit && (
              <motion.g
                animate={{
                  scale: [1, 1.12, 0.96, 1.06, 1],
                  opacity: [0.92, 1, 0.88, 1, 0.92],
                }}
                transition={{
                  duration: 1.6 + index * 0.2,
                  repeat: Infinity,
                  ease: "easeInOut",
                }}
                style={{ originX: `${cx}px`, originY: "22px" }}
              >
                <ellipse cx={cx} cy="16" rx="4.5" ry="6.5" fill="#F2C88B" fillOpacity="0.35" />
                <path
                  d={`M${cx} 11 C${cx + 3} 15 ${cx + 2.6} 20 ${cx} 21 C${cx - 2.6} 20 ${cx - 3} 15 ${cx} 11 Z`}
                  fill="#E8A95C"
                />
                <circle cx={cx} cy="17.5" r="1.3" fill="#FFF7DF" />
              </motion.g>
            )}
          </g>
        ))}
      </svg>
      <span className="mt-1 text-[11px] tracking-wider uppercase text-cocoa-soft group-hover:text-dusty-rose transition-colors">
        {candlesLit ? "Tap to make a wish ♡" : "Wish made · Tap to relight"}
      </span>
    </button>
  );
}

