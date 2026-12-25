import type { Metadata } from "next";
import { RestaurantPage } from "@/components/restaurant-page";
import data from "../../data/noir-ember";

export const metadata: Metadata = data.meta!;

export default function Home() {
  return <RestaurantPage data={data} />;
}
