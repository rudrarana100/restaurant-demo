import { Quantity } from "../quantity";
import data from "../../../data/lavassaa";
import { Photo } from "./photo";
import { Served } from "./served";
import { SiteLink } from "./shell";
import { HOME, frame } from "./styles";

/* A photograph that opens the dish, its name and the order control. `shape` sets the picture's proportions, `className` its place in a grid. */
export function Dish({ id, shape, className = "", sizes = "(min-width: 1024px) 560px, 100vw", as: Name = "h3" }: { id: string; shape: string; className?: string; sizes?: string; as?: "h2" | "h3" }) {
  const dish = data.menu!.find((d) => d.id === id)!;
  return (
    <Served className={`flex min-w-0 flex-col gap-3 ${className}`}>
      <SiteLink href={`${HOME}/menu/${id}`} label={dish.name} data-cursor="View" aria-label={`See ${dish.name}`} className={`${frame} w-full ${shape}`}>
        <Photo img={dish.img!} alt="" sizes={sizes} />
      </SiteLink>
      <span className="flex min-h-11 flex-col items-start justify-between gap-2 sm:flex-row sm:items-center sm:gap-4">
        <Name className="type-4">{dish.name}</Name>
        <span className="block shrink-0 *:justify-start sm:*:justify-end"><Quantity id={dish.id} name={dish.name} /></span>
      </span>
    </Served>
  );
}

export function Picture({ src, alt, shape, className = "", sizes = "(min-width: 1024px) 560px, 100vw" }: { src: string; alt: string; shape: string; className?: string; sizes?: string }) {
  return (
    <figure className={`${frame} w-full ${shape} ${className}`}>
      <Photo img={src} alt={alt} sizes={sizes} />
    </figure>
  );
}
