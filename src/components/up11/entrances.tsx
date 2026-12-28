"use client";

import { useEffect, useRef } from "react";

/* Marks what has come into view, once. up11.css holds a [data-show] back only until it has
   [data-seen], and only where scripts run. It also stops the scenes nobody is looking at.
   It stands at the end of the page it looks after, so that page is ready before it starts. */
export function Entrances() {
  const end = useRef<HTMLSpanElement>(null);
  useEffect(() => {
    const page = end.current!.parentElement!;
    /* a photo keeps its wrapper on until it is there, so nobody unwraps an empty frame */
    const unwrap = async (element: HTMLElement) => {
      const photo = element.matches(".up-pic") && element.querySelector("img");
      if (photo && !photo.complete) await new Promise((done) => ["load", "error"].forEach((event) => photo.addEventListener(event, done, { once: true })));
      element.dataset.seen = "";
    };
    const arrive = new IntersectionObserver(
      (entries) =>
        entries.forEach(({ isIntersecting, target }) => {
          if (!isIntersecting) return;
          arrive.unobserve(target);
          unwrap(target as HTMLElement);
        }),
      { rootMargin: "0px -4% -12%" },
    );
    const rest = new IntersectionObserver((entries) => entries.forEach(({ isIntersecting, target }) => target.toggleAttribute("data-rest", !isIntersecting)));
    const watch = () => {
      page.querySelectorAll("[data-show]:not([data-seen])").forEach((element) => arrive.observe(element));
      page.querySelectorAll(".up-clock, .up-lights, .up-stage").forEach((element) => rest.observe(element));
    };
    watch();
    /* the photos further down, before anyone has scrolled to them */
    const ahead = setTimeout(() => page.querySelectorAll<HTMLImageElement>("img[loading=lazy]:not([data-sharp])").forEach((photo) => (photo.loading = "eager")), 2500);
    /* products come and go with the filter */
    const changes = new MutationObserver(watch);
    changes.observe(page, { childList: true, subtree: true });
    return () => {
      clearTimeout(ahead);
      arrive.disconnect();
      rest.disconnect();
      changes.disconnect();
    };
  }, []);
  return <span ref={end} hidden />;
}
