import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { VStack } from "@astryxdesign/core/Stack";
import { Dish } from "@/components/chow/dish";
import { Footer } from "@/components/chow/footer";
import { Photo } from "@/components/chow/photo";
import { Served } from "@/components/chow/served";
import { SiteLink } from "@/components/chow/shell";
import { Sizes } from "@/components/chow/sizes";
import { HOME, band, column, quiet } from "@/components/chow/styles";
import { Words } from "@/components/chow/words";
import data, { dishes as menu } from "../../../../../../data/chow-and-chew";

type Props = PageProps<"/sample/chow-and-chew/menu/[dish]">;

export const generateStaticParams = () => menu.map((d) => ({ dish: d.id }));
/* unknown dishes wait for the server, so there is no loading placeholder to design */
export const instant = false;

const find = async (params: Props["params"]) => {
  const { dish } = await params;
  const i = menu.findIndex((d) => d.id === dish);
  if (i < 0) notFound();
  return i;
};

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { name } = menu[await find(params)];
  return { title: `${name}: Chow&Chew, Saharanpur (Sample)`, description: `${name}, pure veg. Add it to your order and send it on WhatsApp.` };
}

export default async function DishPage({ params }: Props) {
  const i = await find(params);
  const dish = menu[i];
  const next = menu[(i + 1) % menu.length];
  const others = [2, 3, 4].map((n) => menu[(i + n) % menu.length]);
  const kind = data.categories!.find((c) => c.id === dish.cat)!.label;
  return (
    <>
      <main>
        <section aria-labelledby="dish-title" data-tone="dark" className="grid grid-cols-[minmax(0,1fr)] lg:min-h-svh lg:grid-cols-[repeat(2,minmax(0,1fr))]">
          <Served className="contents">
            <figure className="relative h-[62svh] min-h-80 overflow-hidden lg:order-2 lg:h-auto">
              <span className="open-photo absolute inset-0"><Photo img={dish.img} alt={dish.name} sizes="(min-width: 1024px) 50vw, 100vw" isFirst /></span>
              <span aria-hidden className="shade-top absolute inset-x-0 top-0 h-32" />
            </figure>
            <VStack align="start" justify="center" className="on-load w-full max-w-xl gap-6 px-5 py-14 sm:px-8 lg:justify-self-end lg:py-32 lg:pr-16">
              <h1 id="dish-title" className="display type-1"><Words>{dish.name}</Words></h1>
              <p className="text-base text-mute">{kind}, Pure Veg</p>
              <Sizes dish={dish} className="w-80 max-w-full text-2xl" />
              <SiteLink href={`${HOME}/menu`} label="Menu" className={quiet}>See the full menu</SiteLink>
            </VStack>
          </Served>
        </section>

        <section aria-labelledby="others-title" data-tone="cream">
          <VStack className={`${column} ${band} gap-10`}>
            <h2 id="others-title" className="display type-2"><Words>Order it with</Words></h2>
            <span className="rail lg:grid-cols-[repeat(3,minmax(0,1fr))]">
              {others.map((d) => <Dish key={d.id} id={d.id} shape="aspect-4/5" sizes="(min-width: 1024px) 33vw, 75vw" />)}
            </span>
          </VStack>
        </section>

        <SiteLink href={`${HOME}/menu/${next.id}`} label={next.name} data-tone="dark" data-cursor="Next" className="relative flex min-h-[60svh] items-end overflow-hidden">
          <span className="next-photo absolute inset-0"><Photo img={next.img} alt="" sizes="100vw" /></span>
          <span aria-hidden className="shade-low absolute inset-0" />
          <span className={`${column} relative flex flex-col gap-2 pb-12`}>
            <span className="text-base">Next dish</span>
            <span className="display type-2">{next.name}</span>
          </span>
        </SiteLink>
      </main>
      <Footer />
    </>
  );
}
