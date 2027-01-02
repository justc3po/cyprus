// Wineries that take visitors (tastings, tours, cellar-door sales): facts and texts, one JSON file per winery in
// src/data/wineries/<area>/<slug>.json and one _hub.json per wine area. Every fact comes from the winery's own pages
// or a published source listed in `sources`; we have not tasted there on the portal's behalf, so no ratings and no
// "we tried". Photos stay on Instagram and load only after a click (components/IgPost.astro). Research brief:
// site/research/wineries/brief.md (not published). With no JSON files the section has no pages and no links.
import type { WineryText } from "../i18n/wineries/en";
import type { IgPost, Source as FoodSource, TownText } from "./food";
import { markByReels } from "./reels";

export type Visit = "tastings" | "tours" | "shop" | "food" | "events" | "stay";
export const VISITS: Visit[] = ["tastings", "tours", "shop", "food", "events", "stay"];
/** own: the winery's site or social pages; official: visitcyprus, the wine routes, a ministry; map: OpenStreetMap */
export type SourceKind = FoodSource["kind"] | "news" | "official" | "map";
export interface Source { kind: SourceKind; name: string; url: string; date?: string }

export interface Winery {
  slug: string;
  name: string;
  /** wine area slug: the folder under src/data/wineries/ */
  area: string;
  /** the village first, in English: "Kyperounta, Pitsilia, at about 1,450 m" */
  place: string;
  /** "Editors' choice": picked from a post or reel the editors were sent */
  pick?: true;
  since?: number;
  street?: string;
  postcode?: string;
  /** the winery itself, from the source listed in `sources`; both absent when no source places it exactly */
  lat?: number;
  lng?: number;
  visits: Visit[];
  booking: "required" | "advised" | "walk-in" | "unknown";
  grapes?: string[];
  /** Instagram handle; "" when the winery has none (no Instagram row) */
  ig: string;
  site?: string;
  /** its own Facebook page, for a place that has no website: the website button then leads there */
  fb?: string;
  phone?: string;
  /** Google Maps place (CID), when someone found it by hand; it wins over the coordinates for the map link */
  gmaps?: string;
  /** a standard tasting: € under €10, €€ €10–25, €€€ over €25; only when a source shows prices */
  price?: "€" | "€€" | "€€€";
  /** "all-year", closed in winter ("seasonal"), or "unknown" when no source says (no badge is shown then) */
  season: "all-year" | "seasonal" | "unknown";
  posts: IgPost[];
  sources: Source[];
  checked: string;
  text: Partial<Record<string, WineryText>>;
}

export interface Area {
  slug: string;
  name: string;
  /** weather place slug (src/data/climate.json) and car rental city (src/data/rental.json), when they exist */
  weather?: string;
  rent?: string;
  text: Partial<Record<string, TownText>>;
}

const files = import.meta.glob<{ default: unknown }>("./wineries/*/*.json", { eager: true });
const entries = Object.entries(files).map(([path, m]) => [path, m.default] as const);
export const ALL_WAREAS = entries.filter(([p]) => p.endsWith("/_hub.json")).map(([, d]) => d as Area);
export const ALL_WINERIES = markByReels(entries.filter(([p]) => !p.split("/").pop()!.startsWith("_")).map(([, d]) => d as Winery));
