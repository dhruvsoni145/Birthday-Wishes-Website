export interface PhotoAsset {
  /** Optional path inside public/, e.g. "/images/memories/first-date.jpg". Leave undefined for labelled editable placeholder. */
  src?: string;
  alt: string;
  /** Clearly visible slot label shown on placeholder frames so real photos can be matched easily. */
  slotLabel: string;
  aspectRatio?: "portrait" | "landscape" | "square";
  objectPosition?: string;
}

export interface MemoryItem {
  id: string;
  title: string;
  caption: string;
  dateLabel: string;
  locationLabel?: string;
  category: "Moments" | "Dates" | "Adventures" | "Everyday";
  photo: PhotoAsset;
  tiltDeg: number;
}

export interface JourneyMilestone {
  id: string;
  stepNumber: string;
  title: string;
  dateLabel: string;
  description: string;
  note?: string;
  photo: PhotoAsset;
  highlight?: boolean;
}

export interface LoveReason {
  id: number;
  category: "Little Things" | "Your Heart" | "Us Together" | "Your Smile" | "Future";
  frontTitle: string;
  backMessage: string;
  isFinal?: boolean;
}

export type FutureCategory =
  | "Places We Want to Visit"
  | "Things We Want to Experience"
  | "Little Everyday Dreams"
  | "Promises for the Future";

export interface FutureDream {
  id: string;
  category: FutureCategory;
  title: string;
  description: string;
  tag: string;
  photo: PhotoAsset;
}

export interface OpenWhenLetter {
  id: string;
  title: string;
  subtitle: string;
  sealLabel: string;
  salutation: string;
  paragraphs: string[];
  closing: string;
  accent: "blush" | "sage" | "mauve" | "champagne";
}

export interface MovieScene {
  id: string;
  chapter: string;
  caption: string;
  subcaption: string;
  durationSec: number;
  kenBurns: "zoom-in" | "zoom-out" | "pan-left" | "pan-right";
  photo: PhotoAsset;
}

export interface LetterData {
  dateLabel: string;
  salutation: string;
  paragraphs: string[];
  closingLine: string;
  signature: string;
  postscript: string;
  photo: PhotoAsset;
  photoCaption: string;
}

