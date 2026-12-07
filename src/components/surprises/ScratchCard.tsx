"use client";

import React, { useEffect, useRef, useState } from "react";
import { motion } from "motion/react";
import { Sparkles } from "lucide-react";
import { ArchivalPhoto } from "@/components/media/ArchivalPhoto";
import { SCRATCH_SURPRISE } from "@/data/surprises";

export function ScratchCard() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const [revealed, setRevealed] = useState(false);
  const [scratchPercent, setScratchPercent] = useState(0);
  const isDrawingRef = useRef(false);

  const paintFoil = () => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const { width, height } = canvas;
    ctx.globalCompositeOperation = "source-over";
    const grad = ctx.createLinearGradient(0, 0, width, height);
    grad.addColorStop(0, "#E3CCB5");
    grad.addColorStop(0.45, "#D7BEA2");
    grad.addColorStop(1, "#C9AA8B");
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, width, height);

    // Delicate foil speckles
    ctx.fillStyle = "rgba(252, 248, 243, 0.24)";
    for (let i = 0; i < 60; i++) {
      const x = (i * 47) % width;
      const y = (i * 83) % height;
      ctx.beginPath();
      ctx.arc(x, y, 1.5, 0, Math.PI * 2);
      ctx.fill();
    }

    ctx.fillStyle = "#59433F";
    ctx.font = "600 16px Georgia, serif";
    ctx.textAlign = "center";
    ctx.fillText("Scratch Gently With Your Finger or Cursor ♡", width / 2, height / 2 - 6);
    ctx.font = "12px sans-serif";
    ctx.fillStyle = "rgba(89, 67, 63, 0.72)";
    ctx.fillText("A hidden birthday wish & keepsake await underneath", width / 2, height / 2 + 20);
  };

  useEffect(() => {
    paintFoil();
  }, []);

  const measureScratched = () => {
    const canvas = canvasRef.current;
    if (!canvas || revealed) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const pixels = ctx.getImageData(0, 0, canvas.width, canvas.height).data;
    let transparent = 0;
    const step = 16; // sample every 4th pixel for speed
    let sampled = 0;
    for (let i = 3; i < pixels.length; i += step) {
      sampled += 1;
      if (pixels[i] < 40) transparent += 1;
    }
    const pct = Math.round((transparent / Math.max(1, sampled)) * 100);
    setScratchPercent(pct);
    if (pct >= 42) {
      setRevealed(true);
    }
  };

  const scratchAt = (clientX: number, clientY: number) => {
    const canvas = canvasRef.current;
    if (!canvas || revealed) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const rect = canvas.getBoundingClientRect();
    const scaleX = canvas.width / rect.width;
    const scaleY = canvas.height / rect.height;
    const x = (clientX - rect.left) * scaleX;
    const y = (clientY - rect.top) * scaleY;

    ctx.globalCompositeOperation = "destination-out";
    ctx.beginPath();
    ctx.arc(x, y, 26, 0, Math.PI * 2);
    ctx.fill();
  };

  return (
    <div className="rounded-3xl bg-paper border border-champagne/70 p-5 sm:p-7 shadow-card">
      <div className="flex flex-wrap items-center justify-between gap-3 mb-4">
        <div>
          <p className="text-[11px] uppercase tracking-[0.2em] text-dusty-rose font-medium">
            {SCRATCH_SURPRISE.eyebrow}
          </p>
          <h3 className="font-cormorant text-2xl sm:text-3xl font-semibold text-cocoa">
            Scratch-to-Reveal Keepsake
          </h3>
        </div>
        <div className="flex items-center gap-2">
          {!revealed ? (
            <button
              type="button"
              onClick={() => setRevealed(true)}
              className="rounded-full bg-cream-soft border border-champagne/65 px-3.5 py-1.5 text-xs font-medium text-cocoa hover:bg-blush/35 transition-colors"
            >
              Reveal Gently
            </button>
          ) : (
            <button
              type="button"
              onClick={() => {
                setRevealed(false);
                setScratchPercent(0);
                setTimeout(paintFoil, 30);
              }}
              className="rounded-full bg-cream-soft border border-champagne/65 px-3.5 py-1.5 text-xs font-medium text-cocoa hover:bg-blush/35 transition-colors"
            >
              Reset Foil
            </button>
          )}
        </div>
      </div>

      {/* Underlying Revealed Content + Scratch Canvas */}
      <div className="relative rounded-2xl overflow-hidden border border-champagne/55 bg-cream-soft/60 min-h-[270px]">
        <div className="p-5 sm:p-7 grid grid-cols-1 md:grid-cols-12 gap-6 items-center">
          <div className="md:col-span-6">
            <ArchivalPhoto
              photo={SCRATCH_SURPRISE.secretPhoto}
              className="rounded-xl shadow-xs"
            />
            <p className="mt-2 font-script text-lg text-cocoa-soft text-center">
              {SCRATCH_SURPRISE.secretPhotoCaption}
            </p>
          </div>
          <div className="md:col-span-6 space-y-3">
            <span className="inline-flex items-center gap-1.5 text-xs uppercase tracking-[0.2em] text-dusty-rose font-medium">
              <Sparkles className="w-3.5 h-3.5" />
              <span>Secret Birthday Wish</span>
            </span>
            <h4 className="font-cormorant text-2xl sm:text-3xl font-semibold text-cocoa">
              {SCRATCH_SURPRISE.hiddenTitle}
            </h4>
            <p className="font-playfair italic text-sm sm:text-base text-cocoa/90 leading-relaxed">
              {SCRATCH_SURPRISE.hiddenMessage}
            </p>
          </div>
        </div>

        {!revealed && (
          <motion.canvas
            ref={canvasRef}
            width={680}
            height={320}
            aria-label="Scratch off surface to reveal hidden birthday wish"
            onPointerDown={(e) => {
              isDrawingRef.current = true;
              (e.target as HTMLCanvasElement).setPointerCapture(e.pointerId);
              scratchAt(e.clientX, e.clientY);
            }}
            onPointerMove={(e) => {
              if (!isDrawingRef.current) return;
              scratchAt(e.clientX, e.clientY);
            }}
            onPointerUp={() => {
              isDrawingRef.current = false;
              measureScratched();
            }}
            onPointerCancel={() => {
              isDrawingRef.current = false;
              measureScratched();
            }}
            className="absolute inset-0 w-full h-full cursor-crosshair touch-none z-10"
          />
        )}
      </div>

      {!revealed && scratchPercent > 0 && (
        <p className="mt-2.5 text-xs text-cocoa-soft text-right">
          {scratchPercent}% revealed — keep going ♡
        </p>
      )}
    </div>
  );
}

