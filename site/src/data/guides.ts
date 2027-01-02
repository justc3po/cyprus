// Guides: longer articles about one subject (a wine region, a set of hotels), one JSON file each in src/data/guides/.
// A guide lists places (`items`) that mostly have pages of their own elsewhere on the site: `ref` points to that page,
// and the map link, website and photo come from there. Every fact comes from the sources listed; the text is our own.
import type { GuideText } from "../i18n/guides/en";
import type { IgPost } from "./food";

export type RefKind = "winery" | "dp" | "spa" | "food" | "club" | "beach" | "golf" | "dive" | "place" | "hike" | "roof" | "cafe" | "rent" | "hotel" | "park" | "night";
/** a page (or, for places and hikes, a card) of this site: the path inside its section, "<area>/<slug>", "<slug>" or "<id>";
 * for "park", the slug of a water park page; for "rent", the slug of a car rental page ("larnaca-airport"); for "hotel", the id of a hotel in the hotel list (data/hotels/<id>.json) */
export interface Ref { kind: RefKind; path: string }
export interface Item {
  id: string;
  name: string;
  /** the place's own page here; without it the card has no link of its own, only the buttons */
  ref?: Ref;
  /** more pages of ours about the same address (its spa, restaurants, beach) */
  more?: Ref[];
  lat?: number;
  lng?: number;
  gmaps?: string;
  site?: string;
  fb?: string;
  /** card photo when the `ref` page has none: [section, town, slug] of lib/covers.ts */
  cover?: [string, string, string];
  /** drawing for this card when it has no photo (components/Arts.astro), instead of one from the guide's `art` */
  art?: string;
}
export interface Source { kind: "own" | "official" | "map" | "site" | "guide" | "news" | "listing" | "review" | "instagram"; name: string; url: string; date?: string }
/** a picture inside the text (components/Figs.astro): shown after section number `after`; the caption is in the text */
export interface Fig { id: string; file: string; after: number; by: string; page: string }
export interface Guide {
  slug: string;
  /** the section it belongs to: its front page links to the guide */
  section: "wineries" | "dp" | "places" | "beaches" | "hikes" | "food" | "night" | "clubs" | "diving";
  tone: string;
  /** drawing for an item without a photo (components/Arts.astro) */
  art: string[];
  /** header photo and card photo: a cover of lib/covers.ts */
  cover: [string, string, string];
  items: Item[];
  /** more pages of ours about the same area, listed after the text */
  links?: Ref[];
  figs?: Fig[];
  posts: IgPost[];
  sources: Source[];
  /** a guide written for readers of one language only (the Russian visa guide): published only in that language, the other URLs redirect to it */
  only?: string;
  /** the town the guide is about (a weather place slug): "More for your trip" then links to that town in each section */
  place?: string;
  /** first published, last checked */
  date: string;
  checked: string;
  text: Partial<Record<string, GuideText>>;
}
const files = import.meta.glob<{ default: unknown }>("./guides/*.json", { eager: true });
export const ALL_GUIDES = Object.values(files).map((m) => m.default as Guide);
