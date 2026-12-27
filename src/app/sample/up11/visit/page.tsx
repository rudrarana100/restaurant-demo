import type { Metadata } from "next";
import { CallButton, DirectionsButton } from "@/components/up11/actions";
import { Phone } from "@/components/up11/ask";
import { MapButton, PlusCode } from "@/components/up11/find";
import { Page } from "@/components/up11/page";
import { Slot } from "@/components/up11/picture";
import { Pin } from "@/components/up11/pin";
import { Rise } from "@/components/up11/rise";
import { Street } from "@/components/up11/street";
import { Title } from "@/components/up11/title";
import data from "../../../../../data/up11";

const { visit, home } = data;
const [place, ...address] = data.address;
export const metadata: Metadata = { title: visit.title };

export default function Visit() {
  return (
    <Page>
      <Title>{visit.title}</Title>
      <section className="up-find">
        <Pin />
        <h2>
          <Rise>{place}</Rise>
        </h2>
        <address>
          {address.map((line) => (
            <span key={line}>{line}</span>
          ))}
        </address>
        <div className="up-actions">
          <DirectionsButton variant="primary" />
          <MapButton />
        </div>
      </section>
      <div className="up-pair">
        <Slot {...visit.photo}>
          <div className="up-slot-art">
            <Street isWide />
          </div>
        </Slot>
        <section className="up-code">
          <PlusCode />
        </section>
      </div>
      <section className="up-call">
        <Phone />
        <p>{home.visitLine}</p>
        <div className="up-actions">
          <CallButton />
        </div>
      </section>
    </Page>
  );
}
