"use client";

import Link from "next/link";
import { ViewTransition, useEffect, useRef, type RefObject } from "react";
import { Button } from "@astryxdesign/core/Button";
import data from "../../../data/up11";
import { DAY, backToNow, degrees, drag, partAt, playDay, settle, step, timeParts, timeText, useMinute, usePicked, useTurn } from "./hour";
import { HOME } from "./links";
import { TextNow } from "./now-script";
import { Window } from "./sky";

/* ---------- the ring, on a 400 by 400 board ---------- */

const point = (angle: number, radius: number) => {
  const a = (angle * Math.PI) / 180;
  return [200 + radius * Math.sin(a), 200 - radius * Math.cos(a)].map((n) => Number(n.toFixed(2)));
};

/* a long mark on the hour, short ones on the quarters */
const ticks = (from: number, isHour: boolean) =>
  Array.from({ length: 96 }, (_, quarter) => quarter)
    .filter((quarter) => (quarter % 4 === 0) === isHour && !(isHour && quarter % 12 === 0))
    .map((quarter) => `M${point(quarter * 3.75, from)}L${point(quarter * 3.75, 193)}`)
    .join("");

/* noon at the top, midnight at the foot */
const figures = [0, 3, 6, 9, 12, 15, 18, 21].map((hour) => {
  const text = String(hour % 12 || 12);
  const [x, y] = point(degrees(hour * 60), 181);
  return { hour, text, x: x - (text.length > 1 ? 9.6 : 5), y: y + 6.5 };
});

function Ring() {
  return (
    <svg className="up-ring" viewBox="0 0 400 400" aria-hidden>
      <path className="up-bezel" fillRule="evenodd" d="M0 200a200 200 0 1 0 400 0a200 200 0 1 0-400 0zM34 200a166 166 0 1 0 332 0a166 166 0 1 0-332 0z" />
      <path className="up-ticks" d={ticks(186, false)} />
      <path className="up-ticks up-ticks-hour" d={ticks(179, true)} />
      {figures.map((figure) => (
        <text key={figure.hour} className="up-figure" x={figure.x} y={figure.y}>
          {figure.text}
        </text>
      ))}
    </svg>
  );
}

const ray = (angle: number, radius: number) => {
  const [x, y] = point(angle, radius);
  return `${x} ${(y - 182).toFixed(2)}`;
};

/* a pointer, and on it the sun by day and the moon by night */
function Hand() {
  return (
    <svg viewBox="0 0 400 400" aria-hidden>
      <path className="up-point" d="M191 38h18l-9 20z" />
      <circle className="up-knob" cx="200" cy="18" r="25" />
      <g className="up-knob-sun">
        <circle cx="200" cy="18" r="8.500" />
        <path d={Array.from({ length: 8 }, (_, i) => i * 45).map((a) => `M${ray(a, 12)}L${ray(a, 16.5)}`).join("")} />
      </g>
      <path className="up-knob-moon" d="M204 6a12.500 12.500 0 1 0 8 20a11.500 11.500 0 0 1-8-20z" />
    </svg>
  );
}

/* The one thing carried from page to page. Both clocks have the same box and the small one is
   scaled down, so the browser moves it across with a transform and nothing else. */
const Carried = ({ children }: { children: React.ReactNode }) => (
  <ViewTransition name="up11-clock" share="up-carried" default="none">
    {children}
  </ViewTransition>
);

/* on its own, so that a new minute renders these few words and not the clock beside them */
function PocketTime() {
  const minute = useMinute();
  return (
    <span data-now="time" suppressHydrationWarning>
      {minute === null ? "24 hours" : timeText(minute)}
    </span>
  );
}

/* The same clock at pocket size, on top of every other page, and the way back to the big one.
   Beside it stands the time, or the words it is given. */
export function ClockLink({ children }: { children?: React.ReactNode }) {
  const hand = useRef<HTMLDivElement>(null);
  useTurn(hand);
  return (
    <Link href={HOME} className="up-pocket">
      <span className="up-pocket-clock">
        <Carried>
          <div className="up-clock">
            <Window />
            <Ring />
            <div ref={hand} className="up-hand">
              <Hand />
            </div>
          </div>
        </Carried>
      </span>
      <span>
        {children ?? (
          <>
            <PocketTime />
            <b>{data.words.shopOpen}</b>
          </>
        )}
        <span className="up-spoken">{data.words.changeHour}</span>
      </span>
      <TextNow />
    </Link>
  );
}

/* Only the knob takes the finger over from scrolling (touch-action in the CSS). */
function Grip({ face }: { face: RefObject<HTMLDivElement | null> }) {
  const minute = useMinute();
  const centre = useRef<Point | null>(null);
  const hasMoved = useRef(false);

  /* a short tick in the hand each time the sky changes, on phones that can */
  const part = minute === null ? null : partAt(minute).id;
  useEffect(() => {
    if (centre.current && hasMoved.current) navigator.vibrate?.(8);
  }, [part]);

  return (
    <div
      className="up-grip"
      role="slider"
      tabIndex={0}
      aria-label="Hour of the day"
      aria-valuemin={0}
      aria-valuemax={DAY - 1}
      aria-valuenow={minute ?? DAY / 2}
      aria-valuetext={minute === null ? undefined : `${timeText(minute)}, ${partAt(minute).name.toLowerCase()}. ${data.words.shopOpen}`}
      onPointerDown={(event) => {
        if (event.button) return;
        event.currentTarget.setPointerCapture(event.pointerId);
        centre.current = middle(face.current!);
        hasMoved.current = false;
      }}
      onPointerMove={(event) => {
        if (!centre.current) return;
        hasMoved.current = true;
        drag(minuteAt(event, centre.current));
      }}
      onLostPointerCapture={() => {
        centre.current = null;
        if (hasMoved.current) settle();
      }}
      onKeyDown={(event) => {
        if (event.altKey || event.ctrlKey || event.metaKey) return;
        const minutes = KEYS[event.key];
        if (minutes) step(minutes);
        else if (event.key === "Home") settle(0);
        else if (event.key === "End") settle(DAY - 15);
        else return;
        event.preventDefault();
      }}
    />
  );
}

const KEYS: Record<string, number> = { ArrowRight: 15, ArrowUp: 15, ArrowLeft: -15, ArrowDown: -15, PageUp: 60, PageDown: -60 };

type Point = { x: number; y: number };
const middle = (element: HTMLElement): Point => {
  const box = element.getBoundingClientRect();
  return { x: box.left + box.width / 2, y: box.top + box.height / 2 };
};
/* a finger can leave the clock: only its angle from the middle counts */
const minuteAt = (event: { clientX: number; clientY: number }, centre: Point) =>
  (Math.atan2(event.clientX - centre.x, centre.y - event.clientY) * 720) / Math.PI + DAY / 2;

export function Clock() {
  const face = useRef<HTMLDivElement>(null);
  const hand = useRef<HTMLDivElement>(null);
  useTurn(hand);

  useEffect(() => {
    const wait = setTimeout(playDay, 500);
    return () => clearTimeout(wait);
  }, []);

  return (
    <Carried>
      <div
        ref={face}
        className="up-clock"
        /* a tap on the face sets the hour; a swipe that starts there still scrolls the page */
        onClick={(event) => {
          if (!(event.target as Element).closest(".up-grip")) settle(minuteAt(event, middle(event.currentTarget)));
        }}
      >
        <Window isLively />
        <Ring />
        <div ref={hand} className="up-hand">
          <Hand />
          <Grip face={face} />
        </div>
      </div>
    </Carried>
  );
}

/* One figure of the time. The figure itself stands in the line and gives it its width; the strip
   of ten over it rolls to the same figure. */
const Roll = ({ digit }: { digit: number }) => (
  <span className="up-roll" style={{ "--digit": digit } as React.CSSProperties}>
    <span>{digit}</span>
    <span className="up-strip">
      {Array.from({ length: 10 }, (_, n) => (
        <span key={n}>{n}</span>
      ))}
    </span>
  </span>
);

const Figures = ({ clock }: { clock: string }) =>
  [...clock].map((c, i) => (c === ":" ? <span key={i - clock.length}>:</span> : <Roll key={i - clock.length} digit={Number(c)} />));

/* the time in the same large figures, for the page that runs through the day */
export function RunningTime() {
  const [clock, half] = timeParts(useMinute() ?? 0);
  return (
    <p className="up-time" aria-hidden>
      <span>
        <Figures clock={clock} />
      </span>
      <small>{half}</small>
    </p>
  );
}

/* the headline: the time on the clock, and what never changes */
export function Headline() {
  const minute = useMinute();
  const [clock, half] = minute === null ? ["24", "hours"] : timeParts(minute);
  return (
    <h1 className="up-headline">
      <span className="up-spoken">{minute === null ? "" : timeText(minute)}. </span>
      <span className="up-time" aria-hidden={minute === null ? undefined : true}>
        <span data-now="clock" suppressHydrationWarning>
          {minute === null ? clock : <Figures clock={clock} />}
        </span>
        <small data-now="half" suppressHydrationWarning>
          {half}
        </small>
        <TextNow />
      </span>
      <span className="up-open">
        <span>{data.home.headline}</span>
      </span>
    </h1>
  );
}

/* what the dial is for, and once it is turned the way back to the real hour */
export function Hint() {
  const isPicked = usePicked();
  if (!isPicked) return <p className="up-hint">{data.home.hint}</p>;
  return (
    <p className="up-hint">
      <Button
        label={data.words.backToNow}
        variant="ghost"
        size="sm"
        className="up-now"
        onClick={() => {
          backToNow();
          /* this button is about to go, so the keyboard moves on to the clock */
          document.querySelector<HTMLElement>(".up-grip")?.focus({ preventScroll: true });
        }}
      />
    </p>
  );
}
