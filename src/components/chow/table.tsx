"use client";

import Image from "next/image";
import { useRef, useState } from "react";
import { motion } from "motion/react";
import { HStack, VStack } from "@astryxdesign/core/Stack";
import { transition } from "@/lib/motion";
import { inr, photo } from "@/lib/site";
import { useStore } from "../providers";
import data, { dishes } from "../../../data/chow-and-chew";
import { Dish } from "./dish";
import { band, column, primary } from "./styles";
import { Words } from "./words";

const GROUPS = data.categories!.map((c) => ({ ...c, dishes: dishes.filter((d) => d.cat === c.id) }));
const TABS = [{ id: "all", label: "All" }, ...GROUPS];

/* What the guest has chosen so far. On phones the order bar at the foot of the screen does this. */
function Table() {
  const { lines, count, total = 0, setCartOpen } = useStore();
  return (
    <VStack data-tone="dark" className="gap-6 rounded-(--ne-radius) p-6">
      <h2 className="display type-3">Your order</h2>
      {count === 0 ? (
        <p className="border-y border-hair py-10 text-center text-base text-mute">Dishes you add appear here</p>
      ) : (
        <ul aria-live="polite" className="divide-y divide-hair border-y border-hair">
          {lines.map((l) => (
            <li key={l.id} className="appear flex items-center gap-3 py-3">
              <span className="relative block size-12 shrink-0 overflow-hidden rounded-(--ne-radius)"><Image src={photo(l.img!, 160)} alt="" fill sizes="48px" className="object-cover" /></span>
              <span className="min-w-0 grow text-sm">{l.name}</span>
              <span className="text-sm text-mute tabular-nums">{l.qty}</span>
            </li>
          ))}
        </ul>
      )}
      {count > 0 && <HStack justify="between" className="text-base tabular-nums"><span>Total</span><output>{inr(total)}</output></HStack>}
      <button type="button" disabled={count === 0} onClick={() => setCartOpen(true)} className={`${primary} disabled:cursor-not-allowed disabled:opacity-40`}>
        Send order on WhatsApp
      </button>
    </VStack>
  );
}

export function MenuTable() {
  const [cat, setCat] = useState("all");
  const top = useRef<HTMLSpanElement>(null);
  /* deep in a long list, a new category starts from its first dish */
  const pick = (id: string, tab: HTMLElement) => {
    setCat(id);
    const strip = tab.parentElement!;
    strip.scrollTo({ left: tab.offsetLeft - (strip.clientWidth - tab.offsetWidth) / 2, behavior: "smooth" });
    if (top.current && top.current.getBoundingClientRect().top < 0) top.current.scrollIntoView();
  };
  return (
    <section aria-label="Menu" data-tone="cream">
      <span className={`${column} ${band} grid grid-cols-[minmax(0,1fr)] gap-12 lg:grid-cols-[minmax(0,1fr)_18rem]`}>
        <VStack className="relative min-w-0 gap-10 lg:gap-14">
          <span ref={top} aria-hidden className="absolute top-0 block scroll-mt-18 lg:scroll-mt-20" />
          {/* stays under the header while the dishes scroll past */}
          <HStack role="group" aria-label="Category" className="tabs sticky top-18 z-10 -mx-5 gap-0 border-b border-hair bg-paper px-5 sm:-mx-8 sm:px-8 lg:top-20 lg:mx-0 lg:px-0">
            {TABS.map((t) => (
              <button key={t.id} type="button" aria-pressed={cat === t.id} onClick={(e) => pick(t.id, e.currentTarget)} className={`relative min-h-13 min-w-11 shrink-0 whitespace-nowrap px-3 text-sm transition-colors sm:px-4 ${cat === t.id ? "text-ink" : "text-mute hover:text-ink"}`}>
                {t.label}
                {cat === t.id && <motion.span layoutId="menu-tab" aria-hidden className="absolute inset-x-0 bottom-0 block h-px bg-ink" transition={transition.base} />}
              </button>
            ))}
          </HStack>
          {GROUPS.filter((g) => cat === "all" || g.id === cat).map((g) => (
            <VStack key={g.id} className="appear gap-6">
              <h2 className="display type-2"><Words>{g.label}</Words></h2>
              <span className="grid grid-cols-[repeat(2,minmax(0,1fr))] gap-x-4 gap-y-8 lg:gap-6">
                {g.dishes.map((d, i) => {
                  const isLead = i === 0 && g.dishes.length % 2 === 1;
                  return <Dish key={d.id} id={d.id} shape={isLead ? "aspect-4/3 sm:aspect-16/9" : "aspect-square sm:aspect-4/3"} className={isLead ? "col-span-2" : ""} />;
                })}
              </span>
            </VStack>
          ))}
        </VStack>
        <aside aria-label="Your order" className="hidden lg:sticky lg:top-28 lg:block lg:self-start"><Table /></aside>
      </span>
    </section>
  );
}
