import Image from "next/image";
import data from "../../../data/lavassaa";
import { Depth } from "./depth";
import { SiteLink } from "./shell";
import { HOME, column, primary, quiet } from "./styles";
import { Name } from "./words";

/* One photograph in three layers: the table, the name standing behind the plate, the plate.
   Both pictures come from the same frame, so they line up to the pixel. */
export function Hero() {
  return (
    <section aria-labelledby="home-title" data-tone="dark" className="hero">
      <link rel="preload" as="image" href="/lavassaa/satay-plate.webp" />
      <Depth className="hero-pin block overflow-hidden">
        <span className="hero-art">
          <span className="hero-light">
            <Image src="/lavassaa/satay-scene.webp" alt="Paneer satay on a stoneware plate, with chutney and spiced onion rings" width={1600} height={2400} loading="eager" fetchPriority="high" className="hero-table" />
          </span>
        </span>
        <h1 id="home-title" aria-label={data.name} className="hero-name">
          <span className={`${column} block`}><Name /></span>
        </h1>
        <span aria-hidden className="hero-art">
          <span className="hero-light">
            <span className="hero-plate block" />
          </span>
        </span>
        <span className={`${column} hero-copy flex flex-col gap-5 pb-7 lg:gap-7 lg:pb-16`}>
          <p className="display type-3 max-w-[19ch]">{data.cuisine}, eleven to midnight</p>
          <span className="flex flex-wrap items-center gap-x-7 gap-y-2">
            <a href="#reserve" className={primary}>Book a table</a>
            <SiteLink href={`${HOME}/menu`} label="Menu" className={quiet}>See the menu</SiteLink>
          </span>
        </span>
      </Depth>
    </section>
  );
}
