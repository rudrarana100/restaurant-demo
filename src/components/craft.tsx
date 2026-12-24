"use client";

import Image from "next/image";
import { useRef } from "react";
import { motion, useScroll, useTransform } from "motion/react";
import { Grid } from "@astryxdesign/core/Grid";
import { VStack } from "@astryxdesign/core/Stack";
import { CRAFT, photo } from "@/lib/site";
import { reveal } from "@/lib/motion";
import { useReduced } from "@/lib/use-media";
import { CountUp } from "./count-up";

const MotionVStack = motion.create(VStack);

export function Craft() {
  const frame = useRef<HTMLElement>(null);
  const reduced = useReduced();
  const { scrollYProgress } = useScroll({ target: frame, offset: ["start end", "end start"] });
  const drift = useTransform(scrollYProgress, [0, 1], reduced ? ["0%", "0%"] : ["-8%", "8%"]);

  return (
    <section id="craft" aria-labelledby="craft-title" className="scroll-mt-16 border-b border-hair">
      <Grid className="grid-cols-1 gap-0 lg:grid-cols-12">
        {/* runs to the screen edge; the photo is taller than its frame, so the drift never shows a gap */}
        <figure ref={frame} className="relative h-112 overflow-hidden sm:h-144 lg:col-span-5 lg:h-auto lg:min-h-208">
          <motion.span className="absolute inset-x-0 -inset-y-[10%] block will-change-transform" style={{ y: drift }}>
            <Image src={photo(CRAFT.img, 1400)} alt={CRAFT.alt} fill sizes="(min-width: 1024px) 42vw, 100vw" className="object-cover" />
          </motion.span>
        </figure>

        <MotionVStack justify="center" className="gap-10 px-4 py-16 sm:px-8 lg:col-span-7 lg:gap-16 lg:py-28 lg:pr-16 lg:pl-20 xl:pl-28" {...reveal}>
          <VStack className="gap-6">
            <h2 id="craft-title" className="display max-w-[14ch] text-4xl text-ink sm:text-6xl">Two days of waiting, ninety seconds of fire</h2>
            <VStack className="max-w-[54ch] gap-4">
              <p className="text-base leading-relaxed text-ink/80">
                Our dough ferments cold for two days, then bakes fast on the floor of a wood oven at 450°C. The wait gives the crust its sourness. The fire gives it the blisters.
              </p>
              <p className="text-base leading-relaxed text-mute">
                The coffee is arabica from the hills of Chikmagalur, roasted in small batches and ground to order. Your order comes straight to our kitchen on WhatsApp, with no delivery app in between.
              </p>
            </VStack>
          </VStack>

          <dl className="grid max-w-2xl grid-cols-3 gap-4 border-t border-hair pt-8 sm:gap-8">
            {CRAFT.stats.map((s) => (
              <VStack key={s.label} className="flex-col-reverse justify-end gap-2">
                <dt className="text-xs leading-relaxed text-mute sm:text-sm">{s.label}</dt>
                <dd className="price text-3xl text-ink sm:text-5xl">
                  <CountUp value={s.value} />
                  <span className="text-brand">{s.unit}</span>
                </dd>
              </VStack>
            ))}
          </dl>
        </MotionVStack>
      </Grid>
    </section>
  );
}
