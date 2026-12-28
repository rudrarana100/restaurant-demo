"use client";

import { useLayoutEffect, useSyncExternalStore, type RefObject } from "react";
import data from "../../../data/up11";

/* One hour for the whole site. It follows the real time in Saharanpur until a
   visitor turns the clock, and then every page keeps the hour they picked. */

export const DAY = 1440;
/* India is 5 h 30 min ahead of UTC all year */
const IST = 330;
/* a turned hand settles on the nearest five minutes */
const STEP = 5;

const parts = data.day.map((part) => ({ ...part, at: part.from * 60 })).sort((a, b) => a.at - b.at);
export const partAt = (minute: number) => parts.findLast((part) => part.at <= minute) ?? parts[parts.length - 1];

const wrap = (minute: number) => ((minute % DAY) + DAY) % DAY;
/* noon points up, midnight down, so the hand and the sun rise and set together */
export const degrees = (minute: number) => (minute - DAY / 2) / 4;

export function timeParts(minute: number) {
  const hour = Math.floor(minute / 60);
  return [`${hour % 12 || 12}:${String(minute % 60).padStart(2, "0")}`, hour < 12 ? "am" : "pm"];
}
export const timeText = (minute: number) => timeParts(minute).join(" ");

const live = () => Math.floor(Date.now() / 60_000 + IST) % DAY;

/* where the hand is drawn; it can sit between two minutes while it moves */
let hand: number | null = null;
let isPicked = false;
/* While the hand runs by itself the figures go in larger steps: the hand is smooth either way,
   and new figures on every frame are too much for a phone. */
const RUNNING = 30;
const SCROLLING = 15;
let grain = 0;
let glide = 0;
/* where a moving hand is going */
let goal: number | null = null;
let isChasing = false;
/* the part of the day before this one: its colour stays under the new one while that spreads */
let was: string | null = null;
let hasPlayed = false;
let timer: ReturnType<typeof setInterval> | undefined;
const listeners = new Set<() => void>();

const position = () => (hand ??= live());
const minuteShown = () => (grain ? wrap(Math.round(position() / grain) * grain) : isPicked ? wrap(Math.round(position() / STEP) * STEP) : Math.floor(position()));

function move(minute: number) {
  const before = partAt(minuteShown()).id;
  hand = wrap(minute);
  if (partAt(minuteShown()).id !== before) was = before;
  listeners.forEach((listener) => listener());
}

function stopGlide() {
  cancelAnimationFrame(glide);
  glide = 0;
  goal = null;
  isChasing = false;
  grain = 0;
}

/* the short way round, in step with the screen */
function glideTo(target: number) {
  stopGlide();
  const from = position();
  const distance = wrap(target - from + DAY / 2) - DAY / 2;
  if (!distance || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return move(target);
  goal = target;
  const length = 260 + (Math.abs(distance) / DAY) * 1100;
  let start = 0;
  const frame = (now: number) => {
    start ||= now;
    const t = Math.min(1, (now - start) / length);
    if (t === 1) {
      stopGlide();
      return move(target);
    }
    glide = requestAnimationFrame(frame);
    move(from + distance * (1 - (1 - t) ** 3));
  };
  glide = requestAnimationFrame(frame);
}

/* the hand is under a finger: go exactly where it is */
export function drag(minute: number) {
  stopGlide();
  isPicked = true;
  move(minute);
}
/* the finger lifts, or a tap asks for an hour */
export function settle(minute = position()) {
  isPicked = true;
  glideTo(wrap(Math.round(minute / STEP) * STEP));
}
/* arrow keys: from wherever the hand is or is going, on to a clean quarter of an hour */
export function step(minutes: number) {
  settle(Math.round(((goal ?? minuteShown()) + minutes) / 15) * 15);
}
/* The 24 hours page: the hand goes after the place the page is scrolled to and closes a sixth of
   the gap on every frame, so a coarse mouse wheel looks as smooth as a finger. */
export function scrub(minute: number) {
  isPicked = true;
  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return move(minute);
  const isGoing = glide && goal !== null && isChasing;
  if (!isGoing) stopGlide();
  goal = wrap(minute);
  if (isGoing) return;
  isChasing = true;
  grain = SCROLLING;
  const frame = () => {
    const distance = wrap(goal! - position() + DAY / 2) - DAY / 2;
    if (Math.abs(distance) < 0.5) {
      const end = goal!;
      stopGlide();
      return move(end);
    }
    glide = requestAnimationFrame(frame);
    move(position() + distance / 6);
  };
  glide = requestAnimationFrame(frame);
}
export function backToNow() {
  isPicked = false;
  glideTo(live());
}

/* Once a visit, a whole day goes round in three seconds and stops at the real time:
   the street changes, the shop does not close. A touch on the clock ends it. */
export function playDay() {
  if (hasPlayed || isPicked || glide || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
  hasPlayed = true;
  grain = RUNNING;
  let start = 0;
  const frame = (now: number) => {
    start ||= now;
    const t = Math.min(1, (now - start) / 3200);
    if (t === 1) {
      stopGlide();
      return move(live());
    }
    glide = requestAnimationFrame(frame);
    move(live() + DAY * (t < 0.5 ? 4 * t ** 3 : 1 - (2 - 2 * t) ** 3 / 2));
  };
  glide = requestAnimationFrame(frame);
}

function follow() {
  if (!isPicked && !glide && hand !== live()) move(live());
}

function subscribe(listener: () => void) {
  if (!listeners.size) {
    timer = setInterval(follow, 5000);
    document.addEventListener("visibilitychange", follow);
  }
  listeners.add(listener);
  return () => {
    listeners.delete(listener);
    if (listeners.size) return;
    clearInterval(timer);
    document.removeEventListener("visibilitychange", follow);
  };
}

/* These read the hour after hydration. The server cannot know the time, so it
   answers null, and the small scripts in now-script.tsx paint the first frame. */
export const usePart = () => useSyncExternalStore(subscribe, () => partAt(minuteShown()).id, () => null);
export const useMinute = () => useSyncExternalStore(subscribe, minuteShown, () => null);
export const useWas = () => useSyncExternalStore(subscribe, () => was, () => null);
export const usePicked = () => useSyncExternalStore(subscribe, () => isPicked, () => false);

/* Turns an element with the hour, frame by frame, without rendering React. */
export function useTurn(ref: RefObject<HTMLElement | null>) {
  useLayoutEffect(() => {
    const turn = () => ref.current?.style.setProperty("transform", `rotate(${degrees(position()).toFixed(2)}deg)`);
    turn();
    return subscribe(turn);
  }, [ref]);
}
