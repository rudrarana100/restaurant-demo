"use client";

import { useState } from "react";
import { HStack, VStack } from "@astryxdesign/core/Stack";
import { hourLabel } from "@/lib/day";
import data, { scenes } from "../../../data/lavassaa";
import { Guests, Send, SlotPicker, useSlot } from "./booking";
import { Picture } from "./dish";
import { band, column } from "./styles";
import { Words } from "./words";

const OCCASIONS = ["Anniversary", "Birthday", "Family dinner", "Friends"];
const WISHES = ["A quiet corner", "Photos of us at the table", "Live music, if it is on"];

/* The place card on the table. It fills itself in as the guest chooses. */
function PlaceCard({ occasion, day, hour, guests }: { occasion: string; day: string; hour: string; guests: number }) {
  return (
    <figure className="relative pb-20 lg:pb-24">
      <Picture src={scenes.flowers} alt="Flowers and a lit candle on a wooden table" shape="aspect-4/3 lg:aspect-square" />
      <figcaption aria-live="polite" className="absolute inset-x-6 bottom-0 flex min-h-44 flex-col items-center justify-center gap-2 rounded-(--ne-radius) border border-hair bg-paper px-4 py-6 text-center shadow-lg lg:inset-x-12">
        <span key={occasion} className="appear display type-2">{occasion}</span>
        <span className="min-h-6 text-base text-mute">{day}</span>
        <span className="text-base text-mute tabular-nums">{hour}, {guests === 1 ? "1 guest" : `${guests} guests`}</span>
      </figcaption>
    </figure>
  );
}

export function Celebrate() {
  const slot = useSlot();
  const [occasion, setOccasion] = useState(OCCASIONS[0]);
  const [guests, setGuests] = useState(4);
  const [wishes, setWishes] = useState<string[]>([]);
  const toggle = (w: string) => setWishes((all) => (all.includes(w) ? all.filter((x) => x !== w) : [...all, w]));

  const message = [
    `Hello ${data.name}, I would like to plan a celebration.`,
    "",
    `Occasion: ${occasion}`,
    `Day: ${slot.day?.full ?? ""}`,
    `Time: ${hourLabel(slot.chosen)}`,
    `Guests: ${guests}`,
    ...(wishes.length ? [`We would love: ${wishes.join("; ")}`] : []),
    "Name:",
  ].join("\n");
  const chip = "flex min-h-11 cursor-pointer items-center rounded-(--ne-radius) border px-5 text-sm transition-colors has-focus-visible:outline-2 has-focus-visible:outline-offset-2 has-focus-visible:outline-brand";
  const tone = (isOn: boolean) => (isOn ? "border-ink bg-ink text-paper" : "border-hair text-mute hover:text-ink");

  return (
    <section id="plan" aria-labelledby="plan-title" data-tone="cream" className="scroll-mt-18 lg:scroll-mt-20">
    <span className={`${column} ${band} grid grid-cols-[minmax(0,1fr)] gap-12 lg:grid-cols-[minmax(0,5fr)_minmax(0,6fr)] lg:gap-x-20`}>
      <VStack className="gap-10 lg:sticky lg:top-28 lg:self-start">
        <h2 id="plan-title" className="display type-2"><Words>Who is coming?</Words></h2>
        <PlaceCard occasion={occasion} day={slot.day?.full ?? ""} hour={hourLabel(slot.chosen)} guests={guests} />
      </VStack>
      <VStack className="min-w-0 gap-8">
        <Guests value={guests} onChange={setGuests} />
        <fieldset>
          <legend className="pb-3 text-sm text-mute">Occasion</legend>
          <HStack wrap="wrap" className="gap-2">
            {OCCASIONS.map((o) => (
              <label key={o} className={`${chip} ${tone(o === occasion)}`}>
                <input type="radio" name="occasion" className="sr-only" checked={o === occasion} onChange={() => setOccasion(o)} />
                {o}
              </label>
            ))}
          </HStack>
        </fieldset>
        <SlotPicker slot={slot} />
        <fieldset>
          <legend className="pb-3 text-sm text-mute">Ask for</legend>
          <HStack wrap="wrap" className="gap-2">
            {WISHES.map((w) => (
              <label key={w} className={`${chip} ${tone(wishes.includes(w))}`}>
                <input type="checkbox" className="sr-only" checked={wishes.includes(w)} onChange={() => toggle(w)} />
                {w}
              </label>
            ))}
          </HStack>
        </fieldset>
        <Send message={message}>Plan it on WhatsApp</Send>
      </VStack>
    </span>
    </section>
  );
}
