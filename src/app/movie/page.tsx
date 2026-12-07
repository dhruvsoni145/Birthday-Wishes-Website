"use client";

import React, { useCallback, useEffect, useMemo, useRef, useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion } from "motion/react";
import {
  ArrowRight,
  ChevronLeft,
  ChevronRight,
  Film,
  Maximize2,
  Minimize2,
  Music,
  Pause,
  Play,
  RotateCcw,
} from "lucide-react";
import { MOVIE_SCENES } from "@/data/movie";
import { PageShell, SectionHeader } from "@/components/layout/PageShell";
import { ArchivalPhoto } from "@/components/media/ArchivalPhoto";
import { useMusic } from "@/components/providers/MusicProvider";
import { EDITORIAL_EASE } from "@/lib/motion";

function formatTime(sec: number) {
  const m = Math.floor(sec / 60);
  const s = Math.floor(sec % 60);
  return `${String(m).padStart(2, "0")}:${String(s).padStart(2, "0")}`;
}

export default function MoviePage() {
  const [sceneIndex, setSceneIndex] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);
  const [sceneElapsed, setSceneElapsed] = useState(0);
  const [isCompleted, setIsCompleted] = useState(false);
  const [isFullscreen, setIsFullscreen] = useState(false);

  const stageRef = useRef<HTMLDivElement | null>(null);
  const { startMusic, pauseMusic, isPlaying: musicPlaying, togglePlay: toggleMusic } = useMusic();

  const currentScene = MOVIE_SCENES[sceneIndex];
  const totalDuration = useMemo(
    () => MOVIE_SCENES.reduce((acc, s) => acc + s.durationSec, 0),
    []
  );
  const totalElapsed = useMemo(() => {
    const previous = MOVIE_SCENES.slice(0, sceneIndex).reduce((acc, s) => acc + s.durationSec, 0);
    return Math.min(totalDuration, previous + sceneElapsed);
  }, [sceneElapsed, sceneIndex, totalDuration]);

  const goToScene = useCallback((idx: number) => {
    const bounded = Math.max(0, Math.min(MOVIE_SCENES.length - 1, idx));
    setSceneIndex(bounded);
    setSceneElapsed(0);
    setIsCompleted(false);
  }, []);

  const handleNext = useCallback(() => {
    if (sceneIndex >= MOVIE_SCENES.length - 1) {
      setIsPlaying(false);
      setIsCompleted(true);
      setSceneElapsed(currentScene.durationSec);
    } else {
      goToScene(sceneIndex + 1);
    }
  }, [currentScene.durationSec, goToScene, sceneIndex]);

  const handlePrev = useCallback(() => {
    if (sceneIndex > 0) {
      goToScene(sceneIndex - 1);
    } else {
      setSceneElapsed(0);
    }
  }, [goToScene, sceneIndex]);

  const handlePlayPause = () => {
    if (isCompleted) {
      setSceneIndex(0);
      setSceneElapsed(0);
      setIsCompleted(false);
      setIsPlaying(true);
      if (!musicPlaying) startMusic();
      return;
    }
    const next = !isPlaying;
    setIsPlaying(next);
    if (next && !musicPlaying) {
      startMusic();
    } else if (!next && musicPlaying) {
      pauseMusic();
    }
  };

  const handleReplay = () => {
    setSceneIndex(0);
    setSceneElapsed(0);
    setIsCompleted(false);
    setIsPlaying(true);
    if (!musicPlaying) startMusic();
  };

  useEffect(() => {
    if (!isPlaying || isCompleted) return;
    const tickMs = 150;
    const interval = window.setInterval(() => {
      setSceneElapsed((prev) => prev + tickMs / 1000);
    }, tickMs);
    return () => window.clearInterval(interval);
  }, [isCompleted, isPlaying]);

  useEffect(() => {
    if (!isPlaying || isCompleted) return;
    if (sceneElapsed >= currentScene.durationSec) {
      handleNext();
    }
  }, [currentScene.durationSec, handleNext, isCompleted, isPlaying, sceneElapsed]);

  useEffect(() => {
    const onFsChange = () => {
      setIsFullscreen(Boolean(document.fullscreenElement));
    };
    document.addEventListener("fullscreenchange", onFsChange);
    return () => document.removeEventListener("fullscreenchange", onFsChange);
  }, []);

  const toggleFullscreen = async () => {
    try {
      if (!document.fullscreenElement && stageRef.current) {
        await stageRef.current.requestFullscreen();
      } else if (document.fullscreenElement) {
        await document.exitFullscreen();
      }
    } catch {
      // ignore unsupported fullscreen errors
    }
  };

  const kenBurnsMotion = useMemo(() => {
    switch (currentScene.kenBurns) {
      case "zoom-in":
        return { initial: { scale: 1 }, animate: { scale: 1.09 } };
      case "zoom-out":
        return { initial: { scale: 1.09 }, animate: { scale: 1 } };
      case "pan-left":
        return { initial: { scale: 1.06, x: 18 }, animate: { scale: 1.06, x: -18 } };
      case "pan-right":
        return { initial: { scale: 1.06, x: -18 }, animate: { scale: 1.06, x: 18 } };
    }
  }, [currentScene.kenBurns]);

  const overallPct = Math.round((totalElapsed / totalDuration) * 100);

  return (
    <PageShell className="py-12 sm:py-16">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <SectionHeader
          eyebrow="Chapter 08 · Our Movie"
          title="A Little Film About Us"
          subtitle="Sit back, turn up the music, and watch our favourite moments unfold (~80 seconds)."
        />

        {/* Light-Mode Editorial Cinema Stage */}
        <div
          ref={stageRef}
          className={`mt-10 rounded-3xl glass-editorial shadow-envelope overflow-hidden ${
            isFullscreen ? "p-4 sm:p-8 flex flex-col justify-center bg-cream" : "p-4 sm:p-6 md:p-8"
          }`}
        >
          {/* Stage Viewport */}
          <div className="relative rounded-2xl overflow-hidden border border-champagne/55 bg-cream-soft aspect-[4/3] sm:aspect-[16/9]">
            <AnimatePresence initial={false}>
              <motion.div
                key={currentScene.id}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.85, ease: EDITORIAL_EASE }}
                className="absolute inset-0"
              >
                {currentScene.photo.aspectRatio === "portrait" ? (
                  <div className="relative w-full h-full flex items-center justify-center overflow-hidden bg-cream-soft">
                    {/* Soft blurred warm ambient fill behind portrait frame */}
                    {currentScene.photo.src && (
                      // eslint-disable-next-line @next/next/no-img-element
                      <img
                        src={currentScene.photo.src}
                        alt=""
                        aria-hidden="true"
                        className="absolute inset-0 w-full h-full object-cover blur-2xl opacity-35 scale-110 pointer-events-none"
                      />
                    )}
                    {/* Centered portrait photo with smooth Ken Burns */}
                    <motion.div
                      initial={kenBurnsMotion.initial}
                      animate={isPlaying ? kenBurnsMotion.animate : kenBurnsMotion.initial}
                      transition={{ duration: currentScene.durationSec, ease: "linear" }}
                      className="relative z-10 h-[86%] aspect-[3/4] rounded-2xl overflow-hidden shadow-editorial border-4 border-paper/90 bg-paper"
                    >
                      <ArchivalPhoto
                        photo={currentScene.photo}
                        priority
                        className="w-full h-full border-0"
                      />
                    </motion.div>
                  </div>
                ) : (
                  <motion.div
                    initial={kenBurnsMotion.initial}
                    animate={isPlaying ? kenBurnsMotion.animate : kenBurnsMotion.initial}
                    transition={{ duration: currentScene.durationSec, ease: "linear" }}
                    className="w-full h-full"
                  >
                    <ArchivalPhoto
                      photo={{ ...currentScene.photo, aspectRatio: "landscape" }}
                      priority
                      className="w-full h-full !aspect-auto border-0"
                    />
                  </motion.div>
                )}

                {/* Warm cream/champagne translucent gradient scrim for legible captions */}
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-x-0 bottom-0 z-20 h-[44%] bg-gradient-to-t from-[#F7F0E8] via-[#F7F0E8]/80 to-transparent"
                />

                {/* Cinematic Subtitles */}
                <div className="absolute inset-x-0 bottom-0 z-30 p-4 sm:p-7 md:p-9 text-center">
                  <motion.p
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.55, delay: 0.2 }}
                    className="text-[10px] sm:text-xs uppercase tracking-[0.26em] text-dusty-rose font-semibold"
                  >
                    {currentScene.chapter}
                  </motion.p>
                  <motion.h2
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.65, delay: 0.35 }}
                    className="mt-1.5 font-cormorant text-2xl sm:text-4xl font-semibold text-cocoa leading-tight"
                  >
                    {currentScene.caption}
                  </motion.h2>
                  <motion.p
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.65, delay: 0.5 }}
                    className="mt-1 font-playfair italic text-sm sm:text-base text-cocoa-soft"
                  >
                    {currentScene.subcaption}
                  </motion.p>
                </div>
              </motion.div>
            </AnimatePresence>

            {/* Replay Overlay when finished */}
            <AnimatePresence>
              {isCompleted && (
                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  className="absolute inset-0 z-20 flex flex-col items-center justify-center bg-cream/90 backdrop-blur-sm p-6 text-center"
                >
                  <Film className="w-8 h-8 text-dusty-rose mb-3" />
                  <h3 className="font-cormorant text-3xl sm:text-4xl font-semibold text-cocoa">
                    And That’s Just Chapter One ♡
                  </h3>
                  <p className="mt-2 font-playfair italic text-cocoa-soft max-w-md">
                    Thank you for every memory inside these frames, Kashish.
                  </p>
                  <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
                    <button
                      type="button"
                      onClick={handleReplay}
                      className="inline-flex items-center gap-2 rounded-full bg-cocoa px-6 py-2.5 text-sm font-medium text-paper hover:bg-dusty-rose transition-colors"
                    >
                      <RotateCcw className="w-4 h-4" />
                      <span>Replay Our Movie</span>
                    </button>
                    <Link
                      href="/forever"
                      className="inline-flex items-center gap-2 rounded-full bg-paper border border-champagne/75 px-6 py-2.5 text-sm font-medium text-cocoa hover:border-dusty-rose transition-colors"
                    >
                      <span>Final Chapter</span>
                      <ArrowRight className="w-4 h-4" />
                    </Link>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          {/* Progress Scrubber & Controls */}
          <div className="mt-5 space-y-4">
            <div className="w-full h-2 rounded-full bg-cream-soft overflow-hidden border border-champagne/40">
              <div
                className="h-full rounded-full bg-gradient-to-r from-blush via-dusty-rose to-champagne transition-all duration-200"
                style={{ width: `${overallPct}%` }}
              />
            </div>

            <div className="flex flex-wrap items-center justify-between gap-4">
              {/* Transport controls */}
              <div className="flex items-center gap-2.5">
                <button
                  type="button"
                  onClick={handlePrev}
                  aria-label="Previous scene"
                  className="p-2.5 rounded-full bg-cream-soft border border-champagne/65 text-cocoa hover:border-dusty-rose transition-colors"
                >
                  <ChevronLeft className="w-4 h-4" />
                </button>
                <button
                  type="button"
                  onClick={handlePlayPause}
                  aria-label={isPlaying ? "Pause movie" : "Play movie"}
                  className="inline-flex items-center gap-2 rounded-full bg-cocoa px-5 py-2.5 text-xs sm:text-sm font-medium text-paper hover:bg-dusty-rose transition-colors"
                >
                  {isPlaying ? <Pause className="w-4 h-4" /> : <Play className="w-4 h-4" />}
                  <span>{isCompleted ? "Replay" : isPlaying ? "Pause" : "Play Movie"}</span>
                </button>
                <button
                  type="button"
                  onClick={handleNext}
                  aria-label="Next scene"
                  className="p-2.5 rounded-full bg-cream-soft border border-champagne/65 text-cocoa hover:border-dusty-rose transition-colors"
                >
                  <ChevronRight className="w-4 h-4" />
                </button>
                <button
                  type="button"
                  onClick={handleReplay}
                  aria-label="Restart movie"
                  className="p-2.5 rounded-full bg-cream-soft border border-champagne/65 text-cocoa hover:border-dusty-rose transition-colors"
                >
                  <RotateCcw className="w-4 h-4" />
                </button>
              </div>

              {/* Scene Dots */}
              <div className="hidden md:flex items-center gap-1.5">
                {MOVIE_SCENES.map((s, idx) => (
                  <button
                    key={s.id}
                    type="button"
                    onClick={() => goToScene(idx)}
                    aria-label={`Jump to scene ${idx + 1}: ${s.chapter}`}
                    className={`h-2 rounded-full transition-all ${
                      idx === sceneIndex
                        ? "w-6 bg-dusty-rose"
                        : "w-2 bg-champagne/65 hover:bg-dusty-rose/60"
                    }`}
                  />
                ))}
              </div>

              {/* Time + Music + Fullscreen */}
              <div className="flex items-center gap-3 text-xs text-cocoa-soft">
                <span className="font-medium tabular-nums">
                  {formatTime(totalElapsed)} / {formatTime(totalDuration)}
                </span>
                <button
                  type="button"
                  onClick={toggleMusic}
                  aria-label={musicPlaying ? "Mute background music" : "Play background music"}
                  className={`inline-flex items-center gap-1.5 rounded-full border px-3 py-1.5 font-medium transition-colors ${
                    musicPlaying
                      ? "bg-blush/45 border-dusty-rose/60 text-cocoa"
                      : "bg-cream-soft border-champagne/65 text-cocoa-soft"
                  }`}
                >
                  <Music className="w-3.5 h-3.5 text-dusty-rose" />
                  <span>{musicPlaying ? "Music On" : "Music Off"}</span>
                </button>
                <button
                  type="button"
                  onClick={toggleFullscreen}
                  aria-label={isFullscreen ? "Exit fullscreen" : "Enter fullscreen"}
                  className="p-2 rounded-full bg-cream-soft border border-champagne/65 text-cocoa hover:border-dusty-rose transition-colors"
                >
                  {isFullscreen ? (
                    <Minimize2 className="w-4 h-4" />
                  ) : (
                    <Maximize2 className="w-4 h-4" />
                  )}
                </button>
              </div>
            </div>
          </div>
        </div>

        <div className="mt-14 text-center">
          <Link
            href="/forever"
            className="inline-flex items-center gap-2.5 rounded-full bg-cocoa px-7 py-3.5 text-sm font-medium text-paper shadow-editorial hover:bg-dusty-rose transition-colors"
          >
            <span>Final Chapter: Forever &amp; Always</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </div>
    </PageShell>
  );
}

