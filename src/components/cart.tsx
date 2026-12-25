"use client";

import Image from "next/image";
import { AnimatePresence, motion } from "motion/react";
import { X } from "lucide-react";
import { BottomSheet } from "@astryxdesign/core/BottomSheet";
import { HStack, VStack } from "@astryxdesign/core/Stack";
import { inr, photo, whatsappUrl } from "@/lib/site";
import { Quantity } from "./quantity";
import { useStore } from "./providers";

export function Cart() {
  const { data, canOrder, lines, count, total, isCartOpen, setCartOpen } = useStore();
  if (!canOrder) return null;
  const sum = total === undefined ? "" : inr(total);
  const cost = (l: (typeof lines)[number]) => (l.price === undefined ? "" : inr(l.qty * l.price));

  const message = [
    `Hello ${data.name}, I would like to order:`,
    "",
    ...lines.map((l) => `${l.qty} x ${l.name}${cost(l) && ` (${cost(l)})`}`),
    ...(sum ? ["", `Total: ${sum}`] : []),
    "",
    "My name:",
    data.delivery ? "Table number or delivery address:" : "Table number:",
  ].join("\n");

  const items = count === 1 ? "1 item" : `${count} items`;

  return (
    <>
      <AnimatePresence>
        {count > 0 && !isCartOpen && (
          <motion.aside
            aria-label="Your order"
            className="fixed inset-x-0 bottom-0 z-30 flex justify-center px-4 pb-[max(12px,env(safe-area-inset-bottom))]"
            initial={{ y: "110%" }}
            animate={{ y: "0%" }}
            exit={{ y: "110%" }}
          >
            <button
              type="button"
              onClick={() => setCartOpen(true)}
              className="flex min-h-14 w-full max-w-md items-center justify-between gap-4 rounded-(--ne-radius) border border-ink/20 bg-card px-5 text-sm font-semibold text-ink transition-colors hover:border-brand"
            >
              <span>{items}</span>
              <span className="price text-base">{sum}</span>
              <span className="text-brand">View order</span>
            </button>
          </motion.aside>
        )}
      </AnimatePresence>

      <BottomSheet isOpen={isCartOpen} onOpenChange={setCartOpen} label="Your order">
        <VStack className="mx-auto w-full max-w-xl gap-4 pb-[env(safe-area-inset-bottom)] text-ink">
          <HStack align="center" justify="between">
            <h2 className="display text-3xl">Your order</h2>
            <button type="button" onClick={() => setCartOpen(false)} aria-label="Close order" className="grid size-11 place-items-center rounded-(--ne-radius) border border-hair transition-colors hover:border-ink/40">
              <X size={18} strokeWidth={1.5} aria-hidden />
            </button>
          </HStack>

          {count === 0 ? (
            <VStack align="start" className="gap-4 py-8">
              <p className="text-sm text-mute">Your order is empty</p>
              <a href={data.menuHref ?? "#menu"} onClick={() => setCartOpen(false)} className="flex min-h-12 items-center rounded-(--ne-radius) bg-ink px-6 text-sm font-semibold text-paper">
                Explore Menu
              </a>
            </VStack>
          ) : (
            <>
              <ul className="divide-y divide-hair border-y border-hair">
                {lines.map((l) => (
                  <li key={l.id} className="flex items-center gap-3 py-3">
                    {l.img && (
                      <span className="relative block size-14 shrink-0 overflow-hidden rounded-(--ne-radius) border border-hair">
                        <Image src={photo(l.img, 160)} alt="" fill sizes="56px" className="object-cover" />
                    </span>
                      )}
                    <VStack as="p" className="min-w-0 flex-1 gap-1">
                      <strong className="display text-base">{l.name}</strong>
                      <span className="price text-sm text-mute">{cost(l)}</span>
                    </VStack>
                    <Quantity id={l.id} name={l.name} />
                  </li>
                ))}
              </ul>
              <HStack align="center" justify="between">
                <span className="text-sm text-mute">{sum && "Total"}</span>
                <output className="price text-2xl">{sum}</output>
              </HStack>
              <a href={whatsappUrl(data.whatsapp!, message)} target="_blank" rel="noopener noreferrer" className="flex min-h-14 items-center justify-center rounded-(--ne-radius) bg-ink text-sm font-semibold text-paper transition-opacity hover:opacity-90">
                Order on WhatsApp
              </a>
              <p className="text-center text-xs text-mute">Sends your order to the restaurant. {data.delivery ? "Pay there or on delivery" : "Pay at the restaurant"}</p>
            </>
          )}
        </VStack>
      </BottomSheet>
    </>
  );
}
