"use client";

import { motion } from "motion/react";
import { HStack, VStack } from "@astryxdesign/core/Stack";
import { transition } from "@/lib/motion";
import data, { google } from "../../../data/lavassaa";
import { band, column, quiet } from "./styles";
import { Lit, Words } from "./words";

/* Two evenings, set like pages of a magazine, and room for the reader's own. */
export function Quotes() {
  return (
    <section aria-labelledby="quotes-title" data-tone="dark">
      <VStack className={`${column} ${band} gap-10 lg:gap-14`}>
        <h2 id="quotes-title" className="display type-2"><Words>Two anniversaries</Words></h2>
        <span className="grid grid-cols-[minmax(0,1fr)] gap-12 lg:grid-cols-[minmax(0,7fr)_minmax(0,5fr)] lg:gap-16">
          {google.quotes.map((q) => (
            <figure key={q.when} className="flex flex-col justify-between gap-8 border-t border-hair pt-8">
              <blockquote className="quote display type-2"><Lit>{`“${q.text}”`}</Lit></blockquote>
              <figcaption className="text-sm leading-relaxed">
                {q.when}
                <span className="block text-mute">Google review</span>
              </figcaption>
            </figure>
          ))}
        </span>
        <HStack wrap="wrap" align="center" justify="between" className="gap-x-8 gap-y-2 border-t border-hair pt-8">
          <p className="display type-3">Your evening goes here</p>
          <a href={data.reviewUrl} target="_blank" rel="noopener noreferrer" className={quiet}>Write a review on Google</a>
        </HStack>
      </VStack>
    </section>
  );
}

const most = google.phrases[0].count;

/* Real counts, drawn to one scale. */
export function Phrases() {
  return (
    <section aria-labelledby="phrases-title" data-tone="cream">
      <span className={`${column} ${band} grid grid-cols-[minmax(0,1fr)] gap-10 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] lg:gap-16`}>
        <h2 id="phrases-title" className="display type-2 lg:max-w-[10ch]"><Words>What guests write about</Words></h2>
        <ul className="border-b border-hair">
          {google.phrases.map((p) => (
            <li key={p.text} className="relative flex min-h-20 items-center border-t border-hair lg:min-h-24">
              <motion.span aria-hidden className="absolute inset-x-0 -top-px block h-px origin-left bg-ink" initial={false} whileInView={{ scaleX: [0, p.count / most] }} viewport={{ once: true }} transition={transition.slow} style={{ scaleX: p.count / most }} />
              <HStack justify="between" className="w-full items-baseline gap-6">
                <span className="display type-3">{p.text}</span>
                <span className="whitespace-nowrap text-sm text-mute tabular-nums">{p.count} reviews</span>
              </HStack>
            </li>
          ))}
        </ul>
      </span>
    </section>
  );
}
