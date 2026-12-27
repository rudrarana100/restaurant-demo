import data from "../../../data/up11";
import { SHOP } from "./links";

/* The shelves and products of data/up11.ts with an address and a colour of their own. */

/* flat grounds a shelf or a card can stand on; up11.css knows them as data-tone */
const TONES = ["red", "ink", "amber", "wine"] as const;

/* "Tea leaves" lives at tea-leaves. A second one of the same name gets a number. */
function slugs(names: string[]) {
  const seen = new Map<string, number>();
  return names.map((name) => {
    const slug = name.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "") || "product";
    const count = (seen.get(slug) ?? 0) + 1;
    seen.set(slug, count);
    return count > 1 ? `${slug}-${count}` : slug;
  });
}

let wrap = 0;
export const shelves = data.shop.shelves.map((shelf, i) => {
  const names = slugs(shelf.products.map((product) => product.name));
  return {
    id: shelf.id,
    name: shelf.name,
    photo: shelf.photo,
    href: `${SHOP}/${shelf.id}`,
    tone: TONES[i % TONES.length],
    products: shelf.products.map((product, n) => ({
      slug: names[n],
      name: product.name || data.words.productName,
      price: product.price || data.words.price,
      photo: product.photo,
      isOnHome: "onHome" in product && !!product.onHome,
      shelf: shelf.id,
      href: `${SHOP}/${shelf.id}/${names[n]}`,
      /* its wrapper keeps its colours wherever it is shown */
      wrap: wrap++,
    })),
  };
});
export type Item = (typeof shelves)[number]["products"][number];
export const products = shelves.flatMap((shelf) => shelf.products);

/* the cards of the 24 hours page, from the morning on */
const CARD_TONES = ["paper", "red", "ink", "paper", "amber", "wine"];
export const cards = data.hours.list.map(({ hour, title, products: names }, i) => ({
  id: `at-${hour}`,
  minute: hour * 60,
  time: `${hour % 12 || 12}:00 ${hour < 12 ? "am" : "pm"}`,
  title,
  tone: CARD_TONES[i % CARD_TONES.length],
  items: names.flatMap((name) => products.find((product) => product.name === name) ?? []),
}));

/* the one after this, and after the last the first */
export const after = <T,>(list: T[], item: T) => list[(list.indexOf(item) + 1) % list.length];
