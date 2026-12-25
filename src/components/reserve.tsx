"use client";

import { useState } from "react";
import { Minus, Plus } from "lucide-react";
import { HStack, VStack } from "@astryxdesign/core/Stack";
import { whatsappUrl } from "@/lib/site";
import { bookingDays, useMinute } from "@/lib/hours";
import { Magnetic } from "./magnetic";
import { useStore } from "./providers";

const chip =
  "relative grid min-h-11 cursor-pointer place-items-center border text-sm transition-colors has-focus-visible:outline-2 has-focus-visible:outline-offset-2 has-focus-visible:outline-brand has-disabled:cursor-default has-disabled:border-hair has-disabled:text-mute/50";
const tone = (isOn: boolean) => (isOn ? "border-brand text-ink" : "border-hair text-mute hover:border-ink/40 hover:text-ink");
const step = "grid size-11 place-items-center text-ink transition-opacity active:opacity-60 disabled:opacity-30";

/* Writes the booking message. Nothing is confirmed here: the restaurant answers on WhatsApp. */
export function Reserve() {
  const { name, whatsapp = "", hours = [], maxGuests = 12 } = useStore().data;
  const minute = useMinute();
  const days = minute === null ? [] : bookingDays(hours, minute);
  const [dayKey, setDayKey] = useState("");
  const [picked, setPicked] = useState("20:00");
  const [guests, setGuests] = useState(2);

  const open = days.filter((d) => d.times.length > 0);
  const day = open.find((d) => d.key === dayKey) ?? open[0];
  const time = day && (day.times.includes(picked) ? picked : day.times[day.times.length - 1]);

  const people = guests === 1 ? "1 guest" : `${guests} guests`;
  const message = `Hello ${name}, I would like to reserve a table.\n\nDay: ${day?.full ?? ""}\nTime: ${time ?? ""}\nGuests: ${guests}\nName:`;

  return (
    <VStack className="w-full gap-6">
      <fieldset>
        <legend className="pb-3 text-sm text-mute">Day</legend>
        <span className="grid min-h-16 grid-cols-7 gap-1 sm:gap-2">
          {days.map((d) => (
            <label key={d.key} className={`${chip} min-h-16 content-center ${tone(d === day)}`}>
              <input type="radio" name="day" className="sr-only" aria-label={d.times.length ? d.full : `${d.full}, not available`} disabled={!d.times.length} checked={d === day} onChange={() => setDayKey(d.key)} />
              <span className="text-xs">{d.short}</span>
              <span className="price text-base">{d.day}</span>
            </label>
          ))}
        </span>
      </fieldset>

      <fieldset>
        <legend className="pb-3 text-sm text-mute">Time</legend>
        <span className="grid min-h-24 grid-cols-5 content-start gap-1 sm:grid-cols-7 sm:gap-2">
          {day?.times.map((t) => (
            <label key={t} className={`${chip} price ${tone(t === time)}`}>
              <input type="radio" name="time" className="sr-only" checked={t === time} onChange={() => setPicked(t)} />
              {t}
            </label>
          ))}
        </span>
      </fieldset>

      <HStack align="center" justify="between" className="border-y border-hair py-3">
        <span id="guests-label" className="text-sm text-mute">Guests</span>
        <HStack role="group" aria-labelledby="guests-label" align="center" className="border border-hair">
          <button type="button" className={step} disabled={guests <= 1} onClick={() => setGuests(guests - 1)} aria-label="One guest fewer">
            <Minus size={16} strokeWidth={1.5} aria-hidden />
          </button>
          <output className="price w-8 text-center text-base text-ink">{guests}</output>
          <button type="button" className={step} disabled={guests >= maxGuests} onClick={() => setGuests(guests + 1)} aria-label="One guest more">
            <Plus size={16} strokeWidth={1.5} aria-hidden />
          </button>
        </HStack>
      </HStack>

      <VStack className="gap-3">
        <p className="min-h-6 text-base text-ink">{day && `${day.full} at ${time}, ${people}`}</p>
        <Magnetic className="sm:self-start">
          <a className="flex min-h-12 items-center justify-center bg-ink px-6 text-sm font-semibold text-paper transition-opacity hover:opacity-90" target="_blank" rel="noopener noreferrer" href={whatsappUrl(whatsapp, message)}>
            Reserve a Table on WhatsApp
          </a>
        </Magnetic>
        <p className="text-xs leading-relaxed text-mute">Opens WhatsApp with your request. The table is yours once we reply</p>
      </VStack>
    </VStack>
  );
}
