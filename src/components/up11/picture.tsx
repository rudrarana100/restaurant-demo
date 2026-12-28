"use client";

import Image from "next/image";
import { useEffect, useState } from "react";
import data from "../../../data/up11";
import { isSample, photoFile } from "./photo";

type Props = { photo: string; alt: string; width?: number; isBig?: boolean; isFirst?: boolean; className?: string; wrap?: number };

/* A photo in a frame that keeps its shape. It arrives in a wrapper, two flat sheets of foil that
   are pulled off as it comes into view. With no photo, or no connection, the frame shows the name
   in large type instead. A big one shows the small file first, which the phone already has when
   it comes from a list, and the sharp one over it. A photo that fails is asked for twice more:
   phones lose the connection for a second all the time. */
const TRIES = 3;
/* as wide as the sharpest phones can show; more only takes them longer to unpack */
const SHARP = 1080;
export function Picture({ photo, alt, width = 640, isBig, isFirst, className = "", wrap = 0 }: Props) {
  const [tries, setTries] = useState(0);
  const [isSharp, setIsSharp] = useState(false);
  /* after the page has changed: a change waits for the photos it has to show */
  useEffect(() => {
    if (!isBig || !isSample(photo)) return;
    const timer = setTimeout(() => setIsSharp(true), 700);
    return () => clearTimeout(timer);
  }, [isBig, photo]);
  return (
    <span className={`up-pic ${className}`} data-show="" data-wrap={wrap % 3} data-photo={photo || undefined}>
      {photo && tries < TRIES ? (
        <>
          <Image
            key={tries}
            src={photoFile(photo, width)}
            alt={alt}
            fill
            unoptimized
            loading={isFirst ? "eager" : "lazy"}
            fetchPriority={isFirst ? "high" : "auto"}
            onError={() => setTimeout(() => setTries(tries + 1), tries === TRIES - 1 ? 0 : 1200)}
          />
          {isSharp && <Image src={photoFile(photo, SHARP)} alt="" fill unoptimized loading={isFirst ? "eager" : "lazy"} data-sharp="" onError={(event) => (event.currentTarget.hidden = true)} />}
        </>
      ) : (
        <span className="up-pic-name">{alt}</span>
      )}
    </span>
  );
}

/* A place kept for a photo of the real shop. Until it is there a sample stands in, with a note
   that says so and what to photograph; with no sample either, only the note. */
export function Slot({ photo, show, wrap = 0, children }: { photo: string; show: string; wrap?: number; children?: React.ReactNode }) {
  return (
    <figure className="up-slot">
      {photo ? (
        <Picture photo={photo} alt={isSample(photo) ? data.words.samplePhoto : show} width={SHARP} wrap={wrap} />
      ) : (
        children
      )}
      {(!photo || isSample(photo)) && (
        <figcaption>
          <b>{photo ? data.words.samplePhoto : data.words.photo}</b>
          <span>{photo ? `${data.words.photo}: ${show}` : show}</span>
        </figcaption>
      )}
    </figure>
  );
}
