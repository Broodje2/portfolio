import { Variants, Easing } from "framer-motion";

// Predefined easing function (TS-safe)
const easeOut: Easing = [0.33, 1, 0.68, 1];

// Text variant
export const textVariant = (delay = 0): Variants => {
  return {
    hidden: {
      y: -50,
      opacity: 0,
    },
    show: {
      y: 0,
      opacity: 1,
      transition: {
        type: "spring",
        duration: 1.25,
        delay,
        ease: easeOut,
      },
    },
  };
};

// Fade in variant
export const fadeIn = (
  direction: "left" | "right" | "up" | "down",
  type: "spring" | "tween" = "tween",
  delay = 0,
  duration = 0.5
): Variants => {
  let x = 0,
    y = 0;
  if (direction === "left") x = 100;
  if (direction === "right") x = -100;
  if (direction === "up") y = 100;
  if (direction === "down") y = -100;

  return {
    hidden: { opacity: 0, x, y },
    show: {
      opacity: 1,
      x: 0,
      y: 0,
      transition: {
        type,
        delay,
        duration,
        ease: easeOut,
      },
    },
  };
};

// Zoom in variant
export const zoomIn = (delay = 0, duration = 0.5): Variants => {
  return {
    hidden: {
      scale: 0,
      opacity: 0,
    },
    show: {
      scale: 1,
      opacity: 1,
      transition: {
        type: "tween",
        delay,
        duration,
        ease: easeOut,
      },
    },
  };
};

// Slide in variant
export const slideIn = (
  direction: "left" | "right" | "up" | "down",
  type: "spring" | "tween" = "tween",
  delay = 0,
  duration = 0.5
): Variants => {
  let x = 0,
    y = 0;

  if (direction === "left") x = -100;
  if (direction === "right") x = 100;
  if (direction === "up") y = -100;
  if (direction === "down") y = 100;

  return {
    hidden: { x, y },
    show: {
      x: 0,
      y: 0,
      transition: {
        type,
        delay,
        duration,
        ease: easeOut,
      },
    },
  };
};

// Stagger container variant
export const staggerContainer = (
  staggerChildren = 0.1,
  delayChildren = 0
): Variants => {
  return {
    hidden: {},
    show: {
      transition: {
        staggerChildren,
        delayChildren,
      },
    },
  };
};