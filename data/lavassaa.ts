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
    { id: "dal-makhani", name: "Dal Makhani" },
    { id: "chaap-tikka", name: "Chaap Tikka Tawa Garlic" },
    { id: "paneer-satay", name: "Lavassaa Paneer Satay" },
  ],
  footerTitle: "Visit Lavassaa",
};

export default data;
