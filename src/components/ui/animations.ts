"use client";

import { Variants } from "framer-motion";

export const fadeIn: Variants = {
  hidden: { opacity: 0 },
  visible: { opacity: 1, transition: { duration: 0.5, ease: "easeOut" } },
};

export const fadeUp: Variants = {
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: [0.25, 0.46, 0.45, 0.94] } },
};

export const fadeDown: Variants = {
  hidden: { opacity: 0, y: -30 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: [0.25, 0.46, 0.45, 0.94] } },
};

export const fadeLeft: Variants = {
  hidden: { opacity: 0, x: -30 },
  visible: { opacity: 1, x: 0, transition: { duration: 0.6, ease: [0.25, 0.46, 0.45, 0.94] } },
};

export const fadeRight: Variants = {
  hidden: { opacity: 0, x: 30 },
  visible: { opacity: 1, x: 0, transition: { duration: 0.6, ease: [0.25, 0.46, 0.45, 0.94] } },
};

export const scaleIn: Variants = {
  hidden: { opacity: 0, scale: 0.95 },
  visible: { opacity: 1, scale: 1, transition: { duration: 0.4, ease: "easeOut" } },
};

export const staggerContainer: Variants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.1, delayChildren: 0.1 },
  },
};

export const staggerItem: Variants = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.5, ease: "easeOut" } },
};

export const floatAnimation: Variants = {
  hidden: { y: 0 },
  visible: {
    y: [-10, 10, -10],
    transition: { duration: 6, repeat: Infinity, ease: "easeInOut" },
  },
};

export const pulseGlow: Variants = {
  hidden: { opacity: 0.5 },
  visible: {
    opacity: [0.5, 1, 0.5],
    transition: { duration: 3, repeat: Infinity, ease: "easeInOut" },
  },
};

export const slideInFromBottom: Variants = {
  hidden: { opacity: 0, y: 100 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.7, ease: [0.25, 0.46, 0.45, 0.94] } },
};

export const pageTransition: Variants = {
  initial: { opacity: 0, y: 20 },
  animate: { opacity: 1, y: 0, transition: { duration: 0.5, ease: "easeOut" } },
  exit: { opacity: 0, y: -20, transition: { duration: 0.3, ease: "easeIn" } },
};

export const reducedMotionVariants: Variants = {
  hidden: { opacity: 0 },
  visible: { opacity: 1, transition: { duration: 0.01 } },
};

export function getAnimationVariants(
  prefersReducedMotion: boolean
): {
  fadeIn: Variants;
  fadeUp: Variants;
  fadeDown: Variants;
  fadeLeft: Variants;
  fadeRight: Variants;
  scaleIn: Variants;
  staggerContainer: Variants;
  staggerItem: Variants;
  floatAnimation: Variants;
  pulseGlow: Variants;
  slideInFromBottom: Variants;
  pageTransition: Variants;
} {
  if (prefersReducedMotion) {
    return {
      fadeIn: reducedMotionVariants,
      fadeUp: reducedMotionVariants,
      fadeDown: reducedMotionVariants,
      fadeLeft: reducedMotionVariants,
      fadeRight: reducedMotionVariants,
      scaleIn: reducedMotionVariants,
      staggerContainer: { hidden: { opacity: 0 }, visible: { opacity: 1 } },
      staggerItem: reducedMotionVariants,
      floatAnimation: { hidden: { y: 0 }, visible: { y: 0 } },
      pulseGlow: { hidden: { opacity: 0.5 }, visible: { opacity: 0.5 } },
      slideInFromBottom: reducedMotionVariants,
      pageTransition: reducedMotionVariants,
    };
  }

  return {
    fadeIn,
    fadeUp,
    fadeDown,
    fadeLeft,
    fadeRight,
    scaleIn,
    staggerContainer,
    staggerItem,
    floatAnimation,
    pulseGlow,
    slideInFromBottom,
    pageTransition,
  };
}