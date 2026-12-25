"use client";

import { motion } from "motion/react";
import { Star } from "lucide-react";
import { Grid } from "@astryxdesign/core/Grid";
import { HStack, VStack } from "@astryxdesign/core/Stack";
import { useStore } from "./providers";
import { reveal } from "@/lib/motion";

const MotionGrid = motion.create(Grid);

export function Reviews() {
  const { reviews } = useStore().data;
  if (!reviews?.quotes.length) return null;

  return (
    <section aria-labelledby="reviews-title" className="border-t border-hair">
      <MotionGrid className="mx-auto max-w-7xl grid-cols-1 gap-4 px-4 py-16 sm:px-8 lg:grid-cols-4 lg:py-24" {...reveal}>
        <VStack className="gap-3 pb-4 lg:pr-6 lg:pb-0">
          <h2 id="reviews-title" className="display text-2xl text-ink">Guest voices</h2>
          <HStack align="center" className="gap-3">
            <span className="display text-6xl text-ink">{reviews.rating}</span>
            <Star size={24} strokeWidth={1.5} className="fill-brand text-brand" role="img" aria-label="stars out of 5" />
          </HStack>
          {reviews.isSample && <p className="max-w-[26ch] text-xs leading-relaxed text-mute">Sample rating and reviews, shown for this demo</p>}
        </VStack>
        {reviews.quotes.map((q) => (
          <figure key={q.name} className="flex flex-col justify-between gap-8 rounded-xl border border-hair bg-card p-6">
            <blockquote className="text-base leading-relaxed text-ink">“{q.text}”</blockquote>
            <figcaption className="text-sm text-ink">
              {q.name}
              <span className="block pt-1 text-xs text-mute">{q.ordered}</span>
            </figcaption>
          </figure>
        ))}
      </MotionGrid>
    </section>
  );
}
