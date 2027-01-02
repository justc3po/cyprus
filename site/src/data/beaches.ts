// Beaches: facts and texts, one JSON file per beach in src/data/beaches/<area>/<slug>.json and one _hub.json per area.
// Every fact comes from a published source listed in `sources` (the Blue Flag list, visitcyprus, OpenStreetMap, the
// press); we have not swum there on the portal's behalf, so no ratings and no "we tried". Photos stay on Instagram and
// load only after a click (components/IgPost.astro), as on the restaurant and spa pages. Research brief:
// site/research/beaches/brief.md (not published). With no JSON files the section has no pages and no links.
import type { BeachText } from "../i18n/beaches/en";
import type { IgPost, Source as FoodSource, TownText } from "./food";
import { markByReels } from "./reels";

export type Surface = "sand" | "pebble" | "mixed" | "rocky";
export type Facility = "sunbeds" | "umbrellas" | "showers" | "toilets" | "changing" | "parking" | "bar" | "restaurant" | "watersports" | "accessible" | "seatrac";
export const FACILITIES: Facility[] = ["sunbeds", "umbrellas", "showers", "toilets", "changing", "parking", "bar", "restaurant", "watersports", "accessible", "seatrac"];
/** families: shallow and calm; lively: beach bars and parties; wild: no facilities. At most 3 per beach. */
export type GoodFor = "families" | "swimming" | "snorkelling" | "quiet" | "lively" | "sunset" | "wild";
/** official: Blue Flag, visitcyprus, a municipality or ministry; map: OpenStreetMap */
export type SourceKind = FoodSource["kind"] | "news" | "official" | "map";
export interface Source { kind: SourceKind; name: string; url: string; date?: string }

export interface Beach {
  slug: string;
  name: string;
  /** area slug: the folder under src/data/beaches/ */
  area: string;
  /** where it is, in English: "Ayia Napa, about 3 km west of the centre" */
  place: string;
  /** the middle of the beach, from the source listed in `sources` */
  lat: number;
  lng: number;
  surface: Surface;
  /** the latest year the beach is on the Blue Flag list; absent when it is not on a recent one */
  blueFlag?: number;
  lifeguard: "summer" | "none" | "unknown";
  facilities: Facility[];
  goodFor: GoodFor[];
  /** the "Sea turtles" mark: by a source, turtles nest here every year or are often seen in the water (the beaches of guides/sea-turtles.json) */
  turtles?: true;
  /** the beach's own Instagram account, which is rare; "" otherwise */
  ig: string;
  posts: IgPost[];
  /** "Editors' choice"; set by markByReels (data/reels.ts) when the page carries enough reels */
  pick?: boolean;
  sources: Source[];
  checked: string;
  text: Partial<Record<string, BeachText>>;
}

export interface Area {
  slug: string;
  name: string;
  /** weather place slug (src/data/climate.json) and car rental city (src/data/rental.json), when they exist */
  weather?: string;
  rent?: string;
  text: Partial<Record<string, TownText>>;
}

const files = import.meta.glob<{ default: unknown }>("./beaches/*/*.json", { eager: true });
const entries = Object.entries(files).map(([path, m]) => [path, m.default] as const);
export const ALL_BAREAS = entries.filter(([p]) => p.endsWith("/_hub.json")).map(([, d]) => d as Area);
export const ALL_BEACHES = markByReels(entries.filter(([p]) => !p.split("/").pop()!.startsWith("_")).map(([, d]) => d as Beach));
