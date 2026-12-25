"use client";

import { HStack, VStack } from "@astryxdesign/core/Stack";
import data from "../../../data/chow-and-chew";
import { useStore } from "../providers";
import { TIMING } from "./day";
import { tel } from "./links";
import { SiteLink } from "./shell";
import { ORDER, PAGES, column, primary } from "./styles";
import { Name } from "./words";

const link = "flex min-h-11 w-fit min-w-11 items-center text-mute transition-colors hover:text-ink";

export function Footer({ canOrder = true }: { canOrder?: boolean }) {
  const { count } = useStore();
  return (
    /* room at the foot for the phone's action bar, and for the order bar above it */
    <footer data-tone="dark" className={`mt-auto border-t border-hair ${count > 0 ? "pb-40 md:pb-24" : "pb-16 md:pb-0"}`}>
      <VStack className={`${column} gap-14 pt-20 pb-10 lg:pt-28`}>
        <HStack wrap="wrap" align="center" justify="between" className="gap-x-10 gap-y-6">
          <p className="display type-2">{data.cuisine}</p>
          {canOrder && <SiteLink href={ORDER} label="Takeaway" className={primary}>Start an order</SiteLink>}
        </HStack>
        <HStack className="flex-col gap-8 border-t border-hair pt-8 text-sm sm:flex-row sm:justify-between">
          <address className="leading-relaxed not-italic">
            {data.address!.map((line) => <span key={line} className="block">{line}</span>)}
          </address>
          <VStack className="gap-0">
            <span className="leading-relaxed">{TIMING}</span>
            <a href={tel} className={`${link} tabular-nums`}>{data.phone}</a>
          </VStack>
          <HStack as="nav" aria-label="Footer" wrap="wrap" className="gap-x-6 sm:-mt-3 sm:max-w-64">
            {PAGES.map((p) => <SiteLink key={p.href} {...p} className={link}>{p.label}</SiteLink>)}
          </HStack>
        </HStack>
        <span className="name-close block"><Name /></span>
        <p className="max-w-[80ch] text-sm leading-relaxed text-mute">Sample website, not the shop&rsquo;s official site. {data.photoNote}.</p>
      </VStack>
    </footer>
  );
}
