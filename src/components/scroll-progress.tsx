"use client";

import { motion, useScroll } from "motion/react";

export function ScrollProgress() {
  const { scrollYProgress } = useScroll();
  return (
    <motion.span
      aria-hidden
      className="pointer-events-none fixed inset-x-0 top-0 z-40 block h-0.5 origin-left bg-brand"
      style={{ scaleX: scrollYProgress }}
    />
  );
}
