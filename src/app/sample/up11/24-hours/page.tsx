import type { Metadata } from "next";
import { Actions } from "@/components/up11/actions";
import { DayScroll } from "@/components/up11/day";
import { Page } from "@/components/up11/page";
import { Product } from "@/components/up11/products";
import { cards } from "@/components/up11/stock";
import data from "../../../../../data/up11";

const { hours } = data;
const [figure, ...unit] = hours.title.split(" ");
export const metadata: Metadata = { title: hours.title };

export default function Hours() {
  return (
    <Page>
      <DayScroll>
        <header className="up-day-title">
          <h1 className="up-time">
            {figure} <small>{unit.join(" ")}</small>
          </h1>
        </header>
        {cards.map((card) => (
          <article key={card.id} id={card.id} className="up-hour up-tone" data-tone={card.tone} data-at={card.minute}>
            <p>{card.time}</p>
            <h2>{card.title}</h2>
            <ul>
              {card.items.map((item) => (
                <li key={item.href}>
                  <Product item={item} />
                </li>
              ))}
            </ul>
          </article>
        ))}
        <article className="up-hour up-tone" data-tone="red" data-at={300} data-last="">
          <p>5:00 am</p>
          <h2>{hours.end}</h2>
          <Actions />
        </article>
      </DayScroll>
    </Page>
  );
}
