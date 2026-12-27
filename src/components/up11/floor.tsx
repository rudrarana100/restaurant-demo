"use client";

import { useSearchParams } from "next/navigation";
import { Suspense, ViewTransition, startTransition, useLayoutEffect, useRef, useState } from "react";
import { Tab, TabList } from "@astryxdesign/core/TabList";
import data from "../../../data/up11";
import { SHOP } from "./links";
import { Product } from "./products";
import { products, shelves } from "./stock";

const { words } = data;
const { note } = data.shop;
const ALL = "all";
const PANEL = "up11-shelves";

/* The chosen shelf is also in the address (?show=sweets), so it can be linked to and sent.
   The page itself is built with every product on it; this reads the address once there is one. */
function ShelfInAddress({ onRead }: { onRead: (id: string) => void }) {
  const asked = useSearchParams().get("show");
  useLayoutEffect(() => onRead(shelves.find((shelf) => shelf.id === asked)?.id ?? ALL), [asked, onRead]);
  return null;
}

/* the line under the chosen shelf slides along to the next one */
function useUnderline(shown: string) {
  const bar = useRef<HTMLDivElement>(null);
  useLayoutEffect(() => {
    const place = () => {
      const tab = bar.current?.querySelector<HTMLElement>("[role=tab][aria-selected=true]");
      if (!tab) return;
      const from = bar.current!.getBoundingClientRect().left;
      const box = tab.getBoundingClientRect();
      bar.current!.style.setProperty("--x", `${box.left - from}px`);
      bar.current!.style.setProperty("--w", String(box.width / 100));
      tab.scrollIntoView({ block: "nearest", inline: "nearest" });
    };
    place();
    const resized = new ResizeObserver(place);
    resized.observe(bar.current!);
    return () => resized.disconnect();
  }, [shown]);
  return bar;
}

export function ShopFloor() {
  const [shown, setShown] = useState(ALL);
  const bar = useUnderline(shown);

  function show(id: string) {
    startTransition(() => setShown(id));
    window.history.replaceState(null, "", id === ALL ? SHOP : `${SHOP}?show=${id}`);
  }

  return (
    <section className="up-floor">
      <Suspense>
        <ShelfInAddress onRead={setShown} />
      </Suspense>
      <div className="up-tabs-bar">
        <div ref={bar} className="up-tabs-line">
          <TabList className="up-tabs" role="tablist" aria-label={data.shop.title} value={shown} onChange={show}>
            <Tab value={ALL} label={words.allShelves} panelId={PANEL} />
            {shelves.map((shelf) => (
              <Tab key={shelf.id} value={shelf.id} label={shelf.name} panelId={PANEL} />
            ))}
          </TabList>
        </div>
      </div>
      {note && <p className="up-note">{note}</p>}
      {/* keeps the products still while something beside them settles; they move only when they change */}
      <ViewTransition default="none">
        <ul id={PANEL} role="tabpanel" className="up-grid" aria-label={shelves.find((shelf) => shelf.id === shown)?.name ?? words.allShelves}>
          {products
            .filter((product) => shown === ALL || product.shelf === shown)
            .map((product, i) => (
              <ViewTransition key={product.href} enter="up-item" exit="up-item" update="up-item" default="none">
                <li>
                  <Product item={product} isFirst={i < 2} />
                </li>
              </ViewTransition>
            ))}
        </ul>
      </ViewTransition>
    </section>
  );
}
