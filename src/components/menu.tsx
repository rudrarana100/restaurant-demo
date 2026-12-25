"use client";

import Image from "next/image";
import { useRef, useState } from "react";
import { motion } from "motion/react";
import { HStack, VStack } from "@astryxdesign/core/Stack";
import { inr, photo } from "@/lib/site";
import type { Item } from "../../data/types";
import { reveal } from "@/lib/motion";
import { useStore } from "./providers";
import { Quantity } from "./quantity";
import { useSpotlight } from "./spotlight";

const MotionHStack = motion.create(HStack);
const MotionVStack = motion.create(VStack);

function DishCard({ item }: { item: Item }) {
  const { change, canOrder } = useStore();
  const { track, light } = useSpotlight();

  /* The cursor reads ORDER over the card, so a mouse click adds the dish.
     Touch and keyboard use the Add button, so a stray tap never orders. */
  const order = (e: React.MouseEvent<HTMLElement>) => {
    const isMouse = (e.nativeEvent as PointerEvent).pointerType === "mouse";
    if (canOrder && isMouse && !(e.target as Element).closest("button, [role=group]")) change(item.id, 1);
  };

  return (
    <motion.li className="flex min-w-0" {...reveal}>
      {/* the 1px padding is the border: the light sits behind the card and shows through it */}
      <article data-cursor={canOrder ? "ORDER" : undefined} onClick={order} className="group/spot relative flex w-full overflow-hidden rounded-xl bg-hair p-px" {...track}>
        {light("from-brand")}
        <VStack className="relative w-full overflow-hidden rounded-[calc(var(--radius-xl)-1px)] bg-card/95">
          {item.img && (
            <span className="relative block aspect-4/3 w-full">
              <Image src={photo(item.img, 900)} alt={item.name} fill sizes="(min-width: 640px) 50vw, 100vw" className="object-cover" />
            </span>
          )}
          <VStack className="grow gap-2 p-4 sm:p-6">
            <h3 className="display text-xl text-ink sm:text-2xl">{item.name}</h3>
            {item.note && <p className="text-sm leading-relaxed text-mute">{item.note}</p>}
            {(item.price !== undefined || canOrder) && (
              <HStack align="center" justify="between" className="mt-auto gap-3 pt-3">
                <span className="price text-base text-ink">{item.price !== undefined && inr(item.price)}</span>
                {canOrder && <Quantity id={item.id} name={item.name} />}
              </HStack>
            )}
          </VStack>
        </VStack>
      </article>
    </motion.li>
  );
}

export function Menu() {
  const { menu = [], categories = [], menuIntro, cuisine, photoNote } = useStore().data;
  const intro = menuIntro ?? cuisine;
  const [cat, setCat] = useState(categories[0]?.id);
  const top = useRef<HTMLSpanElement>(null);

  const pick = (next: string) => {
    setCat(next);
    // if the guest is deep in a list, bring the new one back to its start
    if (top.current && top.current.getBoundingClientRect().top < 64) top.current.scrollIntoView();
  };

  /* arrow keys move between tabs */
  const onKeyDown = (e: React.KeyboardEvent<HTMLElement>) => {
    const move = e.key === "ArrowRight" ? 1 : e.key === "ArrowLeft" ? -1 : 0;
    if (!move) return;
    e.preventDefault();
    const i = categories.findIndex((c) => c.id === cat);
    const next = categories[(i + move + categories.length) % categories.length].id;
    pick(next);
    document.getElementById(`tab-${next}`)?.focus({ preventScroll: true });
  };

  if (!menu.length) return null;
  const shown = categories.length ? menu.filter((m) => m.cat === cat) : menu;

  return (
    <section id="menu" aria-labelledby="menu-title" className="scroll-mt-16 pb-20 lg:pb-28">
      <MotionVStack className="mx-auto max-w-5xl gap-3 px-4 pt-16 pb-8 sm:px-8 lg:pt-28" {...reveal}>
        <h2 id="menu-title" className="display text-4xl text-ink sm:text-6xl">The menu</h2>
        {intro && <p className="max-w-[44ch] text-sm leading-relaxed text-mute sm:text-base">{intro}</p>}
        {photoNote && <p className="text-xs text-mute">{photoNote}</p>}
      </MotionVStack>

      <span ref={top} aria-hidden className="block scroll-mt-16" />
      {/* the bar sticks only inside this wrapper, so it leaves with the last row of dishes */}
      <VStack className="gap-0">
        {categories.length > 0 && <motion.span layoutRoot className="glass sticky top-16 z-20 block border-y border-hair">
          <MotionHStack
            role="tablist"
            aria-label="Menu categories"
            onKeyDown={onKeyDown}
            layoutScroll
            className="mx-auto max-w-5xl justify-between overflow-x-auto px-2 [scrollbar-width:none] sm:justify-start sm:gap-4 sm:px-6"
          >
            {categories.map((c) => (
              <button
                key={c.id}
                id={`tab-${c.id}`}
                type="button"
                role="tab"
                aria-selected={cat === c.id}
                aria-controls="menu-panel"
                tabIndex={cat === c.id ? 0 : -1}
                onClick={() => pick(c.id)}
                className={`relative min-h-14 shrink-0 px-2 text-xs font-semibold transition-colors -outline-offset-2 sm:text-sm ${cat === c.id ? "text-ink" : "text-mute hover:text-ink"}`}
              >
                {c.label}
                {cat === c.id && (
                  <motion.span layoutId="category-line" layoutDependency={cat} className="absolute inset-x-2 bottom-0 block h-0.5 bg-brand" />
                )}
              </button>
            ))}
          </MotionHStack>
        </motion.span>}

        <VStack id="menu-panel" role={cat ? "tabpanel" : undefined} aria-labelledby={cat ? `tab-${cat}` : undefined} className="mx-auto w-full max-w-5xl px-4 pt-8 sm:px-8">
          <ul key={cat} className="grid grid-cols-1 gap-4 sm:grid-cols-2 sm:gap-6">
            {shown.map((item) => (
              <DishCard key={item.id} item={item} />
            ))}
          </ul>
        </VStack>
      </VStack>
    </section>
  );
}
