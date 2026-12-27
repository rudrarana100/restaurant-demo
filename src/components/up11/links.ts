import data from "../../../data/up11";

export const HOME = "/sample/up11";
export const SHOP = `${HOME}/shop`;
export const HOURS = `${HOME}/24-hours`;
export const TERRACE = `${HOME}/terrace`;
export const VISIT = `${HOME}/visit`;

export const PAGES = [
  { href: SHOP, label: data.links.shop },
  { href: HOURS, label: data.links.hours },
  { href: TERRACE, label: data.links.terrace },
  { href: VISIT, label: data.links.visit },
];

export const CALL = `tel:${data.phone.replace(/[^+\d]/g, "")}`;
const place = encodeURIComponent(data.plusCode);
/* Google documents this address: it opens the Maps app on a phone */
export const DIRECTIONS = `https://www.google.com/maps/dir/?api=1&destination=${place}`;
/* and does not document this one, which shows a map without a key. If it ever stops working,
   the dialog around it still has its directions button. */
export const MAP = `https://www.google.com/maps?q=${place}&z=17&output=embed`;
