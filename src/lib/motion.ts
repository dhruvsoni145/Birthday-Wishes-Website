import type { Transition, Variants } from "motion/react";

export const EDITORIAL_EASE: [number, number, number, number] = [0.22, 1, 0.36, 1];

export const SPRING_SMOOTH: Transition = {
  type: "spring",
  stiffness: 260,
  damping: 26,
  mass: 0.85,
};

export const SPRING_SNAPPY: Transition = {
  type: "spring",
  stiffness: 380,
  damping: 28,
};

export const TIMING = {
  micro: 0.25,
  card: 0.4,
  section: 0.6,
  cinematic: 0.9,
} as const;

export const editorialTransition: Transition = {
  duration: TIMING.section,
  ease: EDITORIAL_EASE,
};

export const fadeUpVariant: Variants = {
  hidden: { opacity: 0, y: 18 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: TIMING.section, ease: EDITORIAL_EASE },
  },
};

export const staggerContainerVariant: Variants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.075,
      delayChildren: 0.05,
    },
  },
};

export const cardRevealVariant: Variants = {
  hidden: { opacity: 0, y: 16, scale: 0.97 },
  visible: {
    opacity: 1,
    y: 0,
    scale: 1,
    transition: { duration: TIMING.card, ease: EDITORIAL_EASE },
  },
};
