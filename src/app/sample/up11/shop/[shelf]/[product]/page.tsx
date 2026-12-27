import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { CallButton, DirectionsButton, PageButton } from "@/components/up11/actions";
import { BigPhoto } from "@/components/up11/big-photo";
import { ClockLink } from "@/components/up11/clock";
import { Page } from "@/components/up11/page";
import { Next, Rail } from "@/components/up11/products";
import { Rise } from "@/components/up11/rise";
import { after, products, shelves } from "@/components/up11/stock";
import { Wash } from "@/components/up11/wash";
import data from "../../../../../../../data/up11";

type Props = PageProps<"/sample/up11/shop/[shelf]/[product]">;
export const generateStaticParams = () => products.map((item) => ({ shelf: item.shelf, product: item.slug }));
export const instant = false;

async function find(params: Props["params"]) {
  const { shelf, product } = await params;
  return products.find((item) => item.shelf === shelf && item.slug === product) ?? notFound();
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  return { title: (await find(params)).name };
}

export default async function ProductPage({ params }: Props) {
  const { words } = data;
  const item = await find(params);
  const shelf = shelves.find(({ id }) => id === item.shelf)!;
  const next = after(products, item);
  return (
    <Page>
      <article className="up-one">
        <Wash />
        <BigPhoto photo={item.photo} alt={item.name} wrap={item.wrap} />
        <div className="up-one-words">
          <h1>
            <Rise isNow>{item.name}</Rise>
          </h1>
          <p className="up-one-price">{item.price}</p>
          {item.photo.startsWith("http") && <p className="up-small">{words.samplePhoto}</p>}
          <div className="up-actions">
            <CallButton />
            <DirectionsButton />
          </div>
          <ClockLink />
        </div>
      </article>
      <section className="up-products">
        <h2>
          <Rise>{words.sameShelf}</Rise>
        </h2>
        <Rail items={shelf.products.filter((other) => other !== item)} />
        <div className="up-actions">
          <PageButton label={words.seeShelf} href={shelf.href} />
        </div>
      </section>
      <Next label={words.next} to={next} tone="paper" />
    </Page>
  );
}
