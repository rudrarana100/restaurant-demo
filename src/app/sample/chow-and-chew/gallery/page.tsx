import type { Metadata } from "next";
import { Footer } from "@/components/chow/footer";
import { Gallery } from "@/components/chow/gallery";

export const metadata: Metadata = {
  title: "Gallery: Chow&Chew, Saharanpur (Sample)",
  description: "Noodles, momos and Chinese dishes from the menu, in pictures.",
};

export default function GalleryPage() {
  return (
    <>
      <main><Gallery /></main>
      <Footer />
    </>
  );
}
