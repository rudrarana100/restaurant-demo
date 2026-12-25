"use client";

import Image from "next/image";
import { useRef, useState, useSyncExternalStore } from "react";
import { AnimatePresence, motion, useMotionValueEvent, useScroll, useTransform } from "motion/react";
import { HStack, VStack } from "@astryxdesign/core/Stack";
import { inr, photo } from "@/lib/site";
import type { Item, Restaurant } from "../../data/types";
import { HERO_HOLD_SECONDS, transition } from "@/lib/motion";
import { useReduced } from "@/lib/use-media";
import { Magnetic } from "./magnetic";
import { MAX_QTY, useStore } from "./providers";

const MotionVStack = motion.create(VStack);

const subscribeResize = (notify: () => void) => {
  window.addEventListener("resize", notify);
  return () => window.removeEventListener("resize", notify);
};

type Slide = NonNullable<Restaurant["hero"]>[number] & { item: Item };

export function Hero() {
  const { data } = useStore();
  const slides = (data.hero ?? []).flatMap((h) => {
    const item = data.menu?.find((m) => m.id === h.id);
    return item ? [{ ...h, item }] : [];
  });
  return slides.length ? <Slides slides={slides} /> : <Title />;
}

/* for a restaurant with no dish photos yet */
function Title() {
  const { name, cuisine, address = [], phone, menu } = useStore().data;
  return (
    <VStack as="section" id="top" aria-label={name} className="mx-auto w-full max-w-7xl gap-6 px-4 pt-32 pb-16 sm:px-8 lg:pt-48 lg:pb-28">
      <h1 className="display text-[2.5rem] text-ink sm:text-6xl xl:text-7xl">{name}</h1>
      {(cuisine || address.length > 0) && (
        <VStack className="gap-2">
          {cuisine && <p className="text-base leading-relaxed text-ink/80">{cuisine}</p>}
          {address.length > 0 && <p className="max-w-[46ch] text-sm leading-relaxed text-mute sm:text-base">{address.join(", ")}</p>}
        </VStack>
      )}
      <HStack align="center" wrap="wrap" className="gap-x-5 gap-y-2">
        {phone && (
          <a href={`tel:${phone.replaceAll(" ", "")}`} className="flex min-h-12 items-center bg-ink px-6 text-sm font-semibold text-paper transition-opacity hover:opacity-90">
            Call Us
          </a>
        )}
        {Boolean(menu?.length) && (
          <a href="#menu" className="flex min-h-11 items-center text-sm font-medium text-ink/80 transition-colors hover:text-ink">
            Explore Menu ↓
          </a>
        )}
      </HStack>
    </VStack>
  );
}

function Slides({ slides }: { slides: Slide[] }) {
  const [index, setIndex] = useState(0);
  const [isHeld, setHeld] = useState(false); // pointer or focus is on the hero controls
  const [isManual, setManual] = useState(false); // the guest has taken over
  const [isCovered, setCovered] = useState(false);
  const { data, canOrder, change, count, quantities } = useStore();
  const reduced = useReduced();
  const dish = slides[index];
  const inOrder = quantities[dish.id] ?? 0;

  const viewport = useSyncExternalStore(subscribeResize, () => window.innerHeight, () => 900);
  const { scrollY } = useScroll();
  const scale = useTransform(scrollY, [0, viewport], [1, reduced ? 1 : 1.12]);
  const y = useTransform(scrollY, [0, viewport], [0, reduced ? 0 : 80]);
  const fade = useTransform(scrollY, [0, viewport * 0.8], [1, 0.25]);
  useMotionValueEvent(scrollY, "change", (v) => setCovered(v > viewport * 0.5));

  const autoplay = !reduced && !isManual;
  const select = (i: number) => {
    setManual(true);
    setIndex(i);
  };
  /* phones: swipe sideways to change the dish */
  const touch = useRef<{ x: number; y: number } | null>(null);
  const swipe = {
    onTouchStart: (e: React.TouchEvent) => {
      touch.current = { x: e.touches[0].clientX, y: e.touches[0].clientY };
    },
    onTouchEnd: (e: React.TouchEvent) => {
      if (!touch.current) return;
      const dx = e.changedTouches[0].clientX - touch.current.x;
      const dy = e.changedTouches[0].clientY - touch.current.y;
      touch.current = null;
      if (Math.abs(dx) > 48 && Math.abs(dx) > Math.abs(dy) * 1.5) select((index + (dx < 0 ? 1 : -1) + slides.length) % slides.length);
    },
  };
  const hold = {
    onPointerEnter: (e: React.PointerEvent) => e.pointerType === "mouse" && setHeld(true),
    onPointerLeave: () => setHeld(false),
    onFocus: () => setHeld(true),
    onBlur: () => setHeld(false),
  };

  return (
    <VStack
      as="section"
      id="top"
      aria-label="Signature dishes"
      justify="end"
      className="relative h-svh min-h-160 overflow-hidden [@media(min-height:640px)]:sticky [@media(min-height:640px)]:top-0"
      {...swipe}
    >
      <motion.figure aria-hidden className="absolute inset-0" style={{ scale, y }}>
        {slides.map((d, i) => (
          <motion.span
            key={d.id}
            className="absolute inset-0 block"
            initial={false}
            animate={{ opacity: i === index ? 1 : 0 }}
            transition={transition.slow}
          >
            <Image src={photo(d.img, 2000)} alt="" fill loading="eager" fetchPriority={i === 0 ? "high" : "low"} sizes="100vw" className={`object-cover ${d.focus}`} />
          </motion.span>
        ))}
      </motion.figure>
      {/* scrims: bottom and left for the copy, top for the header */}
      <span aria-hidden className="absolute inset-0 bg-linear-to-t from-paper from-22% via-paper/75 via-55% to-transparent to-90% lg:from-8% lg:via-paper/50 lg:via-38% lg:to-72%" />
      <span aria-hidden className="absolute inset-0 hidden bg-linear-to-r from-paper/85 via-paper/35 via-45% to-transparent to-70% lg:block" />
      <span aria-hidden className="absolute inset-x-0 top-0 h-32 bg-linear-to-b from-paper/70 to-transparent" />

      <motion.span className="relative block" style={{ opacity: fade }}>
        <VStack
          className={`mx-auto w-full max-w-7xl gap-6 px-4 pt-20 sm:px-8 lg:flex-row lg:items-end lg:justify-between lg:gap-16 ${count > 0 ? "pb-24" : "pb-6 lg:pb-12"}`}
        >
          <VStack className="min-w-0 max-w-xl" {...hold}>
            <AnimatePresence mode="wait" initial={false}>
              <MotionVStack
                key={dish.id}
                className="min-h-36 justify-end gap-3 sm:min-h-48"
                initial={{ opacity: 0, x: -24 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: 24 }}
                transition={transition.fast}
              >
                <h1 className="display text-[2.5rem] text-ink sm:text-6xl xl:text-7xl">{dish.item.name}</h1>
                {dish.line && <p className="max-w-[46ch] text-sm leading-relaxed text-ink/80 sm:text-base">{dish.line}</p>}
              </MotionVStack>
            </AnimatePresence>
            <HStack align="center" wrap="wrap" className="mt-4 gap-x-5 gap-y-2 sm:mt-6">
              {dish.item.price !== undefined && <output className="price text-xl text-ink sm:text-2xl">{inr(dish.item.price)}</output>}
              {canOrder && <Magnetic>
                <button
                  type="button"
                  disabled={inOrder >= MAX_QTY}
                  onClick={() => {
                    setManual(true);
                    change(dish.id, 1);
                  }}
                  className="min-h-12 bg-ink px-6 text-sm font-semibold text-paper transition-opacity hover:opacity-90 active:opacity-75"
                >
                  Add to Order
                </button>
              </Magnetic>}
              <a href="#menu" className="flex min-h-11 items-center text-sm font-medium text-ink/80 transition-colors hover:text-ink">
                Explore Menu ↓
              </a>
            </HStack>
            {data.photoNote && <p className="mt-2 text-xs text-ink/80">{data.photoNote}</p>}
            <p className="sr-only" aria-live="polite">
              {inOrder > 0 ? `${inOrder} in your order` : ""}
            </p>
          </VStack>

          <HStack aria-label="Choose a signature dish" role="group" className="w-full gap-2 sm:gap-3 lg:w-auto" {...hold}>
            {slides.map((d, i) => {
              const active = i === index;
              return (
                <button
                  key={d.id}
                  type="button"
                  onClick={() => select(i)}
                  aria-pressed={active}
                  aria-label={d.item.name}
                  className="group flex min-w-0 flex-1 flex-col gap-2 text-left lg:w-28 lg:flex-none"
                >
                  <span className="relative block h-0.5 w-full overflow-hidden bg-ink/20">
                    {active && (
                      <span
                        key={`${index}-${autoplay}`}
                        className={`absolute inset-0 bg-brand ${autoplay ? "progress" : ""}`}
                        style={autoplay ? { animationDuration: `${HERO_HOLD_SECONDS}s`, animationPlayState: isHeld || isCovered ? "paused" : "running" } : undefined}
                        onAnimationEnd={() => setIndex((index + 1) % slides.length)}
                      />
                    )}
                  </span>
                  <span className={`price text-xs transition-colors ${active ? "text-ink" : "text-mute"}`}>0{i + 1}</span>
                  <span className="relative block aspect-4/3 w-full overflow-hidden border border-hair">
                    <Image src={photo(d.img, 320)} alt="" fill sizes="112px" className={`object-cover transition-opacity ${active ? "opacity-100" : "opacity-45 group-hover:opacity-80"}`} />
                  </span>
                </button>
              );
            })}
          </HStack>
        </VStack>
      </motion.span>
    </VStack>
  );
}
