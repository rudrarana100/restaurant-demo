/* Shared helpers. Restaurant details live in data/<slug>.ts. */

export const whatsappUrl = (number: string, text: string) =>
  `https://wa.me/${number}?text=${encodeURIComponent(text)}`;

export const inr = (n: number) => `₹${n.toLocaleString("en-IN")}`;

/* an Unsplash id (with its own crop or tone after a "?"), or a full path / URL for the restaurant's own photo */
export const photo = (id: string, w: number) => {
  if (id.startsWith("/") || id.startsWith("http")) return id;
  const [name, look] = id.split("?");
  return `https://images.unsplash.com/${name}?auto=format&fit=crop&w=${w}&q=75${look ? `&${look}` : ""}`;
};
