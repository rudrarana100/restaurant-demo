"use client";

import { useId, useState } from "react";
import { inr } from "@/lib/site";
import type { ChowDish } from "../../../data/chow-and-chew";
import { Quantity } from "../quantity";
import { useStore } from "../providers";

/* The dish's price, or its two prices to choose between, and one order control for the chosen one.
   Side by side where there is room, stacked in a narrow card. */
export function Sizes({ dish, className = "" }: { dish: ChowDish; className?: string }) {
  const { quantities } = useStore();
  const group = useId();
  const [picked, setPicked] = useState("");
  const { sizes } = dish;
  const size = sizes.find((s) => s.id === picked) ?? sizes.find((s) => quantities[s.id]) ?? sizes[0];
  return (
    <span className={`sizes block ${className}`}>
      <span className="sizes-row">
        {sizes.length === 1 ? (
          <span className="flex min-h-11 items-center tabular-nums">{inr(size.price)}</span>
        ) : (
          <span role="radiogroup" aria-label={`${dish.name}, price`} className="-ml-1 flex items-center tabular-nums">
            {sizes.map((s, i) => (
              <span key={s.id} className="flex items-center">
                {i > 0 && <span aria-hidden className="text-mute">/</span>}
                <label className={`relative flex min-h-11 min-w-11 cursor-pointer items-center justify-center rounded-(--ne-radius) px-1 underline underline-offset-8 transition-colors has-focus-visible:outline-2 has-focus-visible:outline-brand ${s === size ? "text-ink decoration-brand" : "text-mute decoration-transparent hover:text-ink"}`}>
                  <input type="radio" name={group} className="sr-only" checked={s === size} onChange={() => setPicked(s.id)} />
                  {inr(s.price)}
                </label>
              </span>
            ))}
          </span>
        )}
        <Quantity key={size.id} id={size.id} name={size.name} />
      </span>
    </span>
  );
}
