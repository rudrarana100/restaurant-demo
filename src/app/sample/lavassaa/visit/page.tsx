import type { Metadata } from "next";
import { Footer } from "@/components/lavassaa/footer";
import { Visit } from "@/components/lavassaa/visit";

export const metadata: Metadata = {
  title: "Visit Lavassaa: Delhi Road, Saharanpur",
  description: "Open every day from 11 am to midnight near Hasanpur Chowk. Book a table on WhatsApp or get directions.",
};

export default function VisitPage() {
  return (
    <>
      <main><Visit /></main>
      <Footer canBook={false} />
    </>
  );
}
