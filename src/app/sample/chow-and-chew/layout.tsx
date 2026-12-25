import "./chow.css";
import type { Metadata, Viewport } from "next";
import { Newsreader } from "next/font/google";
import { VStack } from "@astryxdesign/core/Stack";
import { Shell } from "@/components/chow/shell";

/* Only for the name in the hero. Everything else is the site's own Outfit and Plus Jakarta Sans, from the root layout. */
const newsreader = Newsreader({ variable: "--font-newsreader", style: "italic", axes: ["opsz"], subsets: ["latin"] });

export const metadata: Metadata = { robots: { index: false, follow: false } };
/* the phone browser's own bar; --cc-obsidian, which a meta tag cannot read */
export const viewport: Viewport = { themeColor: "#121110" };

export default function ChowLayout({ children }: LayoutProps<"/sample/chow-and-chew">) {
  return (
    <VStack className={`${newsreader.variable} gap-0`}>
      <Shell>{children}</Shell>
    </VStack>
  );
}
