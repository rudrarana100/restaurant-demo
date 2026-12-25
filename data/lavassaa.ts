import type { Restaurant } from "./types";

const data: Restaurant = {
  name: "Lavassaa",
  wordmark: "Lavassaa",
  meta: {
    title: "Lavassaa, Saharanpur: open eleven to midnight",
    description: "North Indian, Chinese and Continental on Delhi Road, Saharanpur. Pick an hour and book your table on WhatsApp.",
  },
  cuisine: "North Indian, Chinese and Continental",
  phone: "+91 97590 00218",
  whatsapp: "919759000218",
  address: ["Delhi Road, near Hasanpur Chowk", "Saharanpur, Uttar Pradesh 247001"],
  hours: [{ label: "Every day", days: [0, 1, 2, 3, 4, 5, 6], open: "11:00", close: "00:00", lastTable: "23:00" }],
  reviewUrl: "https://www.google.com/maps/search/?api=1&query=Lavassaa+Restaurant+Saharanpur",
  menuHref: "/sample/lavassaa/menu",
  categories: [
    { id: "indian", label: "Indian" },
    { id: "italian", label: "Pizza and pasta" },
    { id: "drinks", label: "Drinks" },
  ],
  /* Stock photos. Replace with the restaurant's own, then remove photoNote and the credit in the footer. */
  menu: [
    { id: "dal-makhani", cat: "indian", name: "Dal Makhani", img: "photo-1789983665266-f1a6ea13b311?bri=-10&sat=-18" },
    { id: "chaap-tikka", cat: "indian", name: "Chaap Tikka Tawa Garlic", img: "photo-1793093399980-78c115de8377?bri=-16&sat=-12" },
    { id: "paneer-satay", cat: "indian", name: "Lavassaa Paneer Satay", img: "photo-1797855383677-1b499e1738f5" },
    { id: "farmhouse-pizza", cat: "italian", name: "Farmhouse Pizza", img: "photo-1513104890138-7c749659a591" },
    { id: "pasta", cat: "italian", name: "Pasta", img: "photo-1669717735312-2d085c36a09e" },
    { id: "virgin-mojito", cat: "drinks", name: "Virgin Mojito", img: "https://upload.wikimedia.org/wikipedia/commons/thumb/1/13/Fresh_Mojito_Premium.jpg/960px-Fresh_Mojito_Premium.jpg" },
    { id: "latte", cat: "drinks", name: "Latte", img: "photo-1497636577773-f1231844b336" },
  ],
  photoNote: "Representative stock photos, not Lavassaa's own rooms or dishes",
};

export default data;

/* From the Google listing, December 2026. Update together. */
export const google = {
  score: 4.7,
  count: 1313,
  /* how many reviews use the phrase */
  phrases: [
    { text: "polite staff", count: 47 },
    { text: "live music", count: 5 },
    { text: "farmhouse pizza", count: 2 },
  ],
  /* real reviews, shown without the guests' names */
  quotes: [
    { when: "Anniversary dinner", text: "The vibes are so cozy. The food is top notch. And staff was amazing. They took such good care of us." },
    { when: "10th wedding anniversary", text: "Had an amazing experience." },
  ],
};

export const services = ["Dine-in", "Drive-through", "No-contact delivery"];
export const plusCode = "WGQQ+GV Saharanpur";
/* The rooms, tables and hands around the food. Stock too. */
export const scenes = {
  corner: "photo-1766832255363-c9f060ade8b0?sat=-20",
  candle: "photo-1666600638841-4fe4a01ae260?sat=-15",
  linen: "photo-1775340965436-55ddbea71d8f?sat=-15",
  dinner: "photo-1797395548037-e49be6c4326f?sat=-45&bri=-8",
  flowers: "photo-1752888016122-cc0059408ce5?sat=-25&bri=-8",
  hands: "photo-1775513153018-0c7ac7899751?sat=-15&bri=-8",
  pendant: "photo-1770816307862-fd9e4940e6b6?sat=-25",
};
/* the gallery row, in order. An entry with a dish takes its picture and name from the menu. */
export const gallery: { dish?: string; img?: string; alt?: string; isWide?: boolean }[] = [
  { img: scenes.corner, alt: "White tablecloths and wood", isWide: true },
  { dish: "paneer-satay" },
  { img: scenes.candle, alt: "A candle on a round table", isWide: true },
  { dish: "dal-makhani" },
  { img: scenes.linen, alt: "Warm light on white linen", isWide: true },
  { img: scenes.hands, alt: "Finishing a plate by hand" },
  { img: scenes.dinner, alt: "A table laid for dinner", isWide: true },
  { dish: "farmhouse-pizza" },
  { img: scenes.flowers, alt: "Flowers by candlelight" },
  { img: scenes.pendant, alt: "Pendant lamps over the tables", isWide: true },
  { dish: "latte" },
];
export const credits = [
  { name: "Rjcastillo", licence: "CC BY-SA 4.0", href: "https://commons.wikimedia.org/wiki/File:Fresh_Mojito_Premium.jpg" },
];
