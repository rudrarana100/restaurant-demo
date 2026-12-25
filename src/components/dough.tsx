"use client";

import { useEffect, useId, useRef, useState } from "react";
import { animate, motion, useInView, useMotionValueEvent, useSpring, type MotionValue } from "motion/react";
import { Grid } from "@astryxdesign/core/Grid";
import { Slider } from "@astryxdesign/core/Slider";
import { VStack } from "@astryxdesign/core/Stack";
import { BAKE_START, DOUGH_END, FLOOR, doughAt } from "@/lib/dough-shape";
import type { Restaurant } from "../../data/types";
import { EASE, reveal } from "@/lib/motion";
import { useReduced } from "@/lib/use-media";
import { MAX_QTY, useStore } from "./providers";

const MotionGrid = motion.create(Grid);
const blend = (color: string, share: number, base: string) => `color-mix(in srgb, var(${color}) ${share.toFixed(1)}%, var(${base}))`;

const START = doughAt(0).outline;
const clock = (value: number) => (value <= BAKE_START ? `Hour ${value}` : `${(value - BAKE_START) * 10} seconds`);
type DoughData = NonNullable<Restaurant["dough"]>;

/* Holds the per-frame state on its own, so the slider and text do not render with it. */
function Drawing({ progress }: { progress: MotionValue<number> }) {
  const [value, setValue] = useState(() => progress.get());
  /* tenths are finer than a pixel here, and equal values skip the render */
  useMotionValueEvent(progress, "change", (v) => setValue(Math.round(v * 10) / 10));
  const heat = Math.max(0, Math.min(1, (value - BAKE_START) / 4));
  const inside = useId();
  const { outline, sauce, bubbles, blisters, cheese, flat, bake } = doughAt(value);
  return (
    <>
      <span aria-hidden className="absolute inset-0 bg-linear-to-t from-brand/45 to-transparent to-70%" style={{ opacity: heat }} />
      <svg viewBox="0 40 800 310" aria-hidden className="relative block w-full">
        <clipPath id={inside}>
          <path d={outline} />
        </clipPath>
        <line x1="0" x2="800" y1={FLOOR} y2={FLOOR} stroke="var(--ne-hair)" />
        <path d={outline} fill={blend("--ne-ink", 80 - bake * 22, "--ne-brand")} stroke={blend("--ne-brand", 100 - bake * 45, "--ne-bg")} strokeWidth={(1 + bake * 3).toFixed(1)} strokeLinejoin="round" />
        <g clipPath={`url(#${inside})`}>
          {bubbles.map((b, i) => (
            <ellipse key={i} {...b} fill={blend("--ne-brand", 62, "--ne-ink")} opacity="0.7" />
          ))}
          {blisters.map((b, i) => (
            <ellipse key={i} {...b} fill={blend("--ne-bg", 78, "--ne-brand")} />
          ))}
        </g>
        <path d={sauce} fill={blend("--ne-brand", 70, "--ne-bg")} opacity={flat.toFixed(2)} />
        {cheese.map((c, i) => (
          <ellipse key={i} {...c} fill="var(--ne-ink)" opacity={flat.toFixed(2)} />
        ))}
        {/* where the dough started, for comparison */}
        <path d={START} fill="none" stroke="var(--ne-bg)" strokeDasharray="4 6" opacity={(Math.min(1, value / 12) * (1 - flat) * 0.45).toFixed(2)} />
      </svg>
    </>
  );
}

export function Dough() {
  const { dough } = useStore().data;
  return dough?.stages.length ? <Scrubber dough={dough} /> : null;
}

function Scrubber({ dough }: { dough: DoughData }) {
  const stageAt = (v: number) => dough.stages.findLast((s) => v >= s.from) ?? dough.stages[0];
  const [value, setValue] = useState(0);
  const reduced = useReduced();
  const soft = useSpring(0, { stiffness: 140, damping: 26 });
  const { data, canOrder, change, quantities } = useStore();
  const item = canOrder ? data.menu?.find((m) => m.id === dough.itemId) : undefined;
  const inOrder = item ? (quantities[item.id] ?? 0) : 0;

  /* the first time it is seen, the dough rises on its own to show what the slider does */
  const panel = useRef<HTMLElement>(null);
  const isSeen = useInView(panel, { once: true, amount: 0.6 });
  const demo = useRef<{ stop: () => void } | null>(null);
  const isTouched = useRef(false);

  const show = (next: number) => {
    setValue(next);
    if (reduced) soft.jump(next);
    else soft.set(next);
  };
  const scrub = (next: number) => {
    isTouched.current = true;
    demo.current?.stop();
    show(Math.max(0, Math.min(DOUGH_END, Math.round(next))));
  };

  useEffect(() => {
    if (!isSeen || isTouched.current) return;
    const run = animate(0, 30, {
      duration: reduced ? 0 : 2.4,
      ease: EASE,
      onUpdate: (v) => {
        setValue(Math.round(v));
        if (reduced) soft.jump(v);
        else soft.set(v);
      },
    });
    demo.current = run;
    return () => run.stop();
  }, [isSeen, reduced, soft]);

  /* dragging across the drawing scrubs too */
  const grab = useRef<{ x: number; value: number } | null>(null);
  const drag = {
    onPointerDown: (e: React.PointerEvent<HTMLElement>) => {
      if (e.button !== 0) return;
      e.currentTarget.setPointerCapture(e.pointerId);
      grab.current = { x: e.clientX, value };
    },
    onPointerMove: (e: React.PointerEvent<HTMLElement>) => {
      if (grab.current) scrub(grab.current.value + ((e.clientX - grab.current.x) / e.currentTarget.offsetWidth) * DOUGH_END);
    },
    onPointerUp: () => {
      grab.current = null;
    },
    onPointerCancel: () => {
      grab.current = null;
    },
  };

  const stage = stageAt(value);

  return (
    <section id="dough" aria-labelledby="dough-title" className="border-b border-hair">
      <MotionGrid className="mx-auto max-w-7xl grid-cols-1 gap-8 px-4 py-16 sm:px-8 lg:grid-cols-12 lg:gap-12 lg:py-28" {...reveal}>
        <VStack justify="between" className="gap-8 lg:col-span-4">
          <h2 id="dough-title" className="display max-w-[12ch] text-4xl text-ink sm:text-5xl">{dough.title}</h2>
          <VStack className="min-h-44 gap-3">
            <span className="price text-4xl text-ink sm:text-5xl">{clock(value)}</span>
            <h3 className="display text-xl text-brand">{stage.title}</h3>
            <p className="max-w-[36ch] text-base leading-relaxed text-mute">{stage.text}</p>
          </VStack>
        </VStack>

        <VStack className="gap-6 lg:col-span-8">
          <figure
            ref={panel}
            aria-label="Cross-section of the dough at the chosen time"
            data-cursor="DRAG"
            className="relative touch-pan-y overflow-hidden rounded-xl border border-hair bg-card pt-4 select-none sm:pt-10"
            {...drag}
          >
            <Drawing progress={soft} />
          </figure>
          <Slider
            label="Time since mixing"
            isLabelHidden
            value={value}
            onChange={scrub}
            min={0}
            max={DOUGH_END}
            valueDisplay="none"
            formatValue={(v) => `${clock(v)}, ${stageAt(v).title}`}
            marks={[
              { value: 0, label: "Mix" },
              { value: 24, label: "24 h" },
              { value: BAKE_START, label: "48 h" },
              { value: DOUGH_END, label: "Bake" },
            ]}
            width="100%"
          />
          <button
            type="button"
            disabled={inOrder >= MAX_QTY}
            onClick={() => (value === DOUGH_END && item ? change(item.id, 1) : scrub(DOUGH_END))}
            className="min-h-12 self-start border border-ink/25 px-6 text-sm font-semibold text-ink transition-colors hover:border-ink/70"
          >
            {value === DOUGH_END && item ? `Add the ${item.name.split(" ").at(-1)} to your order` : "Bake it"}
          </button>
        </VStack>
      </MotionGrid>
    </section>
  );
}
