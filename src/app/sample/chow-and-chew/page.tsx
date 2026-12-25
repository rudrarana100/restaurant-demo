import Image from "next/image";
import type { Metadata } from "next";
import { VStack } from "@astryxdesign/core/Stack";
import { Reserve } from "@/components/chow/booking";
import { Dish } from "@/components/chow/dish";
import { Footer } from "@/components/chow/footer";
import { Hero } from "@/components/chow/hero";
import { directions } from "@/components/chow/links";
import { Band, Stage } from "@/components/chow/scene";
import { Score } from "@/components/chow/score";
import { Served } from "@/components/chow/served";
import { SiteLink } from "@/components/chow/shell";
import { Sizes } from "@/components/chow/sizes";
import { HOME, band, column, primary, quiet } from "@/components/chow/styles";
import { Words } from "@/components/chow/words";
import { photo } from "@/lib/site";
import data, { dishOf, dishes, scenes } from "../../../../data/chow-and-chew";


const half = "50vw";
const wide = "(min-width: 1024px) 50vw, 75vw";
const first = dishOf("veg-momos");

export const metadata: Metadata = {
  ...data.meta,
  /* the card shown when the link is shared on WhatsApp */
  openGraph: { ...data.meta, images: [{ url: photo(`${first.img}?ar=1200:630`, 1200), width: 1200, height: 630 }] },
};

export default function Home() {
  return (
    <>
      <main>
        <Hero />

        <section aria-labelledby="dishes-title" data-tone="cream" className="over">
          <VStack className={`${column} ${band} gap-10 lg:gap-14`}>
            <VStack className="gap-10 lg:flex-row lg:items-end lg:justify-between">
              <VStack align="start" className="gap-3">
                <h2 id="dishes-title" className="display type-2 max-w-[12ch]"><Words>Start with one of these</Words></h2>
                <SiteLink href={`${HOME}/menu`} label="Menu" className={quiet}>See the full menu</SiteLink>
              </VStack>
              <Served className="flex items-center justify-between gap-4 border-y border-hair py-4 lg:w-md">
                <span className="flex min-w-0 items-center gap-4">
                  <span className="relative block size-16 shrink-0 overflow-hidden rounded-(--ne-radius)"><Image src={photo(first.img, 200)} alt="" fill sizes="64px" className="object-cover" /></span>
                  <h3 className="type-4">{first.name}</h3>
                </span>
                <Sizes dish={first} className="w-32 shrink-0 sm:w-64" />
              </Served>
            </VStack>

            <span className="grid grid-cols-[repeat(2,minmax(0,1fr))] gap-x-4 gap-y-8 lg:grid-cols-[minmax(0,7fr)_minmax(0,5fr)] lg:gap-6">
              <Dish id="hakka-noodles" shape="aspect-4/3 lg:aspect-auto lg:grow" className="col-span-2 lg:col-span-1 lg:row-span-2" />
              <Dish id="chilly-paneer" shape="aspect-square lg:aspect-4/3" sizes={half} />
              <Dish id="manchurian" shape="aspect-square lg:aspect-4/3" sizes={half} />
            </span>
          </VStack>
        </section>

        <Stage id="home-party-title" img={scenes.momos} alt="A plate of paneer momos" title="Food for the whole party">
          <p className="max-w-[36ch] text-base leading-relaxed lg:text-lg">Birthdays, family and office parties. Tell us how many are coming.</p>
          <SiteLink href={`${HOME}/party`} label="Party orders" className={`${primary} mt-2`}>Plan a party order</SiteLink>
        </Stage>

        <section aria-label="More from the menu" data-tone="cream">
          <VStack className={`${column} ${band} gap-14 lg:gap-20`}>
            <VStack className="gap-6">
              <h2 className="display type-2"><Words>Pasta and sandwiches</Words></h2>
              <span className="rail lg:grid-cols-[repeat(3,minmax(0,1fr))]">
                <Dish id="white-sauce-pasta" shape="aspect-4/5" sizes={wide} />
                <Dish id="red-sauce-pasta" shape="aspect-4/5" sizes={wide} />
                <Dish id="mexican-grilled-sandwich" shape="aspect-4/5" sizes={wide} />
              </span>
            </VStack>
            <VStack className="gap-6 border-t border-hair pt-10 lg:pt-14">
              <h2 className="display type-2"><Words>Soups</Words></h2>
              <span className="rail lg:grid-cols-[repeat(2,minmax(0,1fr))]">
                <Dish id="hot-n-sour-soup" shape="aspect-4/5 lg:aspect-4/3" sizes={wide} />
                <Dish id="lemon-coriander-soup" shape="aspect-4/5 lg:aspect-4/3" sizes={wide} />
              </span>
            </VStack>
          </VStack>
        </section>

        <Band id="count-title" img={scenes.spread} alt="Plates of noodles and fried momos" isFlipped>
          <Score value={dishes.length} className="display type-figure text-brand" />
          <h2 id="count-title" className="display type-3 max-w-[18ch]">dishes on the menu, all pure veg</h2>
          <SiteLink href={`${HOME}/menu`} label="Menu" className={quiet}>See the full menu</SiteLink>
        </Band>

        <Reserve id="reserve" img={scenes.bowls} alt="Bowls of noodles">
          <ul className="border-t border-hair">
            <li className="flex min-h-14 items-center justify-between gap-4 border-b border-hair">Dine in<a href={directions} target="_blank" rel="noopener noreferrer" className={quiet}>Get directions</a></li>
            <li className="flex min-h-14 items-center justify-between gap-4 border-b border-hair">Takeaway<SiteLink href={`${HOME}/takeaway`} label="Takeaway" className={quiet}>Start an order</SiteLink></li>
            <li className="flex min-h-14 items-center justify-between gap-4 border-b border-hair">Party orders<SiteLink href={`${HOME}/party`} label="Party orders" className={quiet}>Plan a party order</SiteLink></li>
          </ul>
        </Reserve>
      </main>
      <Footer canOrder={false} />
    </>
  );
}
