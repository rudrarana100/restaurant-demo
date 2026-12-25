import { dishOf } from "../../../data/chow-and-chew";
import { Photo } from "./photo";
import { Served } from "./served";
import { SiteLink } from "./shell";
import { Sizes } from "./sizes";
import { HOME, frame } from "./styles";

/* A photograph that opens the dish, its name, its prices and the order control. `shape` sets the picture's proportions, `className` its place in a grid. */
export function Dish({ id, shape, className = "", sizes = "(min-width: 1024px) 560px, 100vw", as: Name = "h3" }: { id: string; shape: string; className?: string; sizes?: string; as?: "h2" | "h3" }) {
  const dish = dishOf(id);
  return (
    <Served className={`flex min-w-0 flex-col gap-3 ${className}`}>
      <SiteLink href={`${HOME}/menu/${id}`} label={dish.name} data-cursor="View" aria-label={`View ${dish.name}`} className={`${frame} w-full ${shape}`}>
        <Photo img={dish.img} alt="" sizes={sizes} />
      </SiteLink>
      <span className="flex grow flex-col justify-between gap-1 lg:grow-0">
        <Name className="type-4">{dish.name}</Name>
        <Sizes dish={dish} className="text-base" />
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
