"use client";

import React, { createContext, useCallback, useContext, useEffect, useRef, useState } from "react";
import { SITE_CONFIG } from "@/data/site";

interface MusicContextValue {
  isPlaying: boolean;
  volume: number;
  trackTitle: string;
  togglePlay: () => void;
  startMusic: () => void;
  pauseMusic: () => void;
  setVolume: (v: number) => void;
}

const MusicContext = createContext<MusicContextValue | null>(null);

// Gentle romantic music-box / felt-piano waltz notes (Hz) in F Major
const WALTZ_SEQUENCE = [
  349.23, 440.0, 523.25, 698.46, 523.25, 440.0, // Fmaj7
  293.66, 440.0, 523.25, 659.25, 523.25, 440.0, // Dm9
  233.08, 349.23, 440.0, 587.33, 440.0, 349.23, // Bbmaj7
  261.63, 392.0, 493.88, 523.25, 440.0, 392.0,  // C6/9
];

export function MusicProvider({ children }: { children: React.ReactNode }) {
  const [isPlaying, setIsPlaying] = useState(false);
  const [volume, setVolumeState] = useState(0.45);

  const audioElRef = useRef<HTMLAudioElement | null>(null);
  const audioCtxRef = useRef<AudioContext | null>(null);
  const masterGainRef = useRef<GainNode | null>(null);
  const intervalRef = useRef<number | null>(null);
  const stepRef = useRef(0);

  const stopSynth = useCallback(() => {
    if (intervalRef.current !== null) {
      window.clearInterval(intervalRef.current);
      intervalRef.current = null;
    }
  }, []);

  const playNote = useCallback((freq: number, ctx: AudioContext, gainDest: GainNode) => {
    const now = ctx.currentTime;
    const osc = ctx.createOscillator();
    const overtone = ctx.createOscillator();
    const env = ctx.createGain();

    osc.type = "sine";
    osc.frequency.setValueAtTime(freq, now);

    overtone.type = "triangle";
    overtone.frequency.setValueAtTime(freq * 2, now);

    const overtoneGain = ctx.createGain();
    overtoneGain.gain.setValueAtTime(0.08, now);

    env.gain.setValueAtTime(0.0001, now);
    env.gain.exponentialRampToValueAtTime(0.16, now + 0.04);
    env.gain.exponentialRampToValueAtTime(0.0008, now + 1.45);

    osc.connect(env);
    overtone.connect(overtoneGain);
    overtoneGain.connect(env);
    env.connect(gainDest);

    osc.start(now);
    overtone.start(now);
    osc.stop(now + 1.5);
    overtone.stop(now + 1.5);
  }, []);

  const startSynth = useCallback(() => {
    const AudioCtx = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
    if (!AudioCtx) return;

    if (!audioCtxRef.current) {
      const ctx = new AudioCtx();
      const master = ctx.createGain();
      master.gain.setValueAtTime(volume * 0.65, ctx.currentTime);
      master.connect(ctx.destination);
      audioCtxRef.current = ctx;
      masterGainRef.current = master;
    }

    const ctx = audioCtxRef.current;
    const master = masterGainRef.current;
    if (!ctx || !master) return;

    if (ctx.state === "suspended") {
      void ctx.resume();
    }

    stopSynth();
    const triggerStep = () => {
      const note = WALTZ_SEQUENCE[stepRef.current % WALTZ_SEQUENCE.length];
      playNote(note, ctx, master);
      stepRef.current += 1;
    };
    triggerStep();
    intervalRef.current = window.setInterval(triggerStep, 680);
  }, [playNote, stopSynth, volume]);

  const startMusic = useCallback(() => {
    if (SITE_CONFIG.customAudioSrc) {
      if (!audioElRef.current) {
        const el = new Audio(SITE_CONFIG.customAudioSrc);
        el.loop = true;
        el.volume = volume;
        audioElRef.current = el;
      }
      void audioElRef.current.play();
    } else {
      startSynth();
    }
    setIsPlaying(true);
  }, [startSynth, volume]);

  const pauseMusic = useCallback(() => {
    if (audioElRef.current) {
      audioElRef.current.pause();
    }
    stopSynth();
    setIsPlaying(false);
  }, [stopSynth]);

  const togglePlay = useCallback(() => {
    if (isPlaying) {
      pauseMusic();
    } else {
      startMusic();
    }
  }, [isPlaying, pauseMusic, startMusic]);

  const setVolume = useCallback((v: number) => {
    const clamped = Math.max(0, Math.min(1, v));
    setVolumeState(clamped);
    if (audioElRef.current) {
      audioElRef.current.volume = clamped;
    }
    if (masterGainRef.current && audioCtxRef.current) {
      masterGainRef.current.gain.setTargetAtTime(
        clamped * 0.65,
        audioCtxRef.current.currentTime,
        0.05
      );
    }
  }, []);

  useEffect(() => {
    return () => {
      stopSynth();
      if (audioElRef.current) {
        audioElRef.current.pause();
      }
      if (audioCtxRef.current) {
        void audioCtxRef.current.close();
      }
    };
  }, [stopSynth]);

  return (
    <MusicContext.Provider
      value={{
        isPlaying,
        volume,
        trackTitle: SITE_CONFIG.audioTrackTitle,
        togglePlay,
        startMusic,
        pauseMusic,
        setVolume,
      }}
    >
      {children}
    </MusicContext.Provider>
  );
}

export function useMusic() {
  const ctx = useContext(MusicContext);
  if (!ctx) {
    throw new Error("useMusic must be used within MusicProvider");
  }
  return ctx;
}

