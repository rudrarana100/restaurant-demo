import type { Metadata } from "next";
import { Celebrate } from "@/components/lavassaa/celebrate";
import { Footer } from "@/components/lavassaa/footer";
import { Opening } from "@/components/lavassaa/scene";
import { primary } from "@/components/lavassaa/styles";
import { scenes } from "../../../../../data/lavassaa";

export const metadata: Metadata = {
  title: "Celebrate at Lavassaa: anniversaries, birthdays, family dinners",
  description: "Choose the occasion, the guests and the hour, and send the plan to Lavassaa on WhatsApp.",
};

export default function CelebratePage() {
  return (
    <>
      <main>
        <Opening id="celebrate-title" img={scenes.dinner} title="Make it a night to keep" height="min-h-[84svh]">
          <p className="text-base lg:text-lg">Anniversaries, birthdays and family dinners on Delhi Road</p>
          <a href="#plan" className={primary}>Plan the evening</a>
        </Opening>
        <Celebrate />
      </main>
      <Footer canBook={false} />
    </>
  );
}
