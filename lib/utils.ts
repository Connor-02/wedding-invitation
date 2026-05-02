import type { Variants } from "framer-motion";

export function cn(...classes: Array<string | false | null | undefined>) {
  return classes.filter(Boolean).join(" ");
}

export const motionVariants = {
  fadeUp: {
    hidden: { opacity: 0, y: 26 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.8, ease: [0.22, 1, 0.36, 1] },
    },
  } satisfies Variants,
  softReveal: {
    hidden: { opacity: 0, scale: 1.018 },
    visible: {
      opacity: 1,
      scale: 1,
      transition: { duration: 1.5, ease: [0.16, 1, 0.3, 1], delay: 0.15 },
    },
  } satisfies Variants,
  staggerChildren: {
    hidden: {},
    visible: {
      transition: {
        staggerChildren: 0.15,
        delayChildren: 0.12,
      },
    },
  } satisfies Variants,
  paperLift: {
    closed: {
      y: 36,
      rotate: -1.4,
      scale: 0.96,
      boxShadow: "0 14px 22px rgba(91, 66, 58, 0.12)",
    },
    open: {
      y: -118,
      rotate: -0.2,
      scale: 1,
      boxShadow: "0 32px 48px rgba(91, 66, 58, 0.2)",
      transition: { duration: 1.2, ease: [0.2, 0.85, 0.2, 1] },
    },
  } satisfies Variants,
  flapOpen: {
    closed: { rotateX: 0 },
    open: {
      rotateX: -172,
      transition: { duration: 1.05, ease: [0.25, 0.8, 0.22, 1], delay: 0.26 },
    },
  } satisfies Variants,
  sealRelease: {
    closed: { opacity: 1, y: 0, scale: 1, rotate: 0 },
    open: {
      opacity: 0,
      y: -30,
      scale: 0.7,
      rotate: 12,
      transition: { duration: 0.5, ease: [0.32, 0.72, 0, 1] },
    },
  } satisfies Variants,
};
