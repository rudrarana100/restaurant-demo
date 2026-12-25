/* Shared helpers. Restaurant details live in data/<slug>.ts. */

export const whatsappUrl = (number: string, text: string) =>
  `https://wa.me/${number}?text=${encodeURIComponent(text)}`;

export const inr = (n: number) => `₹${n.toLocaleString("en-IN")}`;

/* an Unsplash id, or a full path / URL for the restaurant's own photo */
export const photo = (id: string, w: number) =>
  id.startsWith("/") || id.startsWith("http") ? id : `https://images.unsplash.com/${id}?auto=format&fit=crop&w=${w}&q=75`;
