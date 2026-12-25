"use client";

import { useRef } from "react";
import { motion } from "motion/react";
import { Collapsible, CollapsibleGroup } from "@astryxdesign/core/Collapsible";
import { Grid } from "@astryxdesign/core/Grid";
import { VStack } from "@astryxdesign/core/Stack";
import { useAnimatedLayout } from "@astryxdesign/core/hooks";
import { whatsappUrl } from "@/lib/site";
import type { Restaurant } from "../../data/types";
import { useStore } from "./providers";
import { reveal } from "@/lib/motion";

const MotionGrid = motion.create(Grid);

type Questions = NonNullable<Restaurant["faq"]>["items"];

const items = (list: Questions, animatedLayout?: ReturnType<typeof useAnimatedLayout>) =>
  list.map((f) => (
    <Collapsible key={f.q} value={f.q} animatedLayout={animatedLayout} trigger={<span className="block py-3 text-base font-medium text-ink sm:text-lg">{f.q}</span>}>
      <p className="max-w-[60ch] pb-6 text-base leading-relaxed text-mute">{f.a}</p>
    </Collapsible>
  ));

export function Faq() {
  const { data } = useStore();
  return data.faq?.items.length ? <Answers faq={data.faq} name={data.name} whatsapp={data.whatsapp} /> : null;
}

function Answers({ faq, name, whatsapp }: { faq: NonNullable<Restaurant["faq"]>; name: string; whatsapp?: string }) {
  const listRef = useRef<HTMLDivElement>(null);
  const animatedLayout = useAnimatedLayout({ containerRef: listRef });

  return (
    <section aria-labelledby="faq-title" className="border-t border-hair">
      <MotionGrid className="mx-auto max-w-7xl grid-cols-1 gap-8 px-4 py-16 sm:px-8 lg:grid-cols-12 lg:gap-16 lg:py-28" {...reveal}>
        <VStack className="items-start gap-4 lg:col-span-4">
          <h2 id="faq-title" className="display text-4xl text-ink lg:text-5xl">{faq.title}</h2>
          {whatsapp && (
            <>
              <p className="text-base leading-relaxed text-mute">Something else on your mind?</p>
              <a href={whatsappUrl(whatsapp, `Hello ${name}, I have a question.`)} target="_blank" rel="noopener noreferrer" className="text-base text-brand underline-offset-4 hover:underline">Ask us on WhatsApp</a>
            </>
          )}
        </VStack>
        {/* Invisible copies, one per open answer, share the cell so the section
            is always as tall as its tallest state and nothing below it moves. */}
        <Grid className="grid-cols-1 items-start lg:col-span-8 lg:-mt-4">
          {faq.items.map((f) => (
            <VStack key={f.q} inert aria-hidden className="invisible col-start-1 row-start-1">
              <CollapsibleGroup type="single" value={f.q} hasDividers>{items(faq.items)}</CollapsibleGroup>
            </VStack>
          ))}
          <VStack ref={listRef} className="col-start-1 row-start-1">
            <CollapsibleGroup type="single" defaultValue={faq.items[0].q} hasDividers>{items(faq.items, animatedLayout)}</CollapsibleGroup>
          </VStack>
        </Grid>
      </MotionGrid>
    </section>
  );
}
