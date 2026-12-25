import type { Metadata } from "next";
import { Footer } from "@/components/lavassaa/footer";
import { Gallery } from "@/components/lavassaa/gallery";

export const metadata: Metadata = {
  title: "Gallery: look around Lavassaa",
  description: "Tables, candlelight and dishes. Swipe through the photographs.",
};

export default function GalleryPage() {
  return (
    <>
      <main><Gallery /></main>
      <Footer />
    </>
  );
}
