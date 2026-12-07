import React from "react";
import Link from "next/link";
import { CHAPTER_LINKS, SITE_CONFIG } from "@/data/site";

export function Footer() {
  return (
    <footer className="border-t border-champagne/40 bg-cream-soft/75 mt-20">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 py-12 sm:py-16">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 items-start">
          <div className="md:col-span-5 space-y-3">
            <p className="text-[11px] uppercase tracking-[0.22em] text-cocoa-soft">
              {SITE_CONFIG.occasionLabel}
            </p>
            <h2 className="font-cormorant text-3xl font-semibold text-cocoa">
              {SITE_CONFIG.projectName}
            </h2>
            <p className="text-sm text-cocoa-soft max-w-sm leading-relaxed">
              A quiet digital keepsake made with love for {SITE_CONFIG.recipientName}. Every page
              holds a memory, a note, and a wish for all our tomorrows.
            </p>
            <p className="font-script text-2xl text-dusty-rose pt-1">
              From: {SITE_CONFIG.senderName}
            </p>
          </div>

          <div className="md:col-span-7">
            <p className="text-[11px] uppercase tracking-[0.2em] text-cocoa-soft mb-4">
              All Chapters
            </p>
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-x-6 gap-y-2.5">
              {CHAPTER_LINKS.map((chap) => (
                <Link
                  key={chap.href}
                  href={chap.href}
                  prefetch
                  className="group flex items-baseline gap-2 text-sm text-cocoa-soft hover:text-cocoa transition-colors"
                >
                  <span className="font-cormorant text-xs text-dusty-rose font-semibold">
                    {chap.number}
                  </span>
                  <span className="group-hover:underline decoration-dusty-rose/60 underline-offset-4">
                    {chap.label}
                  </span>
                </Link>
              ))}
            </div>
          </div>
        </div>

        <div className="mt-10 pt-6 border-t border-champagne/35 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-cocoa-soft">
          <span>Crafted for Kashish Shah · 09 December</span>
          <span>Forever &amp; Always ♡</span>
        </div>
      </div>
    </footer>
  );
}

