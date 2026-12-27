import Link from "next/link";
import { Actions, PageButton } from "@/components/up11/actions";
import { Phone } from "@/components/up11/ask";
import { Hero } from "@/components/up11/hero";
import { Lights } from "@/components/up11/lights";
import { HOURS, SHOP, TERRACE } from "@/components/up11/links";
import { Page } from "@/components/up11/page";
import { Picture } from "@/components/up11/picture";
import { Pin } from "@/components/up11/pin";
import { Rail, Tray } from "@/components/up11/products";
import { Rise } from "@/components/up11/rise";
import { cards, products, shelves } from "@/components/up11/stock";
import data from "../../../../data/up11";

const { home, hours, shop, terrace, words } = data;
const [place, ...address] = data.address;
const [first, second] = terrace.menu;

export default function Home() {
  return (
    <Page>
      <Hero />

      <section className="up-products">
        <h2>
          <Rise>{home.productsTitle}</Rise>
        </h2>
        {shop.note && <p className="up-small">{shop.note}</p>}
        <Rail items={products.filter((item) => item.isOnHome)} />
        <div className="up-actions">
          <PageButton label={words.seeAll} href={SHOP} />
        </div>
      </section>

      {/* four trays: each one stops under the last and the next slides over it */}
      <section className="up-trays">
        <h2>
          <Rise>{home.shelvesTitle}</Rise>
        </h2>
        <ul style={{ timelineScope: shelves.map((_, i) => `--tray-${i}`).join(", ") } as React.CSSProperties}>
          {shelves.map((shelf, i) => (
            <li
              key={shelf.id}
              style={{ "--i": i, viewTimelineName: `--tray-${i}`, "--next": i < shelves.length - 1 ? `--tray-${i + 1}` : "none" } as React.CSSProperties}
            >
              <Tray shelf={{ href: shelf.href, photo: shelf.photo, tone: shelf.tone }} wrap={i}>
                <h3>{shelf.name}</h3>
                <span className="up-tray-list">
                  {shelf.products
                    .slice(0, 5)
                    .map((product) => product.name)
                    .join(", ")}
                </span>
                <span className="up-more">{words.seeShelf}</span>
              </Tray>
            </li>
          ))}
        </ul>
      </section>

      {/* six moments of a day, each one the way into the page that runs through it */}
      <section className="up-hours up-tone" data-tone="amber">
        <h2>
          <Rise>{hours.homeTitle}</Rise>
        </h2>
        <ul>
          {cards.map((card) => (
            <li key={card.id}>
              <Link href={`${HOURS}#${card.id}`}>
                <span>{card.time}</span>
                <Rise>{card.title}</Rise>
              </Link>
            </li>
          ))}
        </ul>
        <div className="up-actions">
          <PageButton label={hours.see} href={HOURS} />
        </div>
      </section>

      <section className="up-terrace">
        <Lights />
        <div className="up-terrace-words">
          <h2>
            <Rise>{home.terraceTitle}</Rise>
          </h2>
          <p>{home.terraceLine}</p>
          <div className="up-actions">
            <PageButton label={words.seeTerrace} href={TERRACE} />
          </div>
        </div>
        <Picture className="up-terrace-a" photo={first.photo} alt={first.name} width={1080} wrap={1} />
        <Picture className="up-terrace-b" photo={second.photo} alt={second.name} width={720} wrap={2} />
        <p className="up-small">{words.samplePhoto}s</p>
      </section>

      <section className="up-visit">
        <Pin />
        <h2>
          <Rise>{place}</Rise>
        </h2>
        <address>
          {address.map((line) => (
            <span key={line}>{line}</span>
          ))}
          <span>{data.plusCode}</span>
        </address>
        <Phone />
        <p>{home.visitLine}</p>
        <Actions />
      </section>
    </Page>
  );
}
