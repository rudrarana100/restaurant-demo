"use client";

import { useEffect, useRef } from "react";
import { animate, useInView } from "motion/react";
import { EASE } from "@/lib/motion";

/* Counts up once when it comes into view. The markup already holds the final number. */
export function Score({ value, digits = 0, className = "" }: { value: number; digits?: number; className?: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  const isSeen = useInView(ref, { once: true, amount: 0.6 });
  useEffect(() => {
    const el = ref.current;
    if (!el || !isSeen || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const print = (n: number) => { el.textContent = n.toLocaleString("en-IN", { minimumFractionDigits: digits, maximumFractionDigits: digits }); };
    const run = animate(0, value, { duration: 1.6, ease: EASE, onUpdate: print });
    return () => { run.stop(); print(value); };
  }, [isSeen, value, digits]);
  return <span ref={ref} className={`tabular-nums ${className}`}>{value.toLocaleString("en-IN", { minimumFractionDigits: digits, maximumFractionDigits: digits })}</span>;
}
