"use client";

import { useEffect, useLayoutEffect, useRef, type RefObject } from "react";
import { land, takeOff } from "./flight";
import { HOME } from "./links";

/* From one page to the next. The pages themselves change in page.tsx; this looks after what
   goes with them: the photo that flies, the place a page was scrolled to, and the back button. */

/* how far down each page was left, by its place in the browser's history */
const places = new Map<string, number>();
const entry = () => (window as { navigation?: { currentEntry?: { key: string } } }).navigation?.currentEntry?.key ?? window.location.href;
/* now-script.tsx calls this one: a browser asks the listeners on a window in the order they were
   added, and the router adds its own before any component can */
const line = () => window as { up11Turn?: (event: PopStateEvent) => void };
let isTurning = false;
let isBack = false;

export function useTurning(pathname: string, top: RefObject<HTMLElement | null>) {
  const shown = useRef(pathname);

  /* The header is carried on its own only while it can be seen. Scrolled away, it goes with
     its page. */
  const noteTop = () => top.current?.toggleAttribute("data-away", window.scrollY > top.current.offsetHeight);

  useLayoutEffect(() => {
    if (shown.current === pathname) return;
    shown.current = pathname;
    if (isBack) window.scrollTo({ top: places.get(entry()) ?? 0, behavior: "instant" });
    isBack = false;
    isTurning = false;
    noteTop();
    land();
  });

  useEffect(() => {
    let passed: Event | null = null;
    let here = entry();
    let resting: ReturnType<typeof setTimeout> | undefined;
    const note = () => {
      clearTimeout(resting);
      resting = undefined;
      if (isTurning) return;
      here = entry();
      places.set(here, window.scrollY);
      noteTop();
    };
    /* Asking how far down the page is makes the browser lay it out there and then, so it is asked
       once the scrolling rests, or just before a tap or the back button takes the page away. */
    const scrolled = () => {
      clearTimeout(resting);
      resting = setTimeout(note, 120);
    };
    const tapped = () => {
      if (resting) note();
    };
    /* React changes the page at once, with no transition, when it is the browser's own event
       that asks for it, because the browser wants to scroll. So the scrolling is done here and
       the event is handed on a moment later: then going back looks like going forward. */
    const pressed = (event: PopStateEvent) => {
      if (event === passed) return;
      const { pathname: to } = window.location;
      const isOurs = to === HOME || to.startsWith(`${HOME}/`);
      if (!isOurs || !event.state?.__NA) return;
      if (to === shown.current) {
        isTurning = isBack = false;
        return window.scrollTo({ top: places.get(entry()) ?? 0, behavior: "instant" });
      }
      if (resting) {
        clearTimeout(resting);
        resting = undefined;
        places.set(here, window.scrollY);
        noteTop();
      }
      isTurning = isBack = true;
      /* a swipe that the phone has already animated itself, or no wish for motion */
      if ((event as { hasUAVisualTransition?: boolean }).hasUAVisualTransition || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
      event.stopImmediatePropagation();
      takeOff();
      setTimeout(() => window.dispatchEvent((passed = new PopStateEvent("popstate", { state: window.history.state }))));
    };
    /* a reload is the browser's to scroll */
    const leave = () => (window.history.scrollRestoration = "auto");
    const arrive = () => (window.history.scrollRestoration = "manual");

    arrive();
    note();
    window.addEventListener("scroll", scrolled, { passive: true });
    window.addEventListener("click", tapped, true);
    line().up11Turn = pressed;
    /* and behind the router, for a visitor who came from another page of this project: that small
       script has not run then, the page has already changed and only the place is left to find */
    window.addEventListener("popstate", pressed);
    window.addEventListener("pagehide", leave);
    window.addEventListener("pageshow", arrive);
    return () => {
      leave();
      clearTimeout(resting);
      window.removeEventListener("scroll", scrolled);
      window.removeEventListener("click", tapped, true);
      delete line().up11Turn;
      window.removeEventListener("popstate", pressed);
      window.removeEventListener("pagehide", leave);
      window.removeEventListener("pageshow", arrive);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps -- noteTop only reads a ref
  }, []);
}
