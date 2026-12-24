/* Everything a restaurant owner would change lives in this file. */

export type Hours = { label: string; days: number[]; open?: string; close?: string; lastTable?: string };

export const SITE = {
  name: "Noir & Ember",
  wordmark: "NOIR & EMBER",
  whatsapp: "919999999999",
  address: ["12 Lantern Lane, Indiranagar", "Bengaluru 560038"],
  /* days: 0 is Sunday. No times means closed. lastTable is the latest booking the planner offers. */
  hours: [
    { label: "Tuesday to Friday", days: [2, 3, 4, 5], open: "12:00", close: "23:00", lastTable: "22:00" },
    { label: "Saturday and Sunday", days: [6, 0], open: "09:00", close: "23:30", lastTable: "22:00" },
    { label: "Monday", days: [1] },
  ] as Hours[],
  maxGuests: 12,
  reviewUrl: "https://www.google.com/maps/search/?api=1&query=Noir+%26+Ember+Indiranagar",
} as const;

export const whatsappUrl = (text: string) =>
  `https://wa.me/${SITE.whatsapp}?text=${encodeURIComponent(text)}`;

export const inr = (n: number) => `₹${n.toLocaleString("en-IN")}`;

export const photo = (id: string, w: number) =>
  `https://images.unsplash.com/${id}?auto=format&fit=crop&w=${w}&q=75`;

export type Category = "signature" | "wood" | "coffee" | "dessert";

export const CATEGORIES: { id: Category; label: string }[] = [
  { id: "signature", label: "Signatures" },
  { id: "wood", label: "Wood-Fired" },
  { id: "coffee", label: "Coffee & Brews" },
  { id: "dessert", label: "Desserts" },
];

export type Item = {
  id: string;
  cat: Category;
  name: string;
  note: string;
  price: number;
  img: string;
};

/* The kitchen is fully vegetarian and eggless. Cheeses are made without animal rennet. */
export const MENU: Item[] = [
  { id: "tagliatelle", cat: "signature", name: "Black Truffle Tagliatelle", note: "Eggless hand-cut ribbons, cultured butter, shaved truffle.", price: 620, img: "photo-1643644598156-858b6d62405b" },
  { id: "beetburger", cat: "signature", name: "Smoked Beetroot Burger", note: "Beetroot and bean patty, avocado, lime, brioche without egg.", price: 420, img: "photo-1696935257184-ba98833e97fa" },
  { id: "risotto", cat: "signature", name: "Wild Mushroom Risotto", note: "Arborio rice, porcini stock, thyme and aged cheese.", price: 560, img: "photo-1680420574628-225def8eea0a" },
  { id: "burrata", cat: "signature", name: "Burrata & Charred Tomato", note: "Fresh burrata, blistered tomatoes, balsamic and basil oil.", price: 520, img: "photo-1649400454485-b8ad827f929d" },

  { id: "margherita", cat: "wood", name: "Sourdough Margherita", note: "San Marzano tomato, fior di latte, basil, 48-hour crust.", price: 480, img: "photo-1622880833523-7cf1c0bd4296" },
  { id: "rocket", cat: "wood", name: "Rocket & Mozzarella", note: "Buffalo mozzarella, peppery rocket, cold-pressed olive oil.", price: 560, img: "photo-1677175330285-7f73c8311f12" },
  { id: "nera", cat: "wood", name: "Black Truffle Bianca", note: "White base, fior di latte, truffle and cracked pepper.", price: 640, img: "photo-1677175245494-dc306351b541" },
  { id: "bianca", cat: "wood", name: "Roast Garlic Bianca", note: "Slow-roasted garlic, rosemary, sea salt, three cheeses.", price: 390, img: "photo-1677175264791-289008e82d4b" },

  { id: "pourover", cat: "coffee", name: "Single-Origin Pour Over", note: "Chikmagalur arabica, brewed to order, served black.", price: 320, img: "photo-1587955245893-389f2215c6eb" },
  { id: "latte", cat: "coffee", name: "Rosetta Latte", note: "Double shot of house espresso with silky steamed milk.", price: 240, img: "photo-1593443320739-77f74939d0da" },
  { id: "coldbrew", cat: "coffee", name: "Slow Cold Brew", note: "Steeped eighteen hours, poured over ice with cream.", price: 280, img: "photo-1592663527359-cf6642f54cff" },
  { id: "espresso", cat: "coffee", name: "House Espresso", note: "Cocoa and jaggery finish from a small-batch roast.", price: 180, img: "photo-1602094689189-a7cb72dc1ff9" },

  { id: "cheesecake", cat: "dessert", name: "Vanilla Bean Cheesecake", note: "Eggless and slow-set, with fresh berries.", price: 420, img: "photo-1524351199678-941a58a3df50" },
  { id: "tiramisu", cat: "dessert", name: "House Tiramisu", note: "Eggless mascarpone, espresso sponge, dark cocoa.", price: 360, img: "photo-1785389593866-a6f454865756" },
  { id: "fondant", cat: "dessert", name: "Molten Chocolate Fondant", note: "Eggless, 70% dark chocolate with a warm centre.", price: 390, img: "photo-1505252929202-c4f39cda4d49" },
  { id: "basque", cat: "dessert", name: "Burnt Basque Cheesecake", note: "Eggless, deeply caramelised top, soft centre.", price: 440, img: "photo-1773632996592-e150b9ed5059" },
];

/* The four dishes on the hero. `focus` keeps the subject in frame on tall screens. */
const hero = [
  { id: "margherita", line: "Forty-eight hours of sourdough, ninety seconds over open flame.", img: "photo-1622880833523-7cf1c0bd4296", focus: "object-[42%_center]" },
  { id: "tagliatelle", line: "Eggless ribbons, cultured butter and truffle shaved at the table.", img: "photo-1642354609876-5386fea5e7fc", focus: "object-[38%_center]" },
  { id: "pourover", line: "Chikmagalur arabica, poured slowly and served black.", img: "photo-1587955245893-389f2215c6eb", focus: "object-center" },
  { id: "cheesecake", line: "Eggless, slow-set and finished with fresh berries.", img: "photo-1524351199678-941a58a3df50", focus: "object-center" },
];

export const HERO = hero.map((h) => ({ ...h, item: MENU.find((m) => m.id === h.id)! }));

export const MARQUEE = [
  "48-HOUR SOURDOUGH",
  "450°C WOOD OVEN",
  "SINGLE-ORIGIN ROASTS",
  "100% PURE VEGETARIAN",
  "0% COMMISSION DIRECT ORDERING",
];

export const CRAFT = {
  img: "photo-1579751626657-72bc17010498",
  alt: "A blistered margherita resting in front of the wood oven flames",
  stats: [
    { value: 48, unit: "h", label: "Cold fermentation" },
    { value: 90, unit: "s", label: "Open flame bake" },
    { value: 100, unit: "%", label: "Vegetarian and eggless" },
  ],
};

export const GALLERY = [
  { img: "photo-1590846406792-0adc7f938f1d", caption: "The dining room after dark", alt: "Dark dining room with glowing pendant lamps and wooden tables" },
  { img: "photo-1442512595331-e89e73853f31", caption: "A slow pour at the coffee bar", alt: "Hot water poured from a kettle over a glass coffee brewer" },
  { img: "photo-1513104890138-7c749659a591", caption: "Fresh from the wood oven", alt: "Sliced cheese pizza on a wooden table with rosemary and tomatoes" },
];

/* PLACEHOLDER reviews. Before launch, replace the rating and quotes with real
   ones from Google, then set isSample to false to remove the on-page note. */
export const REVIEWS = {
  isSample: true,
  rating: "4.9",
  quotes: [
    { name: "Ananya R.", ordered: "Sourdough Margherita", text: "The crust is blistered, a little sour and very light. We ordered a second one before finishing the first." },
    { name: "Karthik M.", ordered: "Black Truffle Tagliatelle", text: "A truffle pasta I can order without asking what is in it. No egg, and nothing missing." },
    { name: "Meher S.", ordered: "Single-Origin Pour Over", text: "I come for the pour over and stay for the Basque cheesecake. Ordering on WhatsApp took a minute." },
  ],
};

/* The dough scrubber runs from hour 0 to hour 48, then through 90 seconds in the oven. */
export const DOUGH_STAGES = [
  { from: 0, title: "Mixed", text: "Flour, water, salt and starter. The dough is small, tight and dense." },
  { from: 4, title: "Cold rest", text: "It goes into the cold, where everything slows down and the flavour has time to build." },
  { from: 26, title: "Open crumb", text: "Gas stretches the dough from inside. It relaxes, and the sourness deepens." },
  { from: 48, title: "Stretched", text: "Opened by hand from the middle, so the air moves out into the rim." },
  { from: 50, title: "In the fire", text: "On the oven floor at 450°C. The rim lifts first, then it blisters." },
  { from: 57, title: "Ready", text: "Ninety seconds after going in, it comes out as the Sourdough Margherita." },
];

/* Ready-made orders. Prices come from MENU, so they never drift. */
export const SETS = [
  { id: "coffee", name: "Coffee and cake", guests: "For two", items: [["pourover", 1], ["latte", 1], ["basque", 1]] },
  { id: "dinner", name: "Dinner by the oven", guests: "For two", items: [["burrata", 1], ["margherita", 1], ["tagliatelle", 1], ["tiramisu", 1]] },
  { id: "table", name: "The full table", guests: "For four", items: [["burrata", 1], ["margherita", 1], ["nera", 1], ["risotto", 1], ["tagliatelle", 1], ["fondant", 2]] },
].map((set) => ({
  ...set,
  lines: set.items.map(([id, qty]) => ({ item: MENU.find((m) => m.id === id)!, qty: qty as number })),
}));

export const FAQ = [
  { q: "Is everything vegetarian and eggless?", a: "Yes, the whole menu. That includes the pasta, the burger brioche and every dessert." },
  { q: "Do the cheeses contain animal rennet?", a: "No. Every cheese we use is made without animal rennet." },
  { q: "How does ordering on WhatsApp work?", a: "Add dishes here and open your order. One tap writes the message with your dishes and the total, and you send it to us from your own WhatsApp." },
  { q: "When do I pay?", a: "At the restaurant or on delivery. This website never takes a payment." },
  { q: "What if I have an allergy?", a: "Write it in the WhatsApp message before you send your order, so the kitchen can answer you first." },
];
