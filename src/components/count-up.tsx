"use client";

import { useEffect, useRef } from "react";
import { animate, useInView } from "motion/react";
import { EASE } from "@/lib/motion";
import { useReduced } from "@/lib/use-media";

/* The server renders the final figure, so it is right without JavaScript.
   Frames write to the text node directly and never re-render React. */
export function CountUp({ value }: { value: number }) {
  const ref = useRef<HTMLSpanElement>(null);
  const isSeen = useInView(ref, { once: true, amount: 0.6 });
  const reduced = useReduced();

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const show = (n: number) => {
      el.textContent = String(Math.round(n));
    };
    if (reduced) return show(value);
    if (!isSeen) return show(0);
    const run = animate(0, value, { duration: 1.8, ease: EASE, onUpdate: show });
    return () => run.stop();
  }, [isSeen, reduced, value]);

  return (
    <>
      <span className="sr-only">{value}</span>
      <span ref={ref} aria-hidden>
        {value}
      </span>
    </>
  );
}
