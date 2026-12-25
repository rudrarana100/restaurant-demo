"use client";

import { useSyncExternalStore } from "react";
import type { Hours } from "../../data/types";

/* All times are Bengaluru time, wherever the guest is. */
const IST_MINUTES = 330;
const DAYS = ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"];
const MONTHS = ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"];

const subscribe = (notify: () => void) => {
  const timer = setInterval(notify, 15_000);
  return () => clearInterval(timer);
};

/* The current minute. Null on the server, so the prerendered page never holds a stale date. */
export const useMinute = () => useSyncExternalStore(subscribe, () => Math.floor(Date.now() / 60_000), () => null);

const toMinutes = (time: string) => Number(time.slice(0, 2)) * 60 + Number(time.slice(3));
const hoursOn = (all: Hours[], weekday: number) => all.find((h) => h.days.includes(weekday));
/* a closing time at or before opening means past midnight */
const closesAt = (open: string, close: string) => toMinutes(close) + (toMinutes(close) <= toMinutes(open) ? 1440 : 0);

function local(minute: number, plusDays = 0) {
  const date = new Date((minute + IST_MINUTES + plusDays * 1440) * 60_000);
  return { weekday: date.getUTCDay(), day: date.getUTCDate(), month: date.getUTCMonth(), minutes: date.getUTCHours() * 60 + date.getUTCMinutes() };
}

export type BookingDay = { key: string; short: string; day: number; full: string; times: string[] };

/* The next seven days with the times that can still be booked. */
export function bookingDays(all: Hours[], minute: number): BookingDay[] {
  return Array.from({ length: 7 }, (_, i) => {
    const d = local(minute, i);
    const hours = hoursOn(all, d.weekday);
    const times: string[] = [];
    if (hours?.open && hours.lastTable) {
      for (let t = toMinutes(hours.open); t <= toMinutes(hours.lastTable); t += 60) {
        if (i > 0 || t >= d.minutes + 30) times.push(`${String(Math.floor(t / 60)).padStart(2, "0")}:00`);
      }
    }
    return {
      key: `${d.month}-${d.day}`,
      short: i === 0 ? "Today" : DAYS[d.weekday].slice(0, 3),
      day: d.day,
      full: `${DAYS[d.weekday]} ${d.day} ${MONTHS[d.month]}`,
      times,
    };
  });
}

export function openStatus(all: Hours[], minute: number) {
  const now = local(minute);
  const today = hoursOn(all, now.weekday);
  if (today?.open && today.close && now.minutes < closesAt(today.open, today.close)) {
    return now.minutes >= toMinutes(today.open)
      ? { isOpen: true, label: `Open now, until ${today.close}`, weekday: now.weekday }
      : { isOpen: false, label: `Closed now, opens at ${today.open}`, weekday: now.weekday };
  }
  for (let i = 1; i <= 7; i++) {
    const next = local(minute, i);
    const hours = hoursOn(all, next.weekday);
    if (hours?.open) return { isOpen: false, label: `Closed now, opens ${DAYS[next.weekday]} at ${hours.open}`, weekday: now.weekday };
  }
  return { isOpen: false, label: "Closed", weekday: now.weekday };
}
