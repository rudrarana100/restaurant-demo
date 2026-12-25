import type { Metadata } from "next";
import { Party } from "@/components/chow/party";
import { Footer } from "@/components/chow/footer";
import { Opening } from "@/components/chow/scene";
import { primary } from "@/components/chow/styles";
import { scenes } from "../../../../../data/chow-and-chew";

export const metadata: Metadata = {
  title: "Party orders: Chow&Chew, Saharanpur (Sample)",
  description: "Choose the occasion, guests and time, and send the party order on WhatsApp.",
};

export default function PartyPage() {
  return (
    <>
      <main>
        <Opening id="party-title" img={scenes.momos} title="Food for the whole party" height="min-h-[84svh]">
          <p className="max-w-[32ch] text-base leading-relaxed lg:max-w-none lg:text-lg">Noodles, momos, Chinese and snacks, all pure veg</p>
          <a href="#plan" className={primary}>Plan a party order</a>
        </Opening>
        <Party />
      </main>
      <Footer canOrder={false} />
    </>
  );
}
