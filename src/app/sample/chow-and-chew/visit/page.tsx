import type { Metadata } from "next";
import { Footer } from "@/components/chow/footer";
import { Visit } from "@/components/chow/visit";

export const metadata: Metadata = {
  title: "Visit: Chow&Chew, Saharanpur (Sample)",
  description: "Open 1 PM to 11 PM every day, on Delhi-Saharanpur Road opposite Baliakheri Block.",
};

export default function VisitPage() {
  return (
    <>
      <main><Visit /></main>
      <Footer canOrder={false} />
    </>
  );
}
