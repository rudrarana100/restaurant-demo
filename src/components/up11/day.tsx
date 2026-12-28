"use client";

import { useEffect, useRef } from "react";
import data from "../../../data/up11";
import { ClockLink, RunningTime } from "./clock";
import { DAY, backToNow, scrub } from "./hour";
import { Scene } from "./sky";

/* The day on this page starts at five in the morning and ends a day later. */
const START = 5 * 60;
/* The page change comes first and the clock starts after it, so a phone does one thing at a time. */
const TURN = 420;
let leaving: ReturnType<typeof setTimeout> | undefined;

/* The street stands still behind the page and the page is the clock: each card carries an hour
   in data-at, and when it is in the middle of the screen it is that hour outside. The page
   scrolls as any other; this only reads where it is. */
export function DayScroll({ children }: { children: React.ReactNode }) {
  const section = useRef<HTMLElement>(null);

  useEffect(() => {
    const page = section.current!;
    const isCalm = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const time = page.querySelector<HTMLElement>(".up-stage .up-time")!;
    let stops: { y: number; minute: number; half: number }[] = [];
    /* the running time stands still on the screen, so where it is only changes with its size */
    let timeBox = { top: 0, bottom: 0 };
    let screen = 0;
    let isBeside = false;
    let isReady = false;
    clearTimeout(leaving);

    const measure = () => {
      const middle = (card: HTMLElement) => {
        const box = card.getBoundingClientRect();
        return box.top + window.scrollY + box.height / 2 - window.innerHeight / 2;
      };
      stops = [
        { y: 0, minute: START, half: -Infinity },
        ...[...page.querySelectorAll<HTMLElement>("[data-at]")].map((card) => {
          const minute = Number(card.dataset.at);
          return { y: middle(card), half: card.offsetHeight / 2, minute: minute < START || (minute === START && card.dataset.last === "") ? minute + DAY : minute };
        }),
      ];
      /* on a wide screen the cards go by on the right and never reach it */
      const box = time.getBoundingClientRect();
      const stage = page.querySelector(".up-stage")!.getBoundingClientRect();
      timeBox = { top: box.top - stage.top, bottom: box.bottom - stage.top };
      screen = window.innerHeight;
      isBeside = page.querySelector<HTMLElement>("[data-at]")!.getBoundingClientRect().left > box.right;
    };
    const read = () => {
      /* the page is on its way out and no longer shown */
      if (timeBox.bottom === timeBox.top) return;
      const y = window.scrollY;
      page.toggleAttribute("data-started", y > screen * 0.22);
      page.toggleAttribute(
        "data-covered",
        !isBeside &&
          stops.some((stop) => {
            const centre = stop.y - y + screen / 2;
            return centre - stop.half < timeBox.bottom && centre + stop.half > timeBox.top;
          }),
      );
      if (!isReady) return;
      const after = stops.findIndex((stop) => stop.y > y);
      if (after < 1) return scrub(after ? stops[stops.length - 1].minute : START);
      const [a, b] = [stops[after - 1], stops[after]];
      const part = (y - a.y) / (b.y - a.y);
      /* with little motion asked for, the hour changes once per card */
      scrub(a.minute + (b.minute - a.minute) * (isCalm ? Math.round(part) : part));
    };

    const resized = new ResizeObserver(() => {
      measure();
      read();
    });
    resized.observe(page);
    /* a browser tells of a scroll once a frame, before anything on the page has moved: the one moment
       when reading the place costs nothing */
    window.addEventListener("scroll", read, { passive: true });
    const starting = setTimeout(
      () => {
        isReady = true;
        measure();
        read();
      },
      isCalm ? 0 : TURN,
    );
    return () => {
      clearTimeout(starting);
      resized.disconnect();
      window.removeEventListener("scroll", read);
      leaving = setTimeout(backToNow, isCalm ? 0 : TURN);
    };
  }, []);

  return (
    <section ref={section} className="up-day">
      <div className="up-stage">
        <Scene />
        <div className="up-stage-top">
          <RunningTime />
          <ClockLink>
            <span className="up-stage-words">
              <span>{data.hours.line}</span>
              <b>{data.words.shopOpen}</b>
            </span>
          </ClockLink>
        </div>
      </div>
      <div className="up-day-flow">{children}</div>
    </section>
  );
}
