import type { Metadata } from "next";
import { Footer } from "@/components/lavassaa/footer";
import { Opening } from "@/components/lavassaa/scene";
import { MenuTable } from "@/components/lavassaa/table";
import { scenes } from "../../../../../data/lavassaa";

export const metadata: Metadata = {
  title: "Menu: set your own table at Lavassaa",
  description: "Paneer satay, dal makhani, farmhouse pizza and mojitos. Put dishes on the table and send the order on WhatsApp.",
};

export default function MenuPage() {
  return (
    <>
      <main>
        <Opening id="menu-title" img={scenes.pendant} title="Set your own table">
          <p className="max-w-[40ch] text-base leading-relaxed lg:text-lg">Add dishes and send them on WhatsApp. Ask for the prices in the same message.</p>
        </Opening>
        <MenuTable />
      </main>
      <Footer />
    </>
  );
}
