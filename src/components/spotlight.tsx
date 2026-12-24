"use client";

import { motion, useMotionValue } from "motion/react";

/* Warm light that follows the mouse. The parent spreads `track` and carries
   `group/spot relative overflow-hidden`. Only transform and opacity change. */
export function useSpotlight() {
  const x = useMotionValue(0);
  const y = useMotionValue(0);

  const track = {
    onPointerMove: (e: React.PointerEvent<HTMLElement>) => {
      if (e.pointerType !== "mouse") return;
      const box = e.currentTarget.getBoundingClientRect();
      x.set(e.clientX - box.left);
      y.set(e.clientY - box.top);
    },
  };

  const light = (className: string) => (
    <motion.span aria-hidden className="pointer-events-none absolute top-0 left-0 block size-0" style={{ x, y }}>
      <span className={`absolute -top-56 -left-56 block size-112 bg-radial to-transparent to-70% opacity-0 transition-opacity duration-500 group-hover/spot:opacity-100 ${className}`} />
    </motion.span>
  );

  return { track, light };
}
