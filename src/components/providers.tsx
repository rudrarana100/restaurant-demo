"use client";

import { createContext, useContext, useState } from "react";
import { Theme, defineTheme } from "@astryxdesign/core/theme";
import { MotionConfig } from "motion/react";
import type { Item, Restaurant } from "../../data/types";
import { transition } from "@/lib/motion";

const noirEmber = defineTheme({
  name: "restaurant",
  tokens: {
    "--color-background-body": "var(--ne-bg)",
    "--color-background-surface": "var(--ne-card)",
    "--color-background-card": "var(--ne-card)",
    "--color-background-popover": "var(--ne-card)",
    "--color-text-primary": "var(--ne-ink)",
    "--color-text-secondary": "var(--ne-mute)",
    "--color-accent": "var(--ne-brand)",
    "--color-border": "var(--ne-hair)",
    "--font-family-body": "var(--font-jakarta), sans-serif",
    "--font-family-heading": "var(--font-outfit), sans-serif",
    "--ease-standard": "var(--ne-ease)",
    "--ease-entrance": "var(--ne-ease)",
    "--ease-move": "var(--ne-ease)",
    "--ease-exit": "var(--ne-ease)",
  },
});

export const MAX_QTY = 20;

type Store = {
  data: Restaurant;
  /* ordering needs a WhatsApp number and a menu */
  canOrder: boolean;
  quantities: Record<string, number>;
  change: (id: string, delta: number) => void;
  lines: (Item & { qty: number })[];
  count: number;
  /* undefined when a line has no price */
  total?: number;
  isCartOpen: boolean;
  setCartOpen: (open: boolean) => void;
};

const Ctx = createContext<Store | null>(null);
export const useStore = () => useContext(Ctx)!;

export function Providers({ children }: { children: React.ReactNode }) {
  return (
    <Theme theme={noirEmber} mode="dark">
      <MotionConfig reducedMotion="user" transition={transition.base}>
        {children}
      </MotionConfig>
    </Theme>
  );
}

export function StoreProvider({ data, children }: { data: Restaurant; children: React.ReactNode }) {
  const menu = data.menu ?? [];
  const canOrder = Boolean(data.whatsapp) && menu.length > 0;
  const [quantities, setQuantities] = useState<Record<string, number>>({});
  const [isCartOpen, setCartOpen] = useState(false);

  const change = (id: string, delta: number) =>
    setQuantities((current) => ({
      ...current,
      [id]: Math.max(0, Math.min(MAX_QTY, (current[id] ?? 0) + delta)),
    }));

  const lines = menu.filter((m) => quantities[m.id]).map((m) => ({ ...m, qty: quantities[m.id] }));
  const count = lines.reduce((n, l) => n + l.qty, 0);
  const total = lines.every((l) => l.price !== undefined) ? lines.reduce((n, l) => n + l.qty * l.price!, 0) : undefined;

  return (
    <Ctx.Provider value={{ data, canOrder, quantities, change, lines, count, total, isCartOpen, setCartOpen }}>
      {children}
    </Ctx.Provider>
  );
}
