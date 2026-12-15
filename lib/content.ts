/* ---------- content you can edit ---------- */

export type Drink = { name: string; price: number; rating: number };
export type MenuTab = { key: string; label: string; items: Drink[] };

const d = (name: string, price: number, rating: number): Drink => ({ name, price, rating });

/** Images are read from /public/images/menu-{key}-{n}.webp (n = 1..6). */
export const MENU: MenuTab[] = [
  {
    key: "popular",
    label: "Favourites",
    items: [d("Oat Drift Latte", 6.5, 4.8), d("Midnight Pour", 5.75, 4.7), d("Amber Cream", 6.25, 4.6), d("Mocha Tide", 6.95, 4.9), d("Apricot Ice", 5.95, 4.5), d("Praline Crown", 7.5, 4.8)],
  },
  {
    key: "coldbrew",
    label: "Cold brew",
    items: [d("Eighteen Hour", 5.5, 4.9), d("Cream Cap Brew", 6.25, 4.7), d("Orange Peel Brew", 6.5, 4.6), d("Nitro Swirl", 6.75, 4.8), d("Maple Steep", 6.25, 4.7), d("Honey Slow Drip", 6.5, 4.5)],
  },
  {
    key: "frappe",
    label: "Frappés",
    items: [d("Caramel Blizzard", 7.25, 4.8), d("Dark Cocoa Frost", 7.25, 4.7), d("Cookie Crumble", 7.5, 4.9), d("Matcha Cloud", 7.5, 4.6), d("Toffee Blush", 7.25, 4.5), d("Hazel Drizzle", 7.75, 4.8)],
  },
];

export const REVIEWS: string[] = [
  "Sample review. A short, specific quote about a favourite drink works best in this card.",
  "Sample review. Two or three sentences fit here comfortably before the card starts to feel crowded.",
  "Sample review. Use this one for a comment about the space, the staff or the service.",
];

export const FAQ: [question: string, answer: string][] = [
  ["What makes your cold brew different?", "We steep it for eighteen hours in cold water, so it comes out smooth and naturally sweet instead of sharp."],
  ["Can I order ahead or get delivery?", "Yes. Order online for collection, or choose delivery at checkout if you are nearby."],
  ["Where do your beans come from?", "From growers whose coffee we have tasted ourselves. The current origin is always on the board by the till."],
  ["Is there anything without coffee?", "Plenty. Try the matcha frappé, iced chocolate, or whichever tea we have on that week."],
  ["Can I bring a laptop?", "Of course. There are sockets along the back wall and the wifi code is on your receipt."],
];

export const WORDS: string[] = ["Pour slow", "Sip cold", "Stay a while", "Roast deep"];

/** Path to the brand film, e.g. "/images/film.mp4". Leave empty to show the placeholder. */
export const FILM_VIDEO = "";

/* ------------------------------------------ */
