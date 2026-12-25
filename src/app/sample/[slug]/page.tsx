import { readdirSync } from "node:fs";
import path from "node:path";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { RestaurantPage } from "@/components/restaurant-page";
import type { Restaurant } from "../../../../data/types";

/* restaurants with their own folder next to this one */
const OWN_SITE = ["lavassaa.ts", "chow-and-chew.ts"];

/* every other data/<slug>.ts is a page, so a new restaurant is just a new file */
const slugs = () =>
  readdirSync(path.join(process.cwd(), "data"))
    .filter((file) => file.endsWith(".ts") && file !== "types.ts" && !OWN_SITE.includes(file))
    .map((file) => file.slice(0, -3));

export const generateStaticParams = () => slugs().map((slug) => ({ slug }));
/* unknown slugs wait for the server, so there is no loading placeholder to design */
export const instant = false;

async function load(slug: string): Promise<Restaurant> {
  if (!slugs().includes(slug)) notFound();
  return (await import(`../../../../data/${slug}`)).default;
}

export async function generateMetadata({ params }: PageProps<"/sample/[slug]">): Promise<Metadata> {
  const data = await load((await params).slug);
  return {
    title: data.meta?.title ?? data.name,
    description: data.meta?.description,
    robots: { index: false, follow: false },
  };
}

export default async function Sample({ params }: PageProps<"/sample/[slug]">) {
  const data = await load((await params).slug);
  return <RestaurantPage data={data} isSample />;
}
