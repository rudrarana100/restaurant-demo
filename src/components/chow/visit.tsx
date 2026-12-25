"use client";

import { useState } from "react";
import { motion } from "motion/react";
import { HStack, VStack } from "@astryxdesign/core/Stack";
import { openStatus, useMinute } from "@/lib/hours";
import { transition } from "@/lib/motion";
import data, { addressLine, scenes, services } from "../../../data/chow-and-chew";
import { Reserve } from "./booking";
import { CLOSES, OPENS } from "./day";
import { directions, map, tel } from "./links";
import { Opening } from "./scene";
import { column, frame, primary, quiet } from "./styles";
import { Words } from "./words";

/* The opening day as one line, with the present minute on it. India time. */
function Today() {
  const minute = useMinute();
  const status = minute === null ? null : openStatus(data.hours!, minute);
  const now = minute === null ? 0 : ((minute + 330) % 1440) / 60;
  const share = Math.max(0, Math.min(1, (now - OPENS) / (CLOSES - OPENS)));
  return (
    <VStack className="gap-3">
      <p className="display type-3 min-h-8">{status && (status.isOpen ? "Open now, until 11 PM" : "Closed now, opens at 1 PM")}</p>
      <span aria-hidden className="relative block h-px bg-hair">
        <motion.span className="absolute inset-0 block origin-left bg-brand" initial={false} animate={{ scaleX: status?.isOpen ? share : 0 }} transition={transition.slow} />
      </span>
      <HStack justify="between" className="text-sm text-mute">
        <span>1 PM</span>
        <span>11 PM, every day</span>
      </HStack>
    </VStack>
  );
}

export function Visit() {
  const [isCopied, setCopied] = useState(false);
  const copy = async () => {
    try {
      await navigator.clipboard.writeText(addressLine);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopied(false);
    }
  };
  return (
    <>
      <Opening id="visit-title" img={scenes.kitchen} title="Opposite Baliakheri Block">
        <VStack className="w-full max-w-md"><Today /></VStack>
        <HStack wrap="wrap" align="center" className="gap-x-7 gap-y-2">
          <a href={directions} target="_blank" rel="noopener noreferrer" className={primary}>Directions</a>
          <a href={tel} className={quiet}>Call the shop</a>
          <button type="button" onClick={copy} className={quiet}><span aria-live="polite">{isCopied ? "Address copied" : "Copy the address"}</span></button>
        </HStack>
      </Opening>
      <section aria-labelledby="map-title" data-tone="cream">
        <VStack className={`${column} pt-20 lg:pt-28`}>
          <span className="grid grid-cols-[minmax(0,1fr)] gap-8 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] lg:gap-16">
            <VStack className="gap-4">
              <h2 id="map-title" className="display type-2"><Words>Find the shop</Words></h2>
              <address className="text-base leading-relaxed text-mute not-italic">
                {data.address!.map((line) => <span key={line} className="block">{line}</span>)}
              </address>
            </VStack>
            <iframe title="Map showing Chow&Chew" src={map} loading="lazy" referrerPolicy="no-referrer-when-downgrade" className={`${frame} aspect-4/3 w-full border-0`} />
          </span>
        </VStack>
      </section>
      <Reserve id="book" img={scenes.bowls} alt="Bowls of noodles">
        <ul className="border-t border-hair">
          {services.map((s) => <li key={s} className="border-b border-hair py-4 text-base">{s}</li>)}
        </ul>
      </Reserve>
    </>
  );
}
