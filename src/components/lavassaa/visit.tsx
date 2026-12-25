"use client";

import { useState } from "react";
import { motion } from "motion/react";
import { HStack, VStack } from "@astryxdesign/core/Stack";
import { openStatus, useMinute } from "@/lib/hours";
import { transition } from "@/lib/motion";
import data, { plusCode, scenes, services } from "../../../data/lavassaa";
import { Reserve } from "./booking";
import { tel } from "./footer";
import { Opening } from "./scene";
import { primary, quiet } from "./styles";

const directions = `https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent(plusCode)}`;

/* The opening day as one line, with the present minute on it. India time. */
function Today() {
  const minute = useMinute();
  const status = minute === null ? null : openStatus(data.hours!, minute);
  const now = minute === null ? 0 : ((minute + 330) % 1440) / 60;
  const share = Math.max(0, Math.min(1, (now - 11) / 13));
  return (
    <VStack className="gap-3">
      <p className="display type-3 min-h-8">{status?.label.replace("00:00", "midnight").replace("11:00", "11 am")}</p>
      <span aria-hidden className="relative block h-px bg-hair">
        <motion.span className="absolute inset-0 block origin-left bg-brand" initial={false} animate={{ scaleX: status?.isOpen ? share : 0 }} transition={transition.slow} />
      </span>
      <HStack justify="between" className="text-sm text-mute">
        <span>11 am</span>
        <span>Midnight, every day</span>
      </HStack>
    </VStack>
  );
}

export function Visit() {
  const [isCopied, setCopied] = useState(false);
  const copy = async () => {
    try {
      await navigator.clipboard.writeText(plusCode);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopied(false);
    }
  };
  return (
    <>
      <Opening id="visit-title" img={scenes.candle} focus="object-[85%_center] lg:object-center" title="Find us near Hasanpur Chowk">
        <VStack className="w-full max-w-md"><Today /></VStack>
        <HStack wrap="wrap" align="center" className="gap-x-7 gap-y-2">
          <a href={directions} target="_blank" rel="noopener noreferrer" className={primary}>Get directions</a>
          <a href={tel} className={quiet}>Call us</a>
          <button type="button" onClick={copy} className={quiet}><span aria-live="polite">{isCopied ? "Map code copied" : "Copy map code"}</span></button>
        </HStack>
      </Opening>
      <Reserve id="book" img={scenes.dinner} alt="A table laid for dinner, lit by a small lamp">
        <ul className="border-t border-hair">
          {services.map((s) => <li key={s} className="border-b border-hair py-4 text-base">{s}</li>)}
        </ul>
      </Reserve>
    </>
  );
}
