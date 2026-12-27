import data from "../../../data/up11";

const SAMPLES = "https://images.unsplash.com/";
/* a stock photo that holds the place of one of the shop's own, and is marked as such */
export const isSample = (photo: string) => photo.startsWith(SAMPLES);

export const photoFile = (photo: string, width = 640) => {
  if (isSample(photo)) return `${photo}?auto=format&fit=crop&w=${width}&q=68`;
  return photo.startsWith("http") ? photo : `/up11/${photo}`;
};

/* What the first screen of each page in the menu shows. They are fetched while the visitor is
   still on the page before, so they are there when it opens. */
export const firstPhotos = [
  ...data.shop.shelves[0].products.slice(0, 3).map((product) => product.photo),
  ...data.shop.shelves.map((shelf) => shelf.photo),
  ...data.terrace.menu.slice(0, 2).map((dish) => dish.photo),
].filter(Boolean);
