"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { Minus, Plus } from "lucide-react";
import { HStack, VStack } from "@astryxdesign/core/Stack";
import { TIMING, hourLabel, tableHour, time24 } from "./day";
import { bookingDays, useMinute } from "@/lib/hours";
import { transition } from "@/lib/motion";
import { whatsappUrl } from "@/lib/site";
import data from "../../../data/chow-and-chew";
import { useSite } from "./shell";
import { Picture } from "./dish";
import { band, column, primary } from "./styles";
import { Words } from "./words";

const chip =
  "relative grid min-h-11 cursor-pointer rounded-(--ne-radius) place-items-center text-base transition-colors has-focus-visible:outline-2 has-focus-visible:outline-offset-2 has-focus-visible:outline-brand has-disabled:cursor-not-allowed has-disabled:opacity-40";
const picked = (group: string) => <motion.span layoutId={group} aria-hidden className="absolute inset-0 rounded-(--ne-radius) bg-ink" transition={transition.base} />;

export function Guests({ value, onChange, max = 12, by = 1 }: { value: number; onChange: (n: number) => void; max?: number; by?: number }) {
  const step = "grid size-12 place-items-center transition-opacity active:opacity-60 disabled:cursor-not-allowed disabled:opacity-40";
  return (
    <VStack className="gap-3">
    <span id="guests-label" className="text-sm text-mute">Guests</span>
    <HStack role="group" aria-labelledby="guests-label" align="center" className="self-start rounded-(--ne-radius) border border-hair">
      <button type="button" className={step} disabled={value <= by} onClick={() => onChange(value - by)} aria-label={`${by} fewer`}>
        <Minus size={16} strokeWidth={1.5} aria-hidden />
      </button>
      <output className="relative block h-7 w-28 overflow-hidden text-center text-base leading-7 tabular-nums">
        <AnimatePresence initial={false} mode="popLayout">
          <motion.span key={value} className="block" initial={{ y: "100%" }} animate={{ y: "0%" }} exit={{ y: "-100%" }} transition={transition.fast}>
            {value === 1 ? "1 guest" : `${value} guests`}
          </motion.span>
        </AnimatePresence>
      </output>
      <button type="button" className={step} disabled={value >= max} onClick={() => onChange(value + by)} aria-label={`${by} more`}>
        <Plus size={16} strokeWidth={1.5} aria-hidden />
      </button>
    </HStack>
    </VStack>
  );
}

/* Day and hour. The hour is the site's own, so every form agrees with it. */
export function useSlot() {
  const { hour, setHour } = useSite();
  const minute = useMinute();
  const [dayKey, setDayKey] = useState("");
  const days = minute === null ? [] : bookingDays(data.hours!, minute);
  const day = days.find((d) => d.key === dayKey && d.times.length) ?? days.find((d) => d.times.length);
  const wanted = time24(tableHour(hour));
  /* an hour that has passed today moves to the next one still open */
  const time = day && (day.times.includes(wanted) ? wanted : day.times[0]);
  return { days, day, setDayKey, time, chosen: time ? parseInt(time) : tableHour(hour), setHour };
}
type Slot = ReturnType<typeof useSlot>;

export function SlotPicker({ slot }: { slot: Slot }) {
  const { days, day, setDayKey, time, setHour } = slot;
  return (
    <>
      <fieldset>
        <legend className="pb-3 text-sm text-mute">Day</legend>
        <span className="grid min-h-16 grid-cols-7">
          {days.map((d) => (
            <label key={d.key} className={`${chip} min-h-16 content-center ${d === day ? "text-paper" : "text-mute hover:text-ink"}`}>
              <input type="radio" name="day" className="sr-only" aria-label={d.times.length ? d.full : `${d.full}, closed`} disabled={!d.times.length} checked={d === day} onChange={() => setDayKey(d.key)} />
              {d === day && picked("slot-day")}
              <span className="relative text-xs">{d.short}</span>
              <span className="relative text-lg tabular-nums">{d.day}</span>
            </label>
          ))}
        </span>
      </fieldset>
      <fieldset>
        <legend className="pb-3 text-sm text-mute">Time</legend>
        <span className="grid min-h-24 grid-cols-4 content-start sm:min-h-24 sm:grid-cols-7">
          {day?.times.map((t) => (
            <label key={t} className={`${chip} whitespace-nowrap ${t === time ? "text-paper" : "text-mute hover:text-ink"}`}>
              <input type="radio" name="hour" className="sr-only" checked={t === time} onChange={() => setHour(parseInt(t))} />
              {t === time && picked("slot-hour")}
              <span className="relative">{hourLabel(parseInt(t))}</span>
            </label>
          ))}
        </span>
      </fieldset>
    </>
  );
}

export function Send({ message, note = "Opens WhatsApp with your request written out. The shop confirms it there.", children }: { message: string; note?: string; children: React.ReactNode }) {
  return (
    <VStack className="gap-3">
      <a href={whatsappUrl(data.whatsapp!, message)} target="_blank" rel="noopener noreferrer" className={primary}>{children}</a>
      <p className="text-sm text-mute">{note}</p>
    </VStack>
  );
}

export function Booking() {
  const slot = useSlot();
  const [guests, setGuests] = useState(2);
  const when = slot.day ? `${slot.day.full}, ${hourLabel(slot.chosen)}` : "";
  return (
    <VStack className="min-w-0 gap-8">
      <SlotPicker slot={slot} />
      <Guests value={guests} onChange={setGuests} />
      <p aria-live="polite" className="display type-3 min-h-8"><span key={when} className="appear block">{when}</span></p>
      <Send message={`Hello ${data.name}, I would like a table to dine in.\n\nDay: ${slot.day?.full ?? ""}\nTime: ${hourLabel(slot.chosen)}\nGuests: ${guests}\nName:`}>
        Ask on WhatsApp
      </Send>
    </VStack>
  );
}

/* The booking section: the place on the left, the form on the right. `id` differs per page, because Next keeps the last page in the document. */
export function Reserve({ id, img, alt, children }: { id: string; img: string; alt: string; children?: React.ReactNode }) {
  return (
    <section id={id} aria-labelledby={`${id}-title`} data-tone="cream" className="scroll-mt-18 lg:scroll-mt-20">
      <span className={`${column} ${band} grid grid-cols-[minmax(0,1fr)] gap-10 lg:grid-cols-[minmax(0,5fr)_minmax(0,6fr)] lg:grid-rows-[auto_1fr] lg:gap-x-20 lg:gap-y-8`}>
        <VStack className="gap-8">
          <VStack className="gap-3">
            <h2 id={`${id}-title`} className="display type-2"><Words>Dine in with us</Words></h2>
            <p className="text-base text-mute">{TIMING}</p>
          </VStack>
          <Picture src={img} alt={alt} shape="aspect-4/3" className="hidden lg:block" />
        </VStack>
        <span className="block min-w-0 lg:col-start-2 lg:row-span-2 lg:row-start-1"><Booking /></span>
        {children}
      </span>
    </section>
  );
}
