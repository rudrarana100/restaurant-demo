import type { Metadata } from "next";
import { Footer } from "@/components/lavassaa/footer";
import { Opening } from "@/components/lavassaa/scene";
import { Takeaway } from "@/components/lavassaa/takeaway";
import { scenes } from "../../../../../data/lavassaa";

export const metadata: Metadata = {
  title: "Takeaway from Lavassaa: drive-through and delivery",
  description: "Choose the dishes, the hour and how you want them, and send the order to Lavassaa on WhatsApp.",
};

export default function TakeawayPage() {
  return (
    <>
      <main>
        <Opening id="takeaway-title" img={scenes.hands} focus="object-[center_70%]" title="Take the table home">
          <p className="max-w-[40ch] text-base leading-relaxed lg:text-lg">Drive through on Delhi Road, or have it delivered without contact</p>
        </Opening>
        <Takeaway />
      </main>
      <Footer />
    </>
  );
}
