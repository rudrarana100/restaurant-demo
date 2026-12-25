import { VStack } from "@astryxdesign/core/Stack";
import { Cart } from "./cart";
import { CustomCursor } from "./CustomCursor";
import { Craft } from "./craft";
import { Dough } from "./dough";
import { Faq } from "./faq";
import { Footer } from "./footer";
import { Header } from "./header";
import { Hero } from "./hero";
import { Marquee } from "./marquee";
import { Menu } from "./menu";
import { StoreProvider } from "./providers";
import { Reviews } from "./reviews";
import { ScrollProgress } from "./scroll-progress";
import { Space } from "./space";
import { TableSets } from "./table-sets";
import type { Restaurant } from "../../data/types";

export function RestaurantPage({ data, isSample = false }: { data: Restaurant; isSample?: boolean }) {
  return (
    <StoreProvider key={data.name} data={data}>
      <ScrollProgress />
      <Header isSample={isSample} />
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
    </StoreProvider>
  );
}
