/* One file per restaurant: data/<slug>.ts, served at /sample/<slug>.
   Only name is required. Leave anything else out (or empty) and its section hides itself. */

export type Hours = { label: string; days: number[]; open?: string; close?: string; lastTable?: string };

export type Item = { id: string; name: string; cat?: string; note?: string; price?: number; img?: string };

export type Restaurant = {
  name: string;
  wordmark?: string;
  meta?: { title: string; description?: string };
  cuisine?: string;
  phone?: string;
  /* digits with country code. Without it there is no cart, ordering or table booking. */
  whatsapp?: string;
  /* true adds delivery to the order message and payment note */
  delivery?: boolean;
  address?: string[];
  /* days: 0 is Sunday. No times means closed. lastTable is the latest booking the planner offers. */
  hours?: Hours[];
  maxGuests?: number;
  reviewUrl?: string;
  /* where an empty order sends the guest. Defaults to the menu section of the same page. */
  menuHref?: string;

  categories?: { id: string; label: string }[];
  menu?: Item[];
  menuIntro?: string;
  /* dishes on the hero photos; id points into menu. `focus` keeps the subject in frame on tall screens. */
  hero?: { id: string; line?: string; img: string; focus?: string }[];
  /* shown with the dish photos, e.g. when they are stock photos */
  photoNote?: string;
  marquee?: string[];
  craft?: { title: string; img: string; alt: string; paragraphs: string[]; stats: { value: number; unit: string; label: string }[] };
  dough?: { title: string; itemId?: string; stages: { from: number; title: string; text: string }[] };
  sets?: { id: string; name: string; guests: string; items: [id: string, qty: number][] }[];
  gallery?: { title: string; photos: { img: string; caption: string; alt: string }[] };
  reviews?: { isSample: boolean; rating: string; quotes: { name: string; ordered: string; text: string }[] };
  faq?: { title: string; items: { q: string; a: string }[] };
  footerTitle?: string;
  footerNote?: string;
};
