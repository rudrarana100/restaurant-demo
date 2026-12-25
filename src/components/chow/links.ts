import { whatsappUrl } from "@/lib/site";
import data, { addressLine } from "../../../data/chow-and-chew";

export const tel = `tel:${data.phone!.replaceAll(" ", "")}`;
export const directions = `https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent(addressLine)}`;
export const map = `https://www.google.com/maps?q=${encodeURIComponent(addressLine)}&z=15&output=embed`;
export const hello = whatsappUrl(data.whatsapp!, `Hello ${data.name}, I would like to place an order.`);
