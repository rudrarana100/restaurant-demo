"use client";

import { HStack, VStack } from "@astryxdesign/core/Stack";
import { useStore } from "../providers";
import data, { credits } from "../../../data/lavassaa";
import { SiteLink } from "./shell";
import { BOOK, PAGES, column, primary } from "./styles";
import { Name } from "./words";

export const tel = `tel:${data.phone!.replaceAll(" ", "")}`;
const link = "flex min-h-11 w-fit min-w-11 items-center text-mute transition-colors hover:text-ink";

export function Footer({ canBook = true }: { canBook?: boolean }) {
  const { count } = useStore();
  return (
    <footer data-tone="dark" className={`mt-auto border-t border-hair ${count > 0 ? "pb-24" : ""}`}>
      <VStack className={`${column} gap-14 pt-20 pb-10 lg:pt-28`}>
        <HStack wrap="wrap" align="center" justify="between" className="gap-x-10 gap-y-6">
          <span lang="hi" className="deva text-3xl text-brand lg:text-4xl">लवासा</span>
          {canBook && <SiteLink href={BOOK} label="Visit" className={primary}>Book a table</SiteLink>}
        </HStack>
        <HStack className="flex-col gap-8 border-t border-hair pt-8 text-sm sm:flex-row sm:justify-between">
          <address className="leading-relaxed not-italic">
            {data.address!.map((line) => <span key={line} className="block">{line}</span>)}
          </address>
          <VStack className="gap-0">
            <span className="leading-relaxed">Every day, 11 am to midnight</span>
            <a href={tel} className={`${link} tabular-nums`}>{data.phone}</a>
          </VStack>
          <HStack as="nav" aria-label="Footer" wrap="wrap" className="gap-x-6 sm:-mt-3 sm:max-w-64">
            {PAGES.map((p) => <SiteLink key={p.href} {...p} className={link}>{p.label}</SiteLink>)}
          </HStack>
        </HStack>
        <span className="name-close block"><Name /></span>
        <p data-credits className="max-w-[80ch] text-sm leading-relaxed text-mute">
          Sample site, not the restaurant&apos;s own. {data.photoNote}. Photographs: Unsplash
          {credits.map((c) => (
            <span key={c.name}>
              , <a href={c.href} target="_blank" rel="noopener noreferrer" className="underline underline-offset-4 hover:text-ink">{c.name}</a> ({c.licence})
            </span>
          ))}
        </p>
      </VStack>
    </footer>
  );
}
