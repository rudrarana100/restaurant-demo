export const HOME = "/sample/lavassaa";
export const PAGES = [
  { href: `${HOME}/menu`, label: "Menu" },
  { href: `${HOME}/takeaway`, label: "Takeaway" },
  { href: `${HOME}/celebrate`, label: "Celebrate" },
  { href: `${HOME}/gallery`, label: "Gallery" },
  { href: `${HOME}/guests`, label: "Guests" },
  { href: `${HOME}/visit`, label: "Visit" },
];
/* the booking form is at the foot of the home page and on the visit page */
export const BOOK = `${HOME}/visit#book`;

/* the page column */
export const column = "mx-auto w-full max-w-6xl px-5 sm:px-8";
/* the space above and below every section */
export const band = "py-20 lg:py-28";

/* The one filled button of the site, compact everywhere, and its quiet partner. */
export const primary =
  "fill inline-flex min-h-11 w-fit items-center justify-center whitespace-nowrap rounded-(--ne-radius) px-6 text-sm font-semibold transition-opacity hover:opacity-85 active:opacity-70";
export const quiet =
  "flex min-h-11 min-w-12 w-fit items-center whitespace-nowrap text-sm font-medium text-ink underline decoration-hair underline-offset-8 transition-colors hover:decoration-brand";
/* every photograph sits in this frame */
export const frame = "photo-in relative block overflow-hidden rounded-(--ne-radius) bg-card";
