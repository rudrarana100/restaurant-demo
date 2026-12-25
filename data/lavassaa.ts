import type { Restaurant } from "./types";

const data: Restaurant = {
  name: "Lavassaa",
  wordmark: "LAVASSAA",
  meta: { title: "Lavassaa · Sample" },
  cuisine: "North Indian, Chinese, Continental",
  phone: "+91 97590 00218",
  whatsapp: "919759000218",
  address: ["Delhi Road, near Hasanpur Chowk", "Saharanpur 247001"],
  hours: [{ label: "Every day", days: [0, 1, 2, 3, 4, 5, 6], open: "11:00", close: "00:00", lastTable: "23:00" }],
  menu: [
    { id: "dal-makhani", name: "Dal Makhani", img: "photo-1789983665266-f1a6ea13b311" },
    { id: "chaap-tikka", name: "Chaap Tikka Tawa Garlic", img: "photo-1793093399980-78c115de8377" },
    { id: "paneer-satay", name: "Lavassaa Paneer Satay", img: "photo-1797855383677-1b499e1738f5" },
  ],
  /* Stock photos from Unsplash. Replace with the restaurant's own, then remove photoNote. */
  photoNote: "Representative stock photos, not Lavassaa's own dishes",
  hero: [
    { id: "dal-makhani", img: "photo-1789983665266-f1a6ea13b311" },
    { id: "chaap-tikka", img: "photo-1793093399980-78c115de8377" },
    { id: "paneer-satay", img: "photo-1797855383677-1b499e1738f5" },
  ],
  footerTitle: "Visit Lavassaa",
};

export default data;
