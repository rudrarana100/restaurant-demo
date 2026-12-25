import type { Metadata } from "next";
import { Footer } from "@/components/chow/footer";
import { Opening } from "@/components/chow/scene";
import { Takeaway } from "@/components/chow/takeaway";
import { scenes } from "../../../../../data/chow-and-chew";

export const metadata: Metadata = {
  title: "Takeaway: Chow&Chew, Saharanpur (Sample)",
  description: "Choose your dishes, a day and a time, and send the order on WhatsApp.",
};

export default function TakeawayPage() {
  return (
    <>
      <main>
        <Opening id="takeaway-title" img={scenes.bowls} focus="object-[center_60%]" title="Order ahead, collect hot">
          <p className="max-w-[40ch] text-base leading-relaxed lg:text-lg">Choose your dishes and a time, then send the order on WhatsApp</p>
        </Opening>
        <Takeaway />
      </main>
      <Footer />
    </>
  );
}
