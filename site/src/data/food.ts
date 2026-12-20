// Restaurants of Ayia Napa: facts that do not depend on the language (texts are in src/i18n/food/<lang>.ts).
// Every fact comes from the restaurant's own pages or a published source listed in `sources`; nothing from our own
// visits (we have not eaten there). Photos stay on Instagram: a post is shown as a tile that loads Instagram's own
// embed only after a click (components/IgPost.astro), so the page itself makes no requests to Instagram.
// Research notes: site/research/ayia-napa-restaurants.md.

export interface IgPost {
  /** shortcode from instagram.com/p/<id>/ */
  id: string;
  /** account that posted it */
  by: string;
  /** ISO date of the post */
  date: string;
  /** the restaurant's own account (true) or a guest / blogger (false) */
  own: boolean;
  reel?: boolean;
  /** false when the author turned embedding off: Instagram's embed shows "link may be broken", so after "Show photos"
   *  the post stays a tile with a link */
  embed?: false;
}
export type SourceKind = "own" | "site" | "instagram" | "review" | "guide" | "listing";
export interface Source { kind: SourceKind; name: string; url: string; date?: string }
export interface Restaurant {
  slug: string;
  name: string;
  /** schema.org servesCuisine (English, as schema expects plain names) */
  cuisine: string[];
  /** year it opened, when a source gives it */
  since?: number;
  /** street address in Ayia Napa (postcode 5330) */
  street: string;
  /** "all-year" or closed in winter ("seasonal") */
  season: "all-year" | "seasonal";
  ig: string;
  site?: string;
  /** €–€€€€ as shown by the sources; leave out if no source gives prices */
  price?: "€" | "€€" | "€€€";
  posts: IgPost[];
  sources: Source[];
  /** date the facts were last checked */
  checked: string;
}

const ig = (h: string) => `https://www.instagram.com/${h}/`;

export const FOOD: Restaurant[] = [
  {
    slug: "taverna-napa",
    name: "Taverna Napa",
    cuisine: ["Cypriot", "Greek"],
    since: 1976,
    street: "Demokratias 15",
    season: "seasonal",
    ig: "tavernanapaest.1976",
    site: "https://www.tavernanapa1976.com/",
    posts: [
      { id: "DfHo-1PAdnD", by: "tavernanapaest.1976", date: "2026-10-30", own: true, reel: true },
      { id: "DdoqwergCKe", by: "dinetraveledit", date: "2026-09-23", own: false },
      { id: "DecOapSDPzZ", by: "sznt_noemi", date: "2026-10-13", own: false, embed: false },
      { id: "DfR8GKvDflE", by: "tavernanapaest.1976", date: "2026-11-03", own: true },
    ],
    sources: [
      { kind: "own", name: "@tavernanapaest.1976", url: ig("tavernanapaest.1976"), date: "2026-12-06" },
      { kind: "instagram", name: "@dinetraveledit", url: "https://www.instagram.com/p/DdoqwergCKe/", date: "2026-09-23" },
      { kind: "instagram", name: "@sznt_noemi", url: "https://www.instagram.com/p/DecOapSDPzZ/", date: "2026-10-13" },
      { kind: "site", name: "tavernanapa1976.com", url: "https://www.tavernanapa1976.com/our-story", date: "2026-11-18" },
      { kind: "site", name: "tavernanapa1976.com — menu", url: "https://www.tavernanapa1976.com/menu/food", date: "2026-11-18" },
      { kind: "listing", name: "Exodos", url: "https://www.exodos.com.cy/en-gb/food-drinks-music/restaurants/taverns/famagusta/taverna-napa/" },
    ],
    checked: "2026-12-06",
  },
  {
    slug: "vassos-psarolimano",
    name: "Vassos Psarolimano",
    cuisine: ["Seafood", "Cypriot", "Sushi"],
    since: 1962,
    street: "Archbishop Makarios III 51 (harbour)",
    season: "all-year",
    ig: "vassos_psarolimano",
    posts: [
      { id: "DdqkSnKjmTU", by: "vassos_psarolimano", date: "2026-09-24", own: true },
      { id: "DgXQ_LciAJh", by: "magdaormagie", date: "2026-11-30", own: false, embed: false },
      { id: "DgHlBFjjUl4", by: "womenshub.cyprus", date: "2026-11-24", own: false },
      { id: "DdQbNCxDKce", by: "vassos_psarolimano", date: "2026-09-13", own: true },
    ],
    sources: [
      { kind: "own", name: "@vassos_psarolimano", url: ig("vassos_psarolimano"), date: "2026-12-06" },
      { kind: "instagram", name: "@womenshub.cyprus", url: "https://www.instagram.com/p/DgHlBFjjUl4/", date: "2026-11-24" },
      { kind: "guide", name: "cyprus-faq.com", url: "https://cyprus-faq.com/en/south/entertainment/luchshie-restorany-aiya-napy" },
      { kind: "guide", name: "Cyprus Villa Retreats", url: "https://www.cyprus-villa-retreats.com/blog/3-best-restaurants-in-ayia-napa-with-sea-views", date: "2024-10-01" },
      { kind: "listing", name: "Exodos", url: "https://www.exodos.com.cy/en-gb/food-drinks-music/restaurants/taverns/famagusta/vassos-psarolimano/" },
    ],
    checked: "2026-12-06",
  },
  {
    slug: "old-village-tavern",
    name: "Old Village Tavern",
    cuisine: ["Cypriot", "Greek"],
    since: 2017,
    street: "Nissi Avenue 48",
    season: "all-year",
    ig: "oldvillagetavern",
    site: "https://oldvillagetavern.com/",
    posts: [
      { id: "C1KreTssxqh", by: "anjoon_foodsta", date: "2023-12-22", own: false },
      { id: "DYT0CgCDENC", by: "kristal_inna", date: "2026-05-13", own: false, embed: false },
      { id: "C2ac1ubt7rn", by: "whatsincypruscy", date: "2024-01-22", own: false },
    ],
    sources: [
      { kind: "review", name: "Cyprus Mail", url: "https://cyprus-mail.com/2021/10/07/restaurant-review-the-old-village-tavern-ayia-napa", date: "2021-10-07" },
      { kind: "instagram", name: "@anjoon_foodsta", url: "https://www.instagram.com/p/C1KreTssxqh/", date: "2023-12-22" },
      { kind: "review", name: "What's On Cyprus", url: "https://whatsoncy.com/2023/09/20/old-village-tavern-ayia-napa", date: "2023-09-20" },
      { kind: "site", name: "oldvillagetavern.com", url: "https://oldvillagetavern.com/" },
      { kind: "guide", name: "CyprusAlive", url: "https://www.cyprusalive.com/where-to-eat-in-ayia-napa-in-cyprus" },
      { kind: "own", name: "@oldvillagetavern", url: ig("oldvillagetavern") },
    ],
    checked: "2026-12-06",
  },
];
export const FOOD_BY_SLUG = new Map(FOOD.map((r) => [r.slug, r]));
