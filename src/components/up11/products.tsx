"use client";

import Link from "next/link";
import { takeOff } from "./flight";
import { Picture } from "./picture";
import type { Item } from "./stock";

/* one product: its photo, its name, its price or the place for it. All of it opens its page. */
export function Product({ item, isFirst }: { item: Item; isFirst?: boolean }) {
  return (
    <Link href={item.href} prefetch className="up-product" onClick={(event) => takeOff(event.currentTarget)}>
      <Picture photo={item.photo} alt="" wrap={item.wrap} isFirst={isFirst} />
      <span className="up-product-name">{item.name}</span>
      <span className="up-price">{item.price}</span>
    </Link>
  );
}

/* a few of them side by side, moved with a finger */
export const Rail = ({ items }: { items: Item[] }) => (
  <ul className="up-rail">
    {items.map((item) => (
      <li key={item.href}>
        <Product item={item} />
      </li>
    ))}
  </ul>
);

/* a whole shelf on the home page */
export function Tray({ shelf, wrap, children }: { shelf: { href: string; photo: string; tone: string }; wrap: number; children: React.ReactNode }) {
  return (
    <Link className="up-tray up-tone" data-tone={shelf.tone} href={shelf.href} prefetch onClick={(event) => takeOff(event.currentTarget)}>
      <Picture photo={shelf.photo} alt="" wrap={wrap} isBig />
      <div className="up-tray-words">{children}</div>
    </Link>
  );
}

/* the way on, at the foot of a shelf or product page */
export function Next({ label, to, tone }: { label: string; to: { href: string; name: string; photo: string; wrap?: number }; tone: string }) {
  return (
    <Link className="up-next up-tone" data-tone={tone} href={to.href} prefetch onClick={(event) => takeOff(event.currentTarget)}>
      <span>
        <span className="up-next-label">{label}</span>
        <span className="up-next-name">{to.name}</span>
      </span>
      <Picture photo={to.photo} alt="" wrap={to.wrap} />
    </Link>
  );
}
