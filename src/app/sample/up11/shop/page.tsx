import type { Metadata } from "next";
import { Ask } from "@/components/up11/ask";
import { ShopFloor } from "@/components/up11/floor";
import { Page } from "@/components/up11/page";
import { Title } from "@/components/up11/title";
import data from "../../../../../data/up11";

export const metadata: Metadata = { title: data.shop.title };

export default function Shop() {
  return (
    <Page>
      <Title>{data.shop.title}</Title>
      <ShopFloor />
      <Ask>{data.shop.ask}</Ask>
    </Page>
  );
}
