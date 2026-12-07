"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { AnimatePresence, motion } from "motion/react";
import { ChevronDown, Menu, Music, Pause, Play, Volume2, X } from "lucide-react";
import { CHAPTER_LINKS, SITE_CONFIG } from "@/data/site";
import { useMusic } from "@/components/providers/MusicProvider";
import { EDITORIAL_EASE } from "@/lib/motion";

const PRIMARY_NAV = [
  { href: "/", label: "Home" },
  { href: "/journey", label: "Our Story" },
  { href: "/memories", label: "Memories" },
  { href: "/letter", label: "Letters" },
  { href: "/surprises", label: "Surprises" },
  { href: "/movie", label: "Our Movie" },
];

const EXTRA_CHAPTERS = [
  { href: "/reasons", label: "100 Reasons" },
  { href: "/future", label: "Our Future" },
  { href: "/forever", label: "Forever & Always" },
];

export function Navbar() {
  const pathname = usePathname();
  const router = useRouter();
  const { isPlaying, togglePlay, volume, setVolume, trackTitle } = useMusic();

  const [menuOpen, setMenuOpen] = useState(false);
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const [musicPopoverOpen, setMusicPopoverOpen] = useState(false);
  const [pendingPath, setPendingPath] = useState<string | null>(null);

  const effectivePath = pendingPath ?? pathname;

  useEffect(() => {
    setMenuOpen(false);
    setDropdownOpen(false);
    setPendingPath(null);
  }, [pathname]);

  useEffect(() => {
    if (!menuOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setMenuOpen(false);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [menuOpen]);

  return (
    <>
      <header className="sticky top-0 z-40 w-full backdrop-blur-md bg-cream/85 border-b border-champagne/40 shadow-[0_6px_24px_-12px_rgba(89,67,63,0.12)]">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 h-16 sm:h-[72px] flex items-center justify-between gap-3">
          {/* Brand */}
          <Link
            href="/"
            className="font-cormorant text-xl sm:text-2xl font-semibold tracking-tight text-cocoa hover:text-dusty-rose transition-colors whitespace-nowrap"
          >
            {SITE_CONFIG.projectName}
          </Link>

          {/* Desktop navigation */}
          <nav aria-label="Primary navigation" className="hidden lg:flex items-center gap-6">
            {PRIMARY_NAV.map((item) => {
              const active = effectivePath === item.href;
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  prefetch
                  onMouseEnter={() => router.prefetch(item.href)}
                  onClick={() => setPendingPath(item.href)}
                  className={`relative text-sm tracking-wide transition-colors py-1 ${active
                      ? "text-cocoa font-medium"
                      : "text-cocoa-soft hover:text-cocoa"
                    }`}
                >
                  {item.label}
                  {active && (
                    <motion.span
                      layoutId="nav-active-underline"
                      className="absolute left-0 right-0 -bottom-0.5 h-[1.5px] bg-dusty-rose rounded-full"
                    />
                  )}
                </Link>
              );
            })}

            {/* More Chapters dropdown */}
            <div
              className="relative"
              onMouseEnter={() => setDropdownOpen(true)}
              onMouseLeave={() => setDropdownOpen(false)}
            >
              <button
                type="button"
                onClick={() => setDropdownOpen((v) => !v)}
                aria-expanded={dropdownOpen}
                className={`inline-flex items-center gap-1 text-sm tracking-wide py-1 transition-colors ${EXTRA_CHAPTERS.some((c) => c.href === pathname)
                    ? "text-cocoa font-medium"
                    : "text-cocoa-soft hover:text-cocoa"
                  }`}
              >
                Chapters
                <ChevronDown className={`w-3.5 h-3.5 transition-transform ${dropdownOpen ? "rotate-180" : ""}`} />
              </button>

              <AnimatePresence>
                {dropdownOpen && (
                  <motion.div
                    initial={{ opacity: 0, y: 6 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: 4 }}
                    transition={{ duration: 0.2, ease: EDITORIAL_EASE }}
                    className="absolute right-0 top-full pt-2 w-52"
                  >
                    <div className="rounded-xl glass-editorial p-1.5">
                      {EXTRA_CHAPTERS.map((chap) => {
                        const active = effectivePath === chap.href;
                        return (
                          <Link
                            key={chap.href}
                            href={chap.href}
                            prefetch
                            onMouseEnter={() => router.prefetch(chap.href)}
                            onClick={() => {
                              setPendingPath(chap.href);
                              setDropdownOpen(false);
                            }}
                            className={`block rounded-lg px-3 py-2 text-sm transition-colors ${active
                                ? "bg-blush/40 text-cocoa font-medium"
                                : "text-cocoa-soft hover:bg-cream-soft hover:text-cocoa"
                              }`}
                          >
                            {chap.label}
                          </Link>
                        );
                      })}
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </nav>

          {/* Right side: Music Player + Hamburger menu */}
          <div className="flex items-center gap-2 sm:gap-3">
            {/* Compact Music Player */}
            <div className="relative">
              <div className="flex items-center rounded-full bg-paper border border-champagne/60 shadow-xs pl-2.5 pr-1.5 py-1 gap-1.5">
                <button
                  type="button"
                  onClick={togglePlay}
                  aria-label={isPlaying ? "Pause background music" : "Play background music"}
                  className="inline-flex items-center justify-center w-7 h-7 rounded-full bg-blush/55 hover:bg-blush text-cocoa transition-colors"
                >
                  {isPlaying ? <Pause className="w-3.5 h-3.5" /> : <Play className="w-3.5 h-3.5 ml-0.5" />}
                </button>
                <button
                  type="button"
                  onClick={() => setMusicPopoverOpen((v) => !v)}
                  aria-label="Music player controls"
                  aria-expanded={musicPopoverOpen}
                  className="hidden sm:inline-flex items-center gap-1.5 pr-1.5 text-xs text-cocoa-soft hover:text-cocoa transition-colors"
                >
                  <Music className={`w-3.5 h-3.5 text-dusty-rose ${isPlaying ? "animate-pulse" : ""}`} />
                  <span className="max-w-[104px] truncate font-medium">
                    {isPlaying ? "Playing" : "Music"}
                  </span>
                </button>
              </div>

              <AnimatePresence>
                {musicPopoverOpen && (
                  <motion.div
                    initial={{ opacity: 0, y: 8, scale: 0.97 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    exit={{ opacity: 0, y: 6, scale: 0.97 }}
                    transition={{ duration: 0.2, ease: EDITORIAL_EASE }}
                    className="absolute right-0 mt-2 w-64 rounded-2xl glass-editorial p-4 z-50"
                  >
                    <div className="flex items-start justify-between gap-2">
                      <div>
                        <p className="text-[11px] uppercase tracking-[0.14em] text-cocoa-soft">
                          Background Music
                        </p>
                        <p className="font-cormorant text-lg font-semibold text-cocoa leading-tight mt-0.5">
                          {trackTitle}
                        </p>
                      </div>
                      <button
                        type="button"
                        onClick={() => setMusicPopoverOpen(false)}
                        aria-label="Close music controls"
                        className="p-1 text-cocoa-soft hover:text-cocoa"
                      >
                        <X className="w-4 h-4" />
                      </button>
                    </div>

                    <div className="mt-3 flex items-center gap-3">
                      <Volume2 className="w-4 h-4 text-dusty-rose shrink-0" />
                      <input
                        type="range"
                        min={0}
                        max={1}
                        step={0.05}
                        value={volume}
                        onChange={(e) => setVolume(Number(e.target.value))}
                        aria-label="Music volume"
                        className="w-full accent-[#C58D91] cursor-pointer"
                      />
                    </div>
                    <p className="mt-2.5 text-[11px] text-cocoa-soft leading-relaxed">
                      Gentle music-box melody built in. You can also connect a personal MP3 in{" "}
                      <code className="text-cocoa">src/data/site.ts</code>.
                    </p>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            {/* Hamburger menu button (visible on all sizes as quick chapter drawer, primary nav on mobile/tablet) */}
            <button
              type="button"
              onClick={() => setMenuOpen(true)}
              aria-label="Open chapter navigation menu"
              aria-expanded={menuOpen}
              className="inline-flex items-center justify-center w-10 h-10 rounded-full bg-paper border border-champagne/55 text-cocoa hover:border-dusty-rose hover:text-dusty-rose transition-colors"
            >
              <Menu className="w-5 h-5" />
            </button>
          </div>
        </div>
      </header>

      {/* Slide-over Editorial Chapter Drawer */}
      <AnimatePresence>
        {menuOpen && (
          <div className="fixed inset-0 z-50 flex justify-end">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.25 }}
              onClick={() => setMenuOpen(false)}
              className="fixed inset-0 bg-cocoa/25 backdrop-blur-xs"
            />
            <motion.aside
              initial={{ x: "100%" }}
              animate={{ x: 0 }}
              exit={{ x: "100%" }}
              transition={{ duration: 0.26, ease: EDITORIAL_EASE }}
              aria-label="All website chapters"
              className="relative z-10 w-full max-w-sm bg-cream/95 backdrop-blur-md border-l border-champagne/50 shadow-2xl h-full overflow-y-auto p-6 sm:p-8 flex flex-col justify-between"
            >
              <div>
                <div className="flex items-center justify-between border-b border-champagne/40 pb-4">
                  <div>
                    <p className="text-[11px] uppercase tracking-[0.2em] text-cocoa-soft">
                      09 December · Chapters
                    </p>
                    <p className="font-cormorant text-2xl font-semibold text-cocoa">
                      {SITE_CONFIG.projectName}
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={() => setMenuOpen(false)}
                    aria-label="Close navigation menu"
                    className="p-2 rounded-full bg-paper border border-champagne/50 text-cocoa hover:text-dusty-rose"
                  >
                    <X className="w-5 h-5" />
                  </button>
                </div>

                <nav className="mt-6 space-y-1.5">
                  {CHAPTER_LINKS.map((chap) => {
                    const active = effectivePath === chap.href;
                    return (
                      <Link
                        key={chap.href}
                        href={chap.href}
                        prefetch
                        onMouseEnter={() => router.prefetch(chap.href)}
                        onClick={() => {
                          setPendingPath(chap.href);
                          setMenuOpen(false);
                        }}
                        className={`flex items-center justify-between rounded-xl px-3.5 py-3 transition-all ${active
                            ? "bg-paper border border-dusty-rose/45 shadow-xs"
                            : "hover:bg-paper/75 border border-transparent"
                          }`}
                      >
                        <div className="flex items-center gap-3.5">
                          <span className="font-cormorant text-sm font-semibold text-dusty-rose">
                            {chap.number}
                          </span>
                          <div>
                            <p className="text-sm font-medium text-cocoa">{chap.label}</p>
                            <p className="text-xs text-cocoa-soft">{chap.subtitle}</p>
                          </div>
                        </div>
                        {active && <span className="text-dusty-rose text-xs">♡</span>}
                      </Link>
                    );
                  })}
                </nav>
              </div>

              <div className="mt-8 pt-5 border-t border-champagne/40 flex items-center justify-between">
                <div>
                  <p className="font-script text-xl text-cocoa">For Kashish Shah ♡</p>
                  <p className="text-xs text-cocoa-soft">From: {SITE_CONFIG.senderName}</p>
                </div>
                <button
                  type="button"
                  onClick={togglePlay}
                  className="inline-flex items-center gap-2 rounded-full bg-paper border border-champagne/60 px-3.5 py-2 text-xs font-medium text-cocoa hover:border-dusty-rose"
                >
                  {isPlaying ? <Pause className="w-3.5 h-3.5" /> : <Play className="w-3.5 h-3.5" />}
                  {isPlaying ? "Pause Music" : "Play Music"}
                </button>
              </div>
            </motion.aside>
          </div>
        )}
      </AnimatePresence>
    </>
  );
}

