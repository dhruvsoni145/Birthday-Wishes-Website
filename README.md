# Our Little World ♡ — Birthday Keepsake for Kashish Shah

A luxury editorial, interactive romantic birthday website built with **Next.js (App Router)**, **React**, **TypeScript**, **Tailwind CSS**, **Motion for React**, and **Lucide Icons**.

## Adding Your Real Photographs, Dates & Personal Notes

All personal content is cleanly separated from UI components inside `src/data/`:

- `src/data/site.ts` — Homepage hero copy, `To` / `From`, hero Polaroids, and optional custom background MP3 path (`customAudioSrc`).
- `src/data/letter.ts` — Personal birthday letter paragraphs, salutation, signature, and accompanying photograph.
- `src/data/memories.ts` — Polaroid gallery items (titles, captions, real dates, locations, categories, photo paths).
- `src/data/journey.ts` — Six relationship timeline milestones with real date fields and photographs.
- `src/data/reasons.ts` — 100 unique flip-card reasons (currently filled with editable sample notes).
- `src/data/future.ts` — Bucket list dreams and promises across four categories.
- `src/data/surprises.ts` — Four "Open When..." letters, scratch-card secret wish + photograph, and pocket love notes.
- `src/data/movie.ts` — 10-scene cinematic slideshow (~80s runtime).
- `src/data/forever.ts` — Final sunset chapter.

### How to Attach Real Photographs

1. Place your `.jpg`, `.jpeg`, `.png`, or `.webp` photos inside `public/images/` matching the slot paths shown on the placeholder cards (for example `public/images/hero-1.jpg`).
2. Uncomment the `src: "/images/..."` property on the corresponding entry in `src/data/*.ts`.
3. Optionally place a personal song at `public/audio/our-song.mp3` and set `customAudioSrc: "/audio/our-song.mp3"` in `src/data/site.ts` (otherwise the built-in gentle music-box synthesizer plays).

## Local Development

```bash
npm install
npm run dev
```

