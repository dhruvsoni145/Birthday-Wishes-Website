export const SITE_CONFIG = {
  projectName: "Our Little World ♡",
  recipientName: "Kashish Shah",
  occasionLabel: "A SPECIAL DAY · 09 DECEMBER",
  senderName: "Jay Soni ♡",
  heroHeadingLine1: "Happy Birthday,",
  heroHeadingLine2: "Kashish Shah ♡",
  heroSubtitle: "A thousand little moments. One beautiful story.",
  heroGreeting: "To the one who makes life so much more beautiful. ♡",
  heroCtaLabel: "Open Your Surprise ♡",
  envelopePreviewNote:
    "Today is all about celebrating the warmth, laughter, and quiet magic you bring into every single day. Open the chapters crafted just for you.",
  audioTrackTitle: "Our Little Waltz (Music Box)",
  /** To use your own song, place an MP3 in public/audio/our-song.mp3 and set customAudioSrc: "/audio/our-song.mp3" */
  customAudioSrc: undefined as string | undefined,
  heroPhotos: [
    {
      id: "hero-photo-1",
      caption: "Dancing through life with you",
      dateLabel: "Our Favourite Moment ♡",
      tiltDeg: -3,
      photo: {
        src: "/images/hero-1.jpg",
        alt: "Kashish and her partner dancing together",
        slotLabel: "Photo Slot 01 · public/images/hero-1.jpg",
        aspectRatio: "portrait" as const,
        objectPosition: "50% 22%",
      },
    },
    {
      id: "hero-photo-2",
      caption: "Always smiling with you ♡",
      dateLabel: "09 December · Kashish",
      tiltDeg: 3.5,
      photo: {
        src: "/images/hero-2.jpg",
        alt: "Kashish smiling in front of a lush green wall",
        slotLabel: "Photo Slot 02 · public/images/hero-2.jpg",
        aspectRatio: "portrait" as const,
        objectPosition: "50% 65%",
      },
    },
  ],
};

export const CHAPTER_LINKS = [
  { href: "/", label: "Home", subtitle: "09 December Welcome", number: "01" },
  { href: "/letter", label: "Letters", subtitle: "A Letter For You", number: "02" },
  { href: "/memories", label: "Memories", subtitle: "Our Polaroid Gallery", number: "03" },
  { href: "/journey", label: "Our Story", subtitle: "Our Relationship Timeline", number: "04" },
  { href: "/reasons", label: "100 Reasons", subtitle: "Why I Love You", number: "05" },
  { href: "/future", label: "Our Future", subtitle: "Dreams & Promises", number: "06" },
  { href: "/surprises", label: "Surprises", subtitle: "Open When & Secret Notes", number: "07" },
  { href: "/movie", label: "Our Movie", subtitle: "Cinematic Slideshow", number: "08" },
  { href: "/forever", label: "Forever & Always", subtitle: "The Final Chapter", number: "09" },
];

