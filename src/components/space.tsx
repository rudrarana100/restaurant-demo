"use client";

import Image from "next/image";
import { useState } from "react";
import { motion } from "motion/react";
import { Grid } from "@astryxdesign/core/Grid";
import { Lightbox } from "@astryxdesign/core/Lightbox";
import { VStack } from "@astryxdesign/core/Stack";
import { photo } from "@/lib/site";
import type { Restaurant } from "../../data/types";
import { useStore } from "./providers";
import { reveal } from "@/lib/motion";
import { useSpotlight } from "./spotlight";

const MotionVStack = motion.create(VStack);

/* one wide room, two details stacked beside it (side by side on phones) */
const PLACE = ["col-span-2 aspect-4/3 lg:col-span-8 lg:row-span-2 lg:aspect-auto", "aspect-square lg:col-span-4 lg:aspect-3/2", "aspect-square lg:col-span-4 lg:aspect-3/2"];

function Photo({ shot, place, isLarge, onOpen }: { shot: NonNullable<Restaurant["gallery"]>["photos"][number]; place: string; isLarge: boolean; onOpen: () => void }) {
  const { track, light } = useSpotlight();
  return (
    <button
      type="button"
      onClick={onOpen}
      data-cursor="VIEW"
      aria-label={`View photo: ${shot.caption}`}
      className={`group/spot relative block w-full overflow-hidden rounded-xl border border-hair text-left ${place}`}
      {...track}
    >
      <Image
        src={photo(shot.img, isLarge ? 1600 : 900)}
        alt={shot.alt}
        fill
        sizes={isLarge ? "(min-width: 1024px) 66vw, 100vw" : "(min-width: 1024px) 33vw, 50vw"}
        className="object-cover transition-transform duration-900 group-hover/spot:scale-104"
      />
      <span aria-hidden className="absolute inset-x-0 bottom-0 h-1/2 bg-linear-to-t from-paper/85 to-transparent" />
      {light("from-brand/25")}
      <span className="absolute inset-x-0 bottom-0 block p-3 text-xs leading-snug font-medium text-ink sm:p-6 sm:text-sm">{shot.caption}</span>
    </button>
  );
}

export function Space() {
  const { gallery } = useStore().data;
  return gallery?.photos.length ? <Room gallery={gallery} /> : null;
}

function Room({ gallery }: { gallery: NonNullable<Restaurant["gallery"]> }) {
  const [index, setIndex] = useState(0);
  const [isOpen, setOpen] = useState(false);

  return (
    <section id="space" aria-labelledby="space-title" className="scroll-mt-16 border-t border-hair">
      <MotionVStack className="mx-auto max-w-7xl gap-8 px-4 py-16 sm:px-8 lg:gap-12 lg:py-28" {...reveal}>
        <h2 id="space-title" className="display max-w-[16ch] text-4xl text-ink sm:text-6xl">{gallery.title}</h2>
        <Grid className="grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-12">
          {gallery.photos.map((shot, i) => (
            <Photo
              key={shot.img}
              shot={shot}
              place={PLACE[i]}
              isLarge={i === 0}
              onOpen={() => {
                setIndex(i);
                setOpen(true);
              }}
            />
          ))}
        </Grid>
      </MotionVStack>
      <Lightbox
        isOpen={isOpen}
        onOpenChange={setOpen}
        index={index}
        onIndexChange={setIndex}
        media={gallery.photos.map((g) => ({ src: photo(g.img, 2000), alt: g.alt, caption: g.caption }))}
      />
    </section>
  );
}
