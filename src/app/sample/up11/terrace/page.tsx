import type { Metadata } from "next";
import { Ask } from "@/components/up11/ask";
import { Lights } from "@/components/up11/lights";
import { Page } from "@/components/up11/page";
import { Picture, Slot } from "@/components/up11/picture";
import { Rise } from "@/components/up11/rise";
import { Title } from "@/components/up11/title";
import data from "../../../../../data/up11";

const { terrace, words } = data;
export const metadata: Metadata = { title: terrace.title };

export default function Terrace() {
  return (
    <Page>
      <Title>{terrace.title}</Title>
      <section className="up-cafe">
        <Lights />
        <h2>
          <Rise>{terrace.menuTitle}</Rise>
        </h2>
        {terrace.menuNote && <p className="up-small">{terrace.menuNote}</p>}
        <ul className="up-menu">
          {terrace.menu.map((dish, i) => (
            <li key={i}>
              <Picture photo={dish.photo} alt={dish.name || words.dishName} wrap={i} isFirst={i === 0} />
              <h3>{dish.name || words.dishName}</h3>
              <p className="up-price">{dish.price || words.price}</p>
            </li>
          ))}
        </ul>
        <div className="up-cafe-hours">
          <h2>
            <Rise>{terrace.hoursTitle}</Rise>
          </h2>
          <p>{terrace.hours || words.cafeHours}</p>
        </div>
      </section>
      <section className="up-slots">
        {terrace.photos.map((photo, i) => (
          <Slot key={photo.show} {...photo} wrap={i}>
            {i === 2 && <Lights />}
          </Slot>
        ))}
      </section>
      <Ask>{terrace.ask}</Ask>
    </Page>
  );
}
