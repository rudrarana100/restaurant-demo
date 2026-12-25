"use client";

import Image from "next/image";
import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { Grid } from "@astryxdesign/core/Grid";
import { HStack, VStack } from "@astryxdesign/core/Stack";
import { inr, photo } from "@/lib/site";
import type { Item } from "../../data/types";
import { reveal, transition } from "@/lib/motion";
import { useStore } from "./providers";

const MotionGrid = motion.create(Grid);
type Line = { item: Item & { price: number }; qty: number };
type Set = { id: string; name: string; guests: string; lines: Line[] };
const sum = (lines: Line[]) => lines.reduce((n, l) => n + l.item.price * l.qty, 0);

/* Ready-made orders. Prices come from the menu, so they never drift. */
export function TableSets() {
  const { data, canOrder } = useStore();
  const sets = (data.sets ?? [])
    .map((s) => ({
      ...s,
      lines: s.items.flatMap(([id, qty]) => {
        const item = data.menu?.find((m) => m.id === id);
        return item?.price === undefined ? [] : [{ item: { ...item, price: item.price }, qty }];
      }),
    }))
    .filter((s) => s.lines.length > 0);
  return canOrder && sets.length ? <Picker sets={sets} wordmark={data.wordmark ?? data.name} /> : null;
}

function Picker({ sets, wordmark }: { sets: Set[]; wordmark: string }) {
  const { change } = useStore();
  const [setId, setSetId] = useState((sets[1] ?? sets[0]).id);
  const [crossed, setCrossed] = useState<string[]>([]);
  const [isAdded, setAdded] = useState(false);

  const set = sets.find((s) => s.id === setId)!;
  const kept = set.lines.filter((l) => !crossed.includes(l.item.id));

  useEffect(() => {
    if (!isAdded) return;
    const timer = setTimeout(() => setAdded(false), 2400);
    return () => clearTimeout(timer);
  }, [isAdded]);

  const choose = (id: string) => {
    setSetId(id);
    setCrossed([]);
    setAdded(false);
  };
  const toggle = (id: string) => {
    setCrossed((ids) => (ids.includes(id) ? ids.filter((i) => i !== id) : [...ids, id]));
    setAdded(false);
  };
  const addAll = () => {
    kept.forEach((l) => change(l.item.id, l.qty));
    setAdded(true);
  };

  return (
    <section id="sets" aria-labelledby="sets-title" className="border-t border-hair">
      <MotionGrid className="mx-auto max-w-7xl grid-cols-1 gap-10 px-4 py-16 sm:px-8 lg:grid-cols-12 lg:gap-16 lg:py-28" {...reveal}>
        <VStack className="min-w-0 gap-8 lg:col-span-7 lg:gap-12">
          <VStack className="gap-4">
            <h2 id="sets-title" className="display text-4xl text-ink sm:text-6xl">Order for the table</h2>
            <p className="max-w-[44ch] text-base leading-relaxed text-mute">Pick a starting point, then cross out anything you would rather skip.</p>
          </VStack>

          <fieldset className="border-t border-hair">
            <legend className="sr-only">Choose a table order</legend>
            {sets.map((s) => {
              const isOn = s.id === setId;
              return (
                <label key={s.id} className="group relative flex min-h-18 cursor-pointer items-center justify-between gap-4 border-b border-hair has-focus-visible:outline-2 has-focus-visible:-outline-offset-2 has-focus-visible:outline-brand">
                  <input type="radio" name="table-set" className="sr-only" checked={isOn} onChange={() => choose(s.id)} />
                  <span className={`display text-xl transition-colors sm:text-3xl ${isOn ? "text-ink" : "text-mute group-hover:text-ink"}`}>{s.name}</span>
                  <span className="flex shrink-0 items-baseline gap-4 sm:gap-8">
                    <span className="hidden text-sm text-mute sm:inline">{s.guests}</span>
                    <span className={`price w-16 text-right text-base transition-colors ${isOn ? "text-brand" : "text-mute"}`}>{inr(sum(s.lines))}</span>
                  </span>
                </label>
              );
            })}
          </fieldset>

          <HStack aria-hidden className="gap-2 sm:gap-3">
            {Array.from({ length: 6 }, (_, i) => {
              const line = set.lines[i];
              return (
                <span key={i} className="relative block aspect-square min-w-0 flex-1 overflow-hidden rounded-lg">
                  <AnimatePresence initial={false}>
                    {line && (
                      <motion.span
                        key={line.item.id}
                        className="absolute inset-0 block"
                        initial={{ opacity: 0 }}
                        animate={{ opacity: crossed.includes(line.item.id) ? 0.2 : 1 }}
                        exit={{ opacity: 0 }}
                      >
                        {line.item.img && <Image src={photo(line.item.img, 320)} alt="" fill sizes="120px" className="object-cover" />}
                      </motion.span>
                    )}
                  </AnimatePresence>
                </span>
              );
            })}
          </HStack>
        </VStack>

        <VStack className="bill w-full max-w-md gap-6 self-start justify-self-center px-6 pt-8 pb-10 sm:px-8 lg:col-span-5 lg:justify-self-end">
          <HStack justify="between" className="items-baseline gap-4">
            <span className="display text-lg">{wordmark}</span>
            <span className="price text-xs">{set.guests}</span>
          </HStack>
          <ul className="min-h-72 border-y border-dashed border-paper/40 py-2">
            {set.lines.map((l, i) => {
              const isOut = crossed.includes(l.item.id);
              return (
                <motion.li key={`${set.id}-${l.item.id}`} initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} transition={{ ...transition.fast, delay: i * 0.05 }}>
                  <button
                    type="button"
                    aria-pressed={!isOut}
                    aria-label={`${l.qty} ${l.item.name}, ${inr(l.item.price * l.qty)}`}
                    onClick={() => toggle(l.item.id)}
                    className="price flex min-h-11 w-full items-center gap-3 text-left text-[0.8125rem]"
                  >
                    <span className={`relative flex min-w-0 grow gap-3 transition-opacity ${isOut ? "opacity-55" : ""}`}>
                      <span>{l.qty}</span>
                      <span className="grow">{l.item.name}</span>
                      <span>{inr(l.item.price * l.qty)}</span>
                      <span className={`absolute inset-x-0 top-1/2 h-px origin-left bg-paper transition-transform ${isOut ? "scale-x-100" : "scale-x-0"}`} />
                    </span>
                  </button>
                </motion.li>
              );
            })}
          </ul>
          <HStack justify="between" className="price items-baseline">
            <span className="text-sm">Total</span>
            <output className="text-2xl font-medium">{inr(sum(kept))}</output>
          </HStack>
          <button
            type="button"
            disabled={kept.length === 0}
            onClick={addAll}
            className="min-h-12 w-full bg-paper px-6 text-sm font-semibold text-ink transition-opacity hover:opacity-90 active:opacity-75 disabled:opacity-40"
          >
            <span aria-live="polite">{isAdded ? "Added to your order" : "Add to your order"}</span>
          </button>
        </VStack>
      </MotionGrid>
    </section>
  );
}
