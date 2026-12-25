import type { Item, Restaurant } from "./types";

const address = ["Shop-2, Blossom Kids School", "Delhi-Saharanpur Road, opposite Baliakheri Block", "Pant Vihar, Saharanpur 247001"];

/* Names, spellings and prices from the shop's menu, with one letter case throughout. Two prices are two sizes;
   the menu does not name them. Photographs are stock, each one checked to be vegetarian. */
type Row = { name: string; prices: number[]; img: string };
const card: Record<string, { label: string; rows: Row[] }> = {
  noodles: {
    label: "Noodles",
    rows: [
      { name: "Veg noodles", prices: [60, 100], img: "photo-1585398991902-337e6ab028a8?ar=1:1&crop=top,right" },
      { name: "Hakka noodles", prices: [80, 140], img: "photo-1617622141675-d3005b9067c5" },
      { name: "Singapori noodles", prices: [70, 130], img: "photo-1696950168466-12827160d5d5?ar=1:1&crop=focalpoint&fp-x=0.5&fp-y=0.49&fp-z=2" },
      { name: "Chilli garlic noodles", prices: [70, 130], img: "photo-1789990661701-ae2fa303021f" },
      { name: "Schezwan noodles", prices: [70, 120], img: "photo-1716535232835-6d56282dfe8a" },
    ],
  },
  pasta: {
    label: "Pasta",
    rows: [
      { name: "White sauce pasta", prices: [90, 160], img: "photo-1702827762413-5e65a63cf700" },
      { name: "Red sauce pasta", prices: [80, 140], img: "photo-1676300184847-4ee4030409c0" },
      { name: "Mix sauce pasta", prices: [90, 150], img: "photo-1709201417401-5c72ed84f191" },
    ],
  },
  snacks: {
    label: "Snacks",
    rows: [
      { name: "Spring roll", prices: [60, 100], img: "photo-1727344061137-0134e7e83b56" },
      { name: "Cheese corn roll", prices: [80, 150], img: "photo-1768701544400-dfa8ca509d10" },
      { name: "Mushroom duplex", prices: [110, 200], img: "photo-1767114915896-ec0baace7d33" },
      { name: "Dahi kebab", prices: [80, 140], img: "photo-1748743962749-344529994c78" },
      { name: "French fries", prices: [60, 100], img: "photo-1665117861973-fffa50c1afec" },
      { name: "French fries peri peri", prices: [70, 120], img: "photo-1714651620426-1ae32ca6b418" },
    ],
  },
  burger: {
    label: "Burger",
    rows: [
      { name: "Veg burger", prices: [40], img: "photo-1520072959219-c595dc870360" },
      { name: "Aloo tikki burger", prices: [50], img: "photo-1520073201527-6b044ba2ca9f" },
      { name: "Cheese burger", prices: [60, 70], img: "photo-1788601405384-c749fb2147f9" },
    ],
  },
  momos: {
    label: "Momos",
    rows: [
      { name: "Veg momos", prices: [50, 90], img: "photo-1795268285954-17855e98b5c6" },
      { name: "Paneer momos", prices: [70, 130], img: "photo-1795268587717-b2c1c6f4092d" },
      { name: "Kurkure momos", prices: [80, 150], img: "photo-1585398991902-337e6ab028a8?ar=1:1&crop=bottom,left" },
    ],
  },
  chinese: {
    label: "Chinese",
    rows: [
      { name: "Manchurian", prices: [80, 140], img: "photo-1577186912275-4f74c57458ef" },
      { name: "Chilly paneer", prices: [100, 190], img: "photo-1690401767645-595de0e0e5f8" },
      { name: "Chilly mushroom", prices: [120, 190], img: "photo-1652282557988-f19b23769c39" },
      { name: "Chilly potato", prices: [70, 120], img: "photo-1565310022184-f23a884f29da" },
      { name: "Honey chilly potato", prices: [80, 140], img: "photo-1773620495518-3c066e8aca5f" },
      { name: "Veg fried rice", prices: [80, 130], img: "photo-1788603907381-018a23c26c81" },
      { name: "Burnt garlic fried rice", prices: [90, 150], img: "photo-1664717698774-84f62382613b" },
      { name: "Crispy corn", prices: [80, 140], img: "photo-1708782344330-44ca4786d1e5" },
    ],
  },
  sandwich: {
    label: "Sandwich",
    rows: [
      { name: "Mexican grilled sandwich", prices: [70], img: "photo-1528735602780-2552fd46c7af" },
      { name: "Paneer grilled sandwich", prices: [90], img: "photo-1528736235302-52922df5c122" },
    ],
  },
  soup: {
    label: "Soup",
    rows: [
      { name: "Veg clear soup", prices: [80], img: "photo-1625937712842-061738bb1e2a" },
      { name: "Lemon coriander soup", prices: [70], img: "photo-1680359870872-2ed4e89af3b9" },
      { name: "Hot n sour soup", prices: [70], img: "photo-1781332152758-8cb1d61f2192" },
      { name: "Manchow soup", prices: [70], img: "photo-1587727547527-d4a6231b6840" },
      { name: "Sweet corn soup", prices: [70], img: "photo-1781332152789-2165582fddb6" },
    ],
  },
};

export type Size = Item & { price: number };
export type ChowDish = { id: string; cat: string; name: string; img: string; sizes: Size[] };

const slug = (text: string) => text.toLowerCase().replaceAll(" ", "-");

/* every dish once, with one orderable line per size */
export const dishes: ChowDish[] = Object.entries(card).flatMap(([cat, { rows }]) =>
  rows.map(({ name, prices, img }) => {
    const id = slug(name);
    const sizes = prices.map((price) => ({ id: `${id}-${price}`, cat, name: prices.length > 1 ? `${name} (₹${price})` : name, price, img }));
    return { id, cat, name, img, sizes };
  }),
);
export const dishOf = (id: string) => dishes.find((d) => d.id === id)!;

const data: Restaurant = {
  name: "Chow&Chew",
  wordmark: "Chow&Chew",
  meta: {
    title: "Chow&Chew, Saharanpur: Your Daily Chow (Sample)",
    description: "Pure veg noodles, momos, pasta, Chinese and snacks on Delhi-Saharanpur Road. See the menu and order on WhatsApp.",
  },
  cuisine: "Your Daily Chow",
  phone: "+91 72481 50812",
  whatsapp: "917248150812",
  address,
  hours: [{ label: "Every day", days: [0, 1, 2, 3, 4, 5, 6], open: "13:00", close: "23:00", lastTable: "22:00" }],
  categories: Object.entries(card).map(([id, { label }]) => ({ id, label })),
  menu: dishes.flatMap((d) => d.sizes),
  photoNote: "Food photographs are stock, from Unsplash, not the shop's own",
};

export default data;

export const services = ["Dine in", "Takeaway", "Party orders"];
export const addressLine = address.join(", ");

/* Stock pictures between the dishes. */
export const scenes = {
  kitchen: "photo-1605582763495-007ea9023768?sat=-15&bri=-6",
  spread: "photo-1585398991902-337e6ab028a8",
  table: "photo-1696950168466-12827160d5d5?bri=-10",
  bowls: "photo-1789990661705-e3e3764971e2?bri=-8",
  momos: "photo-1795268587717-b2c1c6f4092d",
};

/* the gallery row, in order. An entry with a dish takes its picture and name from the menu. */
export const gallery: { dish?: string; img?: string; alt?: string; isWide?: boolean }[] = [
  { dish: "veg-momos", isWide: true },
  { dish: "hakka-noodles" },
  { dish: "paneer-momos", isWide: true },
  { dish: "chilly-paneer" },
  { img: scenes.spread, alt: "Noodles with fried momos" },
  { dish: "singapori-noodles", isWide: true },
  { dish: "manchurian" },
  { dish: "mexican-grilled-sandwich", isWide: true },
  { dish: "aloo-tikki-burger" },
  { dish: "burnt-garlic-fried-rice", isWide: true },
  { dish: "hot-n-sour-soup" },
];
