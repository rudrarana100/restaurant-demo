/* One motion language: a single editorial curve and three durations (seconds).
   globals.css and providers.tsx mirror these for CSS and Astryx. */
export const EASE = [0.22, 1, 0.36, 1] as const;

export const DURATION = { fast: 0.25, base: 0.5, slow: 0.9 } as const;

export const transition = {
  fast: { duration: DURATION.fast, ease: EASE },
  base: { duration: DURATION.base, ease: EASE },
  slow: { duration: DURATION.slow, ease: EASE },
} as const;

/* Spread onto any motion element that should rise into view once. */
export const reveal = {
  initial: { opacity: 0, y: 24 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, amount: 0.15 },
  transition: transition.slow,
} as const;

/* How long each hero dish holds before the next one. */
export const HERO_HOLD_SECONDS = 7;
