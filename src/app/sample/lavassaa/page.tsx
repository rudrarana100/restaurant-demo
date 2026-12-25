import Image from "next/image";
import type { Metadata } from "next";
import { VStack } from "@astryxdesign/core/Stack";
import { Reserve } from "@/components/lavassaa/booking";
import { Dish, Picture } from "@/components/lavassaa/dish";
import { Footer } from "@/components/lavassaa/footer";
import { Hero } from "@/components/lavassaa/hero";
import { Band, Stage } from "@/components/lavassaa/scene";
import { Score } from "@/components/lavassaa/score";
import { Served } from "@/components/lavassaa/served";
import { SiteLink } from "@/components/lavassaa/shell";
import { HOME, band, column, primary, quiet } from "@/components/lavassaa/styles";
import { Words } from "@/components/lavassaa/words";
import { Quantity } from "@/components/quantity";
import data, { google, scenes } from "../../../../data/lavassaa";

export const metadata: Metadata = data.meta!;

const half = "50vw";
const wide = "(min-width: 1024px) 50vw, 75vw";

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
                <SiteLink href={`${HOME}/menu`} label="Menu" className={quiet}>Set a table from the menu</SiteLink>
              </VStack>
              <Served className="flex items-center justify-between gap-4 border-y border-hair py-4 lg:w-md">
                <span className="flex min-w-0 items-center gap-4">
                  <span className="relative block size-16 shrink-0 overflow-hidden rounded-(--ne-radius)"><Image src="/lavassaa/satay-scene.webp" alt="" fill sizes="64px" className="scale-150 object-cover object-[50%_66%]" /></span>
                  <h3 className="type-4">Lavassaa Paneer Satay</h3>
                </span>
                <Quantity id="paneer-satay" name="Lavassaa Paneer Satay" />
              </Served>
            </VStack>

            <span className="grid grid-cols-[repeat(2,minmax(0,1fr))] gap-x-4 gap-y-8 lg:grid-cols-[minmax(0,7fr)_minmax(0,5fr)] lg:gap-6">
              <Dish id="dal-makhani" shape="aspect-4/3 lg:aspect-auto lg:grow" className="col-span-2 lg:col-span-1 lg:row-span-2" />
              <Dish id="chaap-tikka" shape="aspect-square lg:aspect-4/3" sizes={half} />
              <Picture src={scenes.hands} alt="A cook finishing a plate by hand" shape="aspect-square lg:aspect-4/3" sizes={half} className="[&_img]:object-[center_80%]" />
            </span>
          </VStack>
        </section>

        <Stage id="celebrate-title" img={scenes.candle} alt="A candle burning on a round wooden table" title="Bring the anniversary here">
          <p className="max-w-[36ch] text-base leading-relaxed lg:text-lg">Anniversaries, birthdays and family dinners on Delhi Road</p>
          <SiteLink href={`${HOME}/celebrate`} label="Celebrate" className={`${primary} mt-2`}>Plan a celebration</SiteLink>
        </Stage>

        <section aria-label="More from the menu" data-tone="cream">
          <VStack className={`${column} ${band} gap-14 lg:gap-20`}>
            <VStack className="gap-6">
              <h2 className="display type-2"><Words>Pizza and pasta</Words></h2>
              <span className="rail lg:grid-cols-[repeat(3,minmax(0,1fr))]">
                <Picture src={scenes.corner} alt="White tablecloths in a wood-lined dining room" shape="aspect-4/5" className="order-last lg:order-first [&_img]:object-[center_70%]" />
                <Dish id="farmhouse-pizza" shape="aspect-4/5" sizes={wide} />
                <Dish id="pasta" shape="aspect-4/5" sizes={wide} />
              </span>
            </VStack>
            <VStack className="gap-6 border-t border-hair pt-10 lg:pt-14">
              <h2 className="display type-2"><Words>Drinks</Words></h2>
              <span className="rail lg:grid-cols-[repeat(2,minmax(0,1fr))]">
                <Dish id="virgin-mojito" shape="aspect-4/5 lg:aspect-4/3" sizes={wide} />
                <Dish id="latte" shape="aspect-4/5 lg:aspect-4/3" sizes={wide} />
              </span>
            </VStack>
          </VStack>
        </section>

        <Band id="score-title" img={scenes.linen} alt="White tablecloths under warm light, a waiter passing" isFlipped>
          <Score value={google.score} digits={1} className="display type-figure text-brand" />
          <h2 id="score-title" className="display type-3 max-w-[18ch]">out of five, from {google.count.toLocaleString("en-IN")} Google reviews</h2>
          <SiteLink href={`${HOME}/guests`} label="Guests" className={quiet}>Read what guests say</SiteLink>
        </Band>

        <Reserve id="reserve" img={scenes.dinner} alt="A table laid for dinner, lit by a small lamp" />
      </main>
      <Footer canBook={false} />
    </>
  );
}
