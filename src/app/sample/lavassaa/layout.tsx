import "./lavassaa.css";
import type { Metadata, Viewport } from "next";
import { Ibarra_Real_Nova, Outfit, Tiro_Devanagari_Hindi } from "next/font/google";
import { VStack } from "@astryxdesign/core/Stack";
import { Shell } from "@/components/lavassaa/shell";

/* The name and the main heading of each page: a light italic after Joaquín Ibarra, printer to the Spanish king.
   Every other heading is Outfit, upright, in a lighter weight than the root layout loads. */
const ibarra = Ibarra_Real_Nova({ variable: "--font-ibarra", weight: "400", style: "italic", subsets: ["latin"] });
const outfit = Outfit({ variable: "--font-outfit-light", weight: ["400", "500"], subsets: ["latin"] });
const tiro = Tiro_Devanagari_Hindi({ variable: "--font-tiro", weight: "400", subsets: ["devanagari"] });

export const metadata: Metadata = { robots: { index: false, follow: false } };
/* the phone browser's own bar; --lv-obsidian, which a meta tag cannot read */
export const viewport: Viewport = { themeColor: "#121110" };

export default function LavassaaLayout({ children }: LayoutProps<"/sample/lavassaa">) {
  return (
    <VStack className={`${ibarra.variable} ${outfit.variable} ${tiro.variable} gap-0`}>
      <Shell>{children}</Shell>
    </VStack>
  );
}
