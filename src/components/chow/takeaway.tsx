"use client";

import { useState } from "react";
import { HStack, VStack } from "@astryxdesign/core/Stack";
import { hourLabel } from "./day";
import { inr } from "@/lib/site";
import { useStore } from "../providers";
import data, { dishes } from "../../../data/chow-and-chew";
import { Send, SlotPicker, useSlot } from "./booking";
import { Photo } from "./photo";
import { Served } from "./served";
import { SiteLink } from "./shell";
import { Sizes } from "./sizes";
import { HOME, band, column, primary } from "./styles";
import { Words } from "./words";

const WAYS = [
  { id: "takeaway", label: "Takeaway", note: "Collect it from the shop" },
  { id: "dinein", label: "Dine in", note: "Order before you arrive" },
];

/* Three short steps and one message: how, when, what. */
export function Takeaway() {
  const { lines, count, total = 0 } = useStore();
  const slot = useSlot();
  const [way, setWay] = useState(WAYS[0]);
  const when = slot.day ? `${slot.day.full}, ${hourLabel(slot.chosen)}` : "";
  const message = [
    `Hello ${data.name}, I would like to order:`,
    "",
    ...lines.map((l) => `${l.qty} x ${l.name} = ${inr(l.qty * l.price!)}`),
    "",
    `Total: ${inr(total)}`,
    way.label,
    `Day: ${slot.day?.full ?? ""}`,
    `Time: ${hourLabel(slot.chosen)}`,
    "Name:",
  ].join("\n");

  return (
    <section id="order" aria-labelledby="order-title" data-tone="cream" data-own-order className="scroll-mt-18 lg:scroll-mt-20">
      <span className={`${column} ${band} grid grid-cols-[minmax(0,1fr)] gap-12 lg:grid-cols-[minmax(0,1fr)_20rem] lg:gap-16`}>
        <VStack className="min-w-0 gap-10">
          <h2 id="order-title" className="display type-2"><Words>Takeaway or dine in</Words></h2>
          <fieldset>
            <legend className="sr-only">Takeaway or dine in</legend>
            <span className="grid gap-3 sm:grid-cols-2">
              {WAYS.map((w) => (
                <label key={w.id} className={`flex min-h-24 cursor-pointer flex-col justify-center gap-1 rounded-(--ne-radius) border px-5 transition-colors has-focus-visible:outline-2 has-focus-visible:outline-offset-2 has-focus-visible:outline-brand ${w === way ? "border-ink bg-ink text-paper" : "border-hair hover:border-ink/50"}`}>
                  <input type="radio" name="way" className="sr-only" checked={w === way} onChange={() => setWay(w)} />
                  <span className="text-base font-semibold">{w.label}</span>
                  <span className={`text-sm ${w === way ? "text-paper/75" : "text-mute"}`}>{w.note}</span>
                </label>
              ))}
            </span>
          </fieldset>
          <SlotPicker slot={slot} />
          <VStack className="gap-3">
            <p id="order-dishes" className="text-sm text-mute">Dishes</p>
            <ul aria-labelledby="order-dishes" className="border-t border-hair">
              {dishes.map((d) => (
                <li key={d.id} className="border-b border-hair">
                  <Served className="flex min-h-24 items-center gap-3 py-3 sm:gap-4">
                    <span className="relative block size-14 shrink-0 sm:size-16 overflow-hidden rounded-(--ne-radius)"><Photo img={d.img} alt="" sizes="64px" /></span>
                    <SiteLink href={`${HOME}/menu/${d.id}`} label={d.name} className="type-4 flex min-h-11 min-w-0 flex-1 items-center">{d.name}</SiteLink>
                    <Sizes dish={d} className="w-32 shrink-0 sm:w-64" />
                  </Served>
                </li>
              ))}
            </ul>
          </VStack>
        </VStack>
        <aside aria-label="Your order" className="lg:sticky lg:top-28 lg:self-start">
          <VStack data-tone="dark" className="gap-6 rounded-(--ne-radius) p-6">
            <h2 className="display type-3">Your order</h2>
            {count === 0 ? (
              <p className="border-y border-hair py-8 text-base text-mute">Dishes you add appear here</p>
            ) : (
              <ul aria-live="polite" className="divide-y divide-hair border-y border-hair">
                {lines.map((l) => (
                  <li key={l.id} className="appear flex min-h-12 items-center justify-between gap-4 text-sm">
                    <span>{l.name}</span>
                    <span className="shrink-0 text-mute tabular-nums">{l.qty} × {inr(l.price!)}</span>
                  </li>
                ))}
              </ul>
            )}
            {count > 0 && <HStack justify="between" className="text-base tabular-nums"><span>Total</span><output>{inr(total)}</output></HStack>}
            <VStack className="gap-1 text-sm">
              <span>{way.label}</span>
              <span className="min-h-5 text-mute">{when}</span>
            </VStack>
            {count === 0 ? (
              <button type="button" disabled className={`${primary} cursor-not-allowed opacity-40`}>Send order on WhatsApp</button>
            ) : (
              <Send message={message} note="Opens WhatsApp with your order written out. The shop confirms it there.">Send order on WhatsApp</Send>
            )}
          </VStack>
        </aside>
      </span>
      <HStack className="sr-only" aria-live="polite">{count > 0 ? `${count} in your order` : ""}</HStack>
    </section>
  );
}
