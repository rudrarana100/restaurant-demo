"use client";

import { motion, useSpring } from "motion/react";
import { useReduced } from "@/lib/use-media";

const SPRING = { stiffness: 260, damping: 22, mass: 0.4 };
const PULL = 0.12;

/* Leans a call to action toward the mouse. The outer box stays put, so the
   measurement never chases the element it moves. */
export function Magnetic({ children, className = "" }: { children: React.ReactNode; className?: string }) {
  const reduced = useReduced();
  const x = useSpring(0, SPRING);
  const y = useSpring(0, SPRING);

  const onPointerMove = (e: React.PointerEvent<HTMLElement>) => {
    if (reduced || e.pointerType !== "mouse") return;
    const box = e.currentTarget.getBoundingClientRect();
    x.set((e.clientX - box.left - box.width / 2) * PULL);
    y.set((e.clientY - box.top - box.height / 2) * PULL);
  };
  const release = () => {
    x.set(0);
    y.set(0);
  };

  return (
    <span className={`flex ${className}`} onPointerMove={onPointerMove} onPointerLeave={release}>
      <motion.span className="flex grow *:grow" style={{ x, y }}>
        {children}
      </motion.span>
    </span>
  );
}
