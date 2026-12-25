import Image from "next/image";
import data from "../../../data/chow-and-chew";
import { Depth } from "./depth";
import { hello } from "./links";
import { SiteLink } from "./shell";
import { HOME, column, primary, quiet } from "./styles";
import { Name } from "./words";

/* One photograph in three layers: the table, the name standing behind the plate, the plate.
   Both pictures come from the same frame, so they line up to the pixel. */
export function Hero() {
  return (
    <section aria-labelledby="home-title" data-tone="dark" className="hero">
      <link rel="preload" as="image" href="/chow-and-chew/hero-plate.webp" />
      <Depth className="hero-pin block overflow-hidden">
        <span className="hero-art">
          <span className="hero-light">
            <Image src="/chow-and-chew/hero-scene.webp" alt="Grilled paneer on a stoneware plate, with chutney and spiced onion rings" width={1600} height={2400} loading="eager" fetchPriority="high" className="hero-table" />
          </span>
        </span>
        <h1 id="home-title" aria-label={data.name} className="hero-name">
          <span className={`${column} block`}><Name className="royal" /></span>
        </h1>
        <span aria-hidden className="hero-art">
          <span className="hero-light">
            <span className="hero-plate block" />
          </span>
        </span>
        <span className={`${column} hero-copy flex flex-col gap-5 pb-22 md:pb-7 lg:gap-7 lg:pb-16`}>
          <span className="flex flex-col items-start gap-2">
            <p className="display type-3">{data.cuisine}</p>
            <span className="flex items-center gap-2.5 text-base">
              {/* the veg mark every Indian menu carries: a dot in a square */}
              <span aria-hidden className="grid size-4 shrink-0 place-items-center border border-(--cc-veg)"><span className="block size-2 rounded-full bg-(--cc-veg)" /></span>
              Pure Veg noodles, momos and Chinese
            </span>
          </span>
          <span className="flex flex-wrap items-center gap-x-7 gap-y-2">
            <SiteLink href={`${HOME}/menu`} label="Menu" className={primary}>See the menu</SiteLink>
            <a href={hello} target="_blank" rel="noopener noreferrer" className={quiet}>Order on WhatsApp</a>
          </span>
        </span>
      </Depth>
    </section>
  );
}
