import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { BigPhoto } from "@/components/up11/big-photo";
import { Page } from "@/components/up11/page";
import { Next, Product } from "@/components/up11/products";
import { after, shelves, type Item } from "@/components/up11/stock";
import { Title } from "@/components/up11/title";
import data from "../../../../../../data/up11";

type Props = PageProps<"/sample/up11/shop/[shelf]">;
export const generateStaticParams = () => shelves.map((shelf) => ({ shelf: shelf.id }));
/* an address that is not a shelf waits for the server, so there is no loading page to design */
export const instant = false;

async function find(params: Props["params"]) {
  const { shelf: id } = await params;
  return shelves.find((shelf) => shelf.id === id) ?? notFound();
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  return { title: (await find(params)).name };
}

export default async function Shelf({ params }: Props) {
  const shelf = await find(params);
  const next = after(shelves, shelf);
  /* the product that lent the shelf its photo goes to the end, away from that photo */
  const isCover = (item: Item) => item.photo === shelf.photo;
  const items = [...shelf.products.filter((item) => !isCover(item)), ...shelf.products.filter(isCover)];
  return (
    <Page>
      <Title>{shelf.name}</Title>
      <div className="up-floor up-shelf">
        <BigPhoto photo={shelf.photo} alt="" wrap={shelves.indexOf(shelf)} />
        {data.shop.note && <p className="up-note">{data.shop.note}</p>}
        <ul className="up-grid">
          {items.map((item) => (
            <li key={item.href}>
              <Product item={item} />
            </li>
          ))}
        </ul>
      </div>
      <Next label={data.words.nextShelf} to={next} tone={next.tone} />
    </Page>
  );
}
