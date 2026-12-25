"use client";

import { useEffect, useRef, useState } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { HStack, VStack } from "@astryxdesign/core/Stack";
import data, { gallery } from "../../../data/lavassaa";
import { Photo } from "./photo";
import { SiteLink } from "./shell";
import { HOME, column, quiet } from "./styles";
import { Words } from "./words";

const SHOTS = gallery.map((g) => {
  const dish = data.menu!.find((d) => d.id === g.dish);
  return { img: g.img ?? dish!.img!, alt: g.alt ?? dish!.name, name: dish?.name ?? g.alt!, dish: dish?.id, isWide: g.isWide };
});
const arrow = "grid size-12 place-items-center rounded-(--ne-radius) border border-hair transition-colors hover:border-brand disabled:opacity-30";

/* One long row of photographs. Swipe it, drag it with the mouse, or use the arrows. The one in the middle comes forward. */
export function Gallery() {
  const strip = useRef<HTMLUListElement>(null);
  const [at, setAt] = useState(0);
  const drag = useRef<{ x: number; left: number } | null>(null);
  const shot = SHOTS[at];

  useEffect(() => {
    const el = strip.current!;
    const seen = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) if (entry.isIntersecting) setAt(Array.from(el.children).indexOf(entry.target));
      },
      /* a thin line down the middle of the strip */
      { root: el, rootMargin: "0px -49% 0px -49%" },
    );
    for (const item of el.children) seen.observe(item);
    return () => seen.disconnect();
  }, []);

  const show = (i: number) => {
    const el = strip.current!;
    const item = el.children[i] as HTMLElement;
    el.scrollTo({ left: item.offsetLeft + item.offsetWidth / 2 - el.clientWidth / 2, behavior: "smooth" });
  };
  const nearest = () => {
    const el = strip.current!;
    const middle = el.scrollLeft + el.clientWidth / 2;
    const gaps = Array.from(el.children, (c) => Math.abs((c as HTMLElement).offsetLeft + (c as HTMLElement).offsetWidth / 2 - middle));
    return gaps.indexOf(Math.min(...gaps));
  };
  const mouse = {
    onPointerDown: (e: React.PointerEvent<HTMLUListElement>) => {
      if (e.pointerType !== "mouse" || e.button !== 0) return;
      drag.current = { x: e.clientX, left: e.currentTarget.scrollLeft };
      e.currentTarget.setPointerCapture(e.pointerId);
      e.currentTarget.dataset.dragging = "";
    },
    onPointerMove: (e: React.PointerEvent<HTMLUListElement>) => {
      if (drag.current) e.currentTarget.scrollLeft = drag.current.left - (e.clientX - drag.current.x) * 1.4;
    },
    onPointerUp: () => {
      if (!drag.current) return;
      drag.current = null;
      show(nearest());
      /* snapping returns once the row has come to rest */
      const el = strip.current!;
      setTimeout(() => { if (!drag.current) delete el.dataset.dragging; }, 600);
    },
  };

  return (
    <section aria-labelledby="gallery-title" data-tone="dark" className="flex min-h-svh flex-col justify-between gap-8 pt-28 pb-10 lg:pt-32">
      <VStack align="start" className={`${column} on-load gap-3`}>
        <h1 id="gallery-title" className="display royal type-1"><Words>Look around the table</Words></h1>
        <p className="max-w-[44ch] text-base leading-relaxed text-mute">{data.photoNote}</p>
      </VStack>
      <ul ref={strip} tabIndex={0} aria-label="Photographs" data-cursor="Drag" className="strip" {...mouse} onPointerCancel={mouse.onPointerUp}>
        {SHOTS.map((s, i) => (
          <li key={s.img} className={s.isWide ? "is-wide" : ""}>
            <span className="strip-shot"><Photo img={s.img} alt={s.alt} sizes="(min-width: 1024px) 60vw, 90vw" isFirst={i < 2} /></span>
          </li>
        ))}
      </ul>
      <span className={`${column} flex items-center justify-between gap-6`}>
        <VStack className="min-h-24 min-w-0 justify-center gap-0" aria-live="polite">
          <p key={shot.name} className="appear display type-3">{shot.name}</p>
          {shot.dish && <SiteLink href={`${HOME}/menu/${shot.dish}`} label={shot.name} className={quiet}>See the dish</SiteLink>}
        </VStack>
        <HStack align="center" className="shrink-0 gap-3">
          <span className="hidden text-sm text-mute tabular-nums sm:block">{at + 1} of {SHOTS.length}</span>
          <button type="button" aria-label="Previous photograph" disabled={at === 0} onClick={() => show(at - 1)} className={arrow}><ChevronLeft size={18} strokeWidth={1.5} aria-hidden /></button>
          <button type="button" aria-label="Next photograph" disabled={at === SHOTS.length - 1} onClick={() => show(at + 1)} className={arrow}><ChevronRight size={18} strokeWidth={1.5} aria-hidden /></button>
        </HStack>
      </span>
    </section>
  );
}
