import type { Metadata } from "next";
import { Footer } from "@/components/chow/footer";
import { Opening } from "@/components/chow/scene";
import { MenuTable } from "@/components/chow/table";
import { scenes } from "../../../../../data/chow-and-chew";

export const metadata: Metadata = {
  title: "Menu: Chow&Chew, Saharanpur (Sample)",
  description: "Noodles, pasta, snacks, burger, momos, Chinese, sandwiches and soup, all pure veg. Order on WhatsApp.",
};

export default function MenuPage() {
  return (
    <>
      <main>
        <Opening id="menu-title" img={scenes.table} title="The full menu">
          <p className="max-w-[40ch] text-base leading-relaxed lg:text-lg">Every dish is pure veg. Add what you like and send the order on WhatsApp.</p>
        </Opening>
        <MenuTable />
      </main>
      <Footer />
    </>
  );
}
