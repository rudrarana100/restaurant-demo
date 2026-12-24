"use client";

import { useRef } from "react";
import { motion } from "motion/react";
import { Collapsible, CollapsibleGroup } from "@astryxdesign/core/Collapsible";
import { Grid } from "@astryxdesign/core/Grid";
import { VStack } from "@astryxdesign/core/Stack";
import { useAnimatedLayout } from "@astryxdesign/core/hooks";
import { FAQ, SITE, whatsappUrl } from "@/lib/site";
import { reveal } from "@/lib/motion";

const MotionGrid = motion.create(Grid);

const items = (animatedLayout?: ReturnType<typeof useAnimatedLayout>) =>
  FAQ.map((f) => (
    <Collapsible key={f.q} value={f.q} animatedLayout={animatedLayout} trigger={<span className="block py-3 text-base font-medium text-ink sm:text-lg">{f.q}</span>}>
      <p className="max-w-[60ch] pb-6 text-base leading-relaxed text-mute">{f.a}</p>
    </Collapsible>
  ));

export function Faq() {
  const listRef = useRef<HTMLDivElement>(null);
  const animatedLayout = useAnimatedLayout({ containerRef: listRef });

  return (
    <section aria-labelledby="faq-title" className="border-t border-hair">
      <MotionGrid className="mx-auto max-w-7xl grid-cols-1 gap-8 px-4 py-16 sm:px-8 lg:grid-cols-12 lg:gap-16 lg:py-28" {...reveal}>
        <VStack className="items-start gap-4 lg:col-span-4">
          <h2 id="faq-title" className="display text-4xl text-ink lg:text-5xl">Before you order</h2>
          <p className="text-base leading-relaxed text-mute">Something else on your mind?</p>
          <a href={whatsappUrl(`Hello ${SITE.name}, I have a question.`)} target="_blank" rel="noopener noreferrer" className="text-base text-brand underline-offset-4 hover:underline">Ask us on WhatsApp</a>
        </VStack>
        {/* Invisible copies, one per open answer, share the cell so the section
            is always as tall as its tallest state and nothing below it moves. */}
        <Grid className="grid-cols-1 items-start lg:col-span-8 lg:-mt-4">
          {FAQ.map((f) => (
            <VStack key={f.q} inert aria-hidden className="invisible col-start-1 row-start-1">
              <CollapsibleGroup type="single" value={f.q} hasDividers>{items()}</CollapsibleGroup>
            </VStack>
          ))}
          <VStack ref={listRef} className="col-start-1 row-start-1">
            <CollapsibleGroup type="single" defaultValue={FAQ[0].q} hasDividers>{items(animatedLayout)}</CollapsibleGroup>
          </VStack>
        </Grid>
      </MotionGrid>
    </section>
  );
}
