import type { Metadata } from "next";
import { Footer } from "@/components/lavassaa/footer";
import { Phrases, Quotes } from "@/components/lavassaa/guests";
import { Opening } from "@/components/lavassaa/scene";
import { Score } from "@/components/lavassaa/score";
import { quiet } from "@/components/lavassaa/styles";
import data, { google, scenes } from "../../../../../data/lavassaa";

export const metadata: Metadata = {
  title: "Guests: 4.7 on Google for Lavassaa",
  description: "What guests write about Lavassaa in Saharanpur, from its Google reviews.",
};

export default function GuestsPage() {
  return (
    <>
      <main>
        <Opening id="guests-title" img={scenes.linen} title={`guests rated us ${google.score} out of 5`} figure={<Score value={google.count} className="display type-figure text-brand" />} height="min-h-[84svh]">
          <a href={data.reviewUrl} target="_blank" rel="noopener noreferrer" className={quiet}>Read them all on Google</a>
        </Opening>
        <Phrases />
        <Quotes />
      </main>
      <Footer />
    </>
  );
}
