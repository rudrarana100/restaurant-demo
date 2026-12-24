"use client";

import { useEffect, useState } from "react";
import { motion, useMotionValue, useSpring } from "motion/react";
import { transition } from "@/lib/motion";
import { useFinePointer, useReduced } from "@/lib/use-media";

type Mode = "hidden" | "idle" | "link" | "label";

const SPRING = { stiffness: 420, damping: 36, mass: 0.5 };
const INTERACTIVE = "[data-cursor], a, button, label, [role=slider]";
/* how far the ring leans from the pointer toward the middle of a link or button */
const PULL = 0.4;
/* wide targets do not pull, the ring would drift too far from the pointer */
const MAX_PULL_WIDTH = 280;

/* Mouse only. Dialogs sit in the browser's top layer, above anything drawn here,
   so inside them the native cursor returns (see globals.css). */
export function CustomCursor() {
  return useFinePointer() ? <Cursor /> : null;
}

function Cursor() {
  const reduced = useReduced();
  const [mode, setMode] = useState<Mode>("hidden");
  const [label, setLabel] = useState("");

  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const targetX = useMotionValue(0);
  const targetY = useMotionValue(0);
  const ringX = useSpring(targetX, SPRING);
  const ringY = useSpring(targetY, SPRING);

  useEffect(() => {
    const root = document.documentElement;
    let isVisible = false;
    let magnet: Element | null = null;

    const hide = () => {
      isVisible = false;
      magnet = null;
      setMode("hidden");
    };

    const read = (target: EventTarget | null) => {
      if (!(target instanceof Element) || target.closest("dialog")) return hide();
      const hit = target.closest<HTMLElement>(INTERACTIVE);
      const text = hit?.dataset.cursor;
      magnet = hit && !text ? hit : null;
      if (text) setLabel(text);
      setMode(text ? "label" : hit ? "link" : "idle");
    };

    const onMove = (e: PointerEvent) => {
      if (e.pointerType !== "mouse") return;
      x.set(e.clientX);
      y.set(e.clientY);
      let nextX = e.clientX;
      let nextY = e.clientY;
      if (magnet?.isConnected) {
        const box = magnet.getBoundingClientRect();
        if (box.width <= MAX_PULL_WIDTH) {
          nextX += (box.left + box.width / 2 - nextX) * PULL;
          nextY += (box.top + box.height / 2 - nextY) * PULL;
        }
      }
      targetX.set(nextX);
      targetY.set(nextY);
      if (!isVisible && e.target instanceof Element && !e.target.closest("dialog")) {
        isVisible = true;
        root.classList.add("custom-cursor");
        ringX.jump(nextX);
        ringY.jump(nextY);
        read(e.target);
      }
    };
    const onOver = (e: PointerEvent) => {
      if (e.pointerType === "mouse" && isVisible) read(e.target);
    };

    window.addEventListener("pointermove", onMove, { passive: true });
    window.addEventListener("pointerover", onOver, { passive: true });
    root.addEventListener("pointerleave", hide);
    return () => {
      window.removeEventListener("pointermove", onMove);
      window.removeEventListener("pointerover", onOver);
      root.removeEventListener("pointerleave", hide);
      root.classList.remove("custom-cursor");
    };
  }, [x, y, targetX, targetY, ringX, ringY]);

  const isRing = mode === "idle" || mode === "link";
  const layer = "pointer-events-none fixed top-0 left-0 z-50 block size-0 will-change-transform";

  return (
    <>
      <motion.span aria-hidden className={layer} style={{ x: reduced ? targetX : ringX, y: reduced ? targetY : ringY }}>
        <motion.span
          className="absolute -top-4 -left-4 block size-8 rounded-full border border-brand"
          initial={false}
          animate={{ opacity: isRing ? 1 : 0, scale: mode === "link" ? 1.5 : mode === "label" ? 2 : 1 }}
          transition={transition.fast}
        />
        <motion.span
          className="glass price absolute -top-5 -left-10 flex h-10 w-20 items-center justify-center rounded-full border border-ink/20 text-xs font-medium text-ink"
          initial={false}
          animate={{ opacity: mode === "label" ? 1 : 0, scale: mode === "label" ? 1 : 0.4 }}
          transition={transition.fast}
        >
          {label}
        </motion.span>
      </motion.span>
      <motion.span aria-hidden className={layer} style={{ x, y }}>
        <motion.span
          className="absolute -top-0.75 -left-0.75 block size-1.5 rounded-full bg-brand"
          initial={false}
          animate={{ opacity: isRing ? 1 : 0, scale: mode === "link" ? 0.6 : 1 }}
          transition={transition.fast}
        />
      </motion.span>
    </>
  );
}
