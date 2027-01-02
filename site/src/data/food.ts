// Restaurants: facts and texts, one JSON file per restaurant in src/data/restaurants/<town>/<slug>.json, and one
// _hub.json per town (English name, links to the weather and car rental pages, and the town hub texts by language).
// Every fact comes from the restaurant's own pages or a published source listed in `sources`; nothing from our own
// visits (we have not eaten there). Photos stay on Instagram: the page shows our sentence about the posts and loads
// Instagram's own embeds only after a click (components/IgPost.astro), so the page itself makes no requests to Instagram.
// Research notes: site/research/ (not published).
import type { RestaurantText } from "../i18n/food/en";
import type { CafeKind } from "./cafes";
import { markByReels } from "./reels";

export interface IgPost {
  /** shortcode from instagram.com/p/<id>/ */
  id: string;
  /** account that posted it */
  by: string;
  /** ISO date of the post; empty when it is not known (the date is then not shown) */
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
/** cypriot: tavernas, meze, home cooking · fish · breakfast: breakfast or brunch is a real part of the menu · modern: modern
 *  and creative cooking · meat: steak, grill, souvlaki, burgers · italian · asian · world: any other cuisine · bar: drinks first */
export type FoodKind = "cypriot" | "fish" | "breakfast" | "modern" | "meat" | "italian" | "asian" | "world" | "bar";
export interface Restaurant {
  slug: string;
  name: string;
  /** schema.org servesCuisine (English, as schema expects plain names) */
  cuisine: string[];
  /** what one can eat there, the main thing first: drives the filter above the list and the chips on the card */
  food: FoodKind[];
  /** also a café or a bakery: the page is then listed in /cafes/ too, under these kinds (data/cafes.ts) */
  cafe?: CafeKind[];
  /** the "Editors' choice" mark, for two reasons: picked from a round-up the site owner sent (bloggers' lists, the Check In Cyprus awards),
   *  or a Google rating of 4.8 or more on the food-blog reel list the owner asked to cover in full (Dec 2026). The rating itself is never shown */
  pick?: true;
  /** the room was made by a named architect or designer and picked out by people of the trade: the "Designer interior" mark;
   *  `by` is shown on the page only when a source other than the round-up names the designer */
  design?: { by?: string };
  /** the "Desserts" mark: food bloggers single the place out for its desserts in a round-up the owner sent (a café page carries it too) */
  dessert?: true;
  /** year it opened, when a source gives it */
  since?: number;
  /** town slug: the folder under src/data/restaurants/ */
  town: string;
  /** street address in the town */
  street: string;
  /** "all-year", closed in winter ("seasonal"), or "unknown" when no source says (no badge is shown then) */
  season: "all-year" | "seasonal" | "unknown";
  /** Instagram handle; "" when the place has no account (no Instagram row, no photos block) */
  ig: string;
  site?: string;
  /** its own Facebook page, for a place that has no website: the website button then leads there */
  fb?: string;
  /** slug of its beach club page in the same area, when the restaurant's own slug is different (Antasia) */
  club?: string;
  /** Google Maps place (CID, the decimal number of maps.google.com/?cid=…), found by hand; without it the map link is a search */
  gmaps?: string;
  /** €–€€€€ as shown by the sources; leave out if no source gives prices */
  price?: "€" | "€€" | "€€€";
  postcode?: string;
  /** part of town, or distance from it ("Kato Paphos harbour", "Neo Chorio, 3 km from Latchi") */
  area?: string;
  phone?: string;
  posts: IgPost[];
  sources: Source[];
  /** date the facts were last checked */
  checked: string;
  /** texts by language; a restaurant is published only when it has every language of the section */
  text: Partial<Record<string, RestaurantText>>;
}

export interface TownText {
  /** breadcrumb ("Restaurants in Ayia Napa") */
  crumb: string;
  h1: string;
  seoTitle: string;
  desc: string;
  lead: string;
  /** heading of the "other restaurants" list on a restaurant page, and of the links box on the town hub */
  more: string;
  near: string;
}
export interface Town {
  slug: string;
  /** English name (schema.org address, Google Maps search) */
  name: string;
  /** place slug of the weather page and of the car rental page, when there is one */
  weather?: string;
  rent?: string;
  /** default postcode for its restaurants */
  postcode?: string;
  text: Partial<Record<string, TownText>>;
}

const files = import.meta.glob<{ default: unknown }>("./restaurants/*/*.json", { eager: true });
const entries = Object.entries(files).map(([path, m]) => [path, m.default] as const);
export const ALL_TOWNS = entries.filter(([p]) => p.endsWith("/_hub.json")).map(([, d]) => d as Town);
export const ALL_RESTAURANTS = markByReels(entries.filter(([p]) => !p.split("/").pop()!.startsWith("_")).map(([, d]) => d as Restaurant));
