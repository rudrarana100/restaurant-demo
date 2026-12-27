import "./up11.css";
import "./24-hours/day.css";
import "./tokens.css";
import "@/components/up11/up11.css";
import type { Metadata, Viewport } from "next";
import { Gloock, Hanken_Grotesk } from "next/font/google";
import { Shell } from "@/components/up11/shell";
import data from "../../../../data/up11";

/* Gloock for the time, the names and the headings, Hanken Grotesk for reading */
const display = Gloock({ variable: "--font-gloock", weight: "400", subsets: ["latin"] });
const body = Hanken_Grotesk({ variable: "--font-hanken", subsets: ["latin"] });

const name = `${data.nameTop} ${data.nameBottom}`;
export const metadata: Metadata = {
  title: { default: `${name}, Saharanpur`, template: `%s | ${name}` },
  description: `${data.home.line}. Open 24 hours.`,
  robots: { index: false, follow: false },
};
/* the afternoon ground; shell.tsx changes it with the hour */
export const viewport: Viewport = { themeColor: "#f8f0e3" };

export default function Up11Layout({ children }: LayoutProps<"/sample/up11">) {
  return (
    <div className={`up-fonts ${display.variable} ${body.variable}`}>
      <Shell>{children}</Shell>
    </div>
  );
}
