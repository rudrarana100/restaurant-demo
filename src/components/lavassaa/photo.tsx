import Image from "next/image";
import { photo } from "@/lib/site";

const WIDTHS = [480, 800, 1200, 1920];

/* Fills its frame. A phone fetches a phone-sized file, which keeps scrolling smooth. */
export function Photo({ img, alt, sizes, className = "", isFirst = false }: { img: string; alt: string; sizes: string; className?: string; isFirst?: boolean }) {
  return (
    <picture>
      {img.startsWith("photo-") && <source srcSet={WIDTHS.map((w) => `${photo(img, w)} ${w}w`).join(", ")} sizes={sizes} />}
      <Image src={photo(img, 1200)} alt={alt} fill draggable={false} loading={isFirst ? "eager" : "lazy"} fetchPriority={isFirst ? "high" : "auto"} className={`object-cover ${className}`} />
    </picture>
  );
}
