"use client";

import { useEffect, useState } from "react";
import { motion, useMotionValue, useSpring } from "motion/react";
import { transition } from "@/lib/motion";
import { useFinePointer, useReduced } from "@/lib/use-media";

type Look = { mode: "hidden" | "idle" | "link" | "label"; label: string; isOnCream: boolean };
const HIDDEN: Look = { mode: "hidden", label: "", isOnCream: false };
const SPRING = { stiffness: 500, damping: 40, mass: 0.4 };

/* A small gem that follows the mouse, in a frame that turns toward anything that can be pressed.
   Mouse only: touch screens never load it, and dialogs keep the system pointer. */
export function Cursor() {
  return useFinePointer() ? <Gem /> : null;
}

function Gem() {
  const reduced = useReduced();
  const [look, setLook] = useState<Look>(HIDDEN);
  const x = useMotionValue(-100);
  const y = useMotionValue(-100);
  const slowX = useSpring(x, SPRING);
  const slowY = useSpring(y, SPRING);

  useEffect(() => {
    const root = document.documentElement;
    let isVisible = false;
    const show = (next: Look) => setLook((now) => (now.mode === next.mode && now.label === next.label && now.isOnCream === next.isOnCream ? now : next));
    const hide = () => {
      isVisible = false;
      show(HIDDEN);
    };
    const read = (target: EventTarget | null) => {
      if (!(target instanceof Element) || target.closest("dialog")) return show(HIDDEN);
      const hit = target.closest<HTMLElement>("[data-cursor], a, button, label");
      const label = hit?.dataset.cursor ?? "";
      show({ mode: label ? "label" : hit ? "link" : "idle", label, isOnCream: target.closest<HTMLElement>("[data-tone]")?.dataset.tone === "cream" });
    };
    const onMove = (e: PointerEvent) => {
      if (e.pointerType !== "mouse") return;
      x.set(e.clientX);
      y.set(e.clientY);
      if (isVisible) return;
      isVisible = true;
      root.classList.add("custom-cursor");
      slowX.jump(e.clientX);
      slowY.jump(e.clientY);
      read(e.target);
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
  }, [x, y, slowX, slowY]);

  const { mode, label, isOnCream } = look;
  const isGem = mode === "idle" || mode === "link";
  const layer = "pointer-events-none fixed top-0 left-0 z-50 block size-0 will-change-transform";
  return (
    <>
      <motion.span aria-hidden className={layer} style={{ x: reduced ? x : slowX, y: reduced ? y : slowY }}>
        <motion.span
          className={`absolute -top-3.5 -left-3.5 block size-7 border transition-colors ${isOnCream ? "border-(--lv-sand-dark)" : "border-(--lv-sand)"}`}
          initial={false}
          animate={{ opacity: isGem ? 1 : 0, scale: mode === "link" ? 1.45 : 1, rotate: mode === "link" ? 0 : 45 }}
          transition={transition.fast}
        />
        <motion.span
          className="fill absolute -top-10 -left-10 flex size-20 items-center justify-center rounded-full text-sm font-semibold"
          initial={false}
          animate={{ opacity: mode === "label" ? 1 : 0, scale: mode === "label" ? 1 : 0.4 }}
          transition={transition.fast}
        >
          {label}
        </motion.span>
      </motion.span>
      <motion.span aria-hidden className={layer} style={{ x, y }}>
        <motion.span
          className={`absolute -top-1 -left-1 block size-2 rotate-45 transition-colors ${isOnCream ? "bg-(--lv-sand-dark)" : "bg-(--lv-sand)"}`}
          initial={false}
          animate={{ opacity: mode === "idle" ? 1 : 0 }}
          transition={transition.fast}
        />
      </motion.span>
    </>
  );
}
