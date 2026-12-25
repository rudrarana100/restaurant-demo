"use client";

import { useId, useRef } from "react";
import { AnimatePresence, motion } from "motion/react";
import { Minus, Plus } from "lucide-react";
import { HStack } from "@astryxdesign/core/Stack";
import { transition } from "@/lib/motion";
import { MAX_QTY, useStore } from "./providers";

const MotionHStack = motion.create(HStack);
const step = "relative grid size-11 place-items-center text-ink transition-opacity active:opacity-60 disabled:opacity-30";
const fade = { initial: { opacity: 0 }, animate: { opacity: 1 }, exit: { opacity: 0 }, transition: transition.fast };

/* "+ Add" morphing into a - 1 + stepper: the shared frame (layoutId) stretches between them. */
export function Quantity({ id, name }: { id: string; name: string }) {
  const { quantities, change } = useStore();
  const qty = quantities[id] ?? 0;
  const frame = useId();
  /* the pressed button unmounts on a swap, so hand focus to its replacement */
  const refocus = useRef(false);
  const takeFocus = (el: HTMLButtonElement | null) => {
    if (el && refocus.current) {
      refocus.current = false;
      el.focus({ preventScroll: true });
    }
  };
  const press = (delta: number) => {
    if (qty === 0 || qty + delta === 0) refocus.current = true;
    change(id, delta);
  };

  return (
    <HStack justify="end" className="relative h-11 w-32 shrink-0">
      <AnimatePresence initial={false} mode="popLayout">
        {qty === 0 ? (
          <motion.button
            key="add"
            ref={takeFocus}
            type="button"
            onClick={() => press(1)}
            aria-label={`Add ${name} to order`}
            className="relative flex h-11 w-24 rounded-(--ne-radius) items-center justify-center gap-2 text-sm font-semibold text-ink"
            {...fade}
          >
            <motion.span layoutId={frame} layoutDependency={qty} aria-hidden className="absolute inset-0 rounded-(--ne-radius) border border-ink/25 transition-colors hover:border-ink/70" />
            <Plus size={16} strokeWidth={1.5} aria-hidden />
            Add
          </motion.button>
        ) : (
          <MotionHStack key="step" role="group" aria-label={`${name} quantity`} align="center" justify="between" className="relative h-11 w-32" {...fade}>
            <motion.span layoutId={frame} layoutDependency={qty} aria-hidden className="pointer-events-none absolute inset-0 rounded-(--ne-radius) border border-brand" />
            <button type="button" className={step} onClick={() => press(-1)} aria-label={`Remove one ${name}`}>
              <Minus size={16} strokeWidth={1.5} aria-hidden />
            </button>
            <output className="price relative text-sm font-medium">{qty}</output>
            <button type="button" ref={takeFocus} className={step} onClick={() => press(1)} disabled={qty >= MAX_QTY} aria-label={`Add one more ${name}`}>
              <Plus size={16} strokeWidth={1.5} aria-hidden />
            </button>
          </MotionHStack>
        )}
      </AnimatePresence>
    </HStack>
  );
}
