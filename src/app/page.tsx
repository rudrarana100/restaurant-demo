import { VStack } from "@astryxdesign/core/Stack";
import { Cart } from "@/components/cart";
import { CustomCursor } from "@/components/CustomCursor";
import { Craft } from "@/components/craft";
import { Dough } from "@/components/dough";
import { Faq } from "@/components/faq";
import { Footer } from "@/components/footer";
import { Header } from "@/components/header";
import { Hero } from "@/components/hero";
import { Marquee } from "@/components/marquee";
import { Menu } from "@/components/menu";
import { Reviews } from "@/components/reviews";
import { ScrollProgress } from "@/components/scroll-progress";
import { Space } from "@/components/space";
import { TableSets } from "@/components/table-sets";

export default function Home() {
  return (
    <>
      <ScrollProgress />
      <Header />
      <main>
        <Hero />
        {/* opaque layer that glides over the pinned hero */}
        <VStack className="relative z-10 border-t border-hair bg-paper">
          <Marquee />
          <Craft />
          <Dough />
          <Menu />
          <TableSets />
          <Space />
          <Reviews />
          <Faq />
          <Footer />
        </VStack>
      </main>
      <Cart />
      <CustomCursor />
    </>
  );
}
