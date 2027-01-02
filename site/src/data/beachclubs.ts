// Beach clubs and beach bars with their own sunbeds: facts and texts, one JSON file per club in
// src/data/beachclubs/<area>/<slug>.json and one _hub.json per area. Every fact comes from the club's own pages, the
// press or dated guest reports listed in `sources`; we have not been there on the portal's behalf, so no ratings and no
// "we tried". Photos stay on Instagram and load only after a click (components/IgPost.astro). Research brief:
// site/research/beachclubs/brief.md (not published). With no JSON files the section has no pages and no links.
import type { ClubText } from "../i18n/beachclubs/en";
import type { IgPost, Source as FoodSource, TownText } from "./food";
import { markByReels } from "./reels";

export type ClubFeature = "sunbeds" | "cabanas" | "pool" | "food" | "dj" | "events" | "watersports" | "kids" | "parking";
export type SourceKind = FoodSource["kind"] | "news" | "official" | "map";
export interface Source { kind: SourceKind; name: string; url: string; date?: string }
/** A sunbed price as published, in euros for a day, with what it buys and the year of the source ("free" = free for
 *  guests who order). Prices come in different units, so the table always shows the unit and the year. */
export interface BedPrice { eur?: number; to?: number; free?: boolean; per?: "bed" | "two" | "set" | "person" | "group"; year?: number }

export interface Club {
  slug: string;
  name: string;
  /** area slug: the folder under src/data/beachclubs/ */
  area: string;
  kind: "beach-club" | "beach-bar";
  /** the beach or the shore first, in English: "Nissi Beach, Ayia Napa" */
  place: string;
  /** the town or village of its address, in English (schema.org and the map search) */
  town: string;
  /** slug of our beach page, when the club stands on a beach we describe */
  beach?: string | null;
  /** the hotel that runs it or stands behind it */
  hotel?: string | null;
  since?: number | null;
  street?: string | null;
  postcode?: string | null;
  lat?: number | null;
  lng?: number | null;
  features: ClubFeature[];
  bed?: BedPrice;
  minAge?: number | null;
  booking: "required" | "advised" | "walk-in" | "unknown";
  season: "all-year" | "seasonal" | "unknown";
  /** Instagram handle; "" when the club has none (no Instagram row) */
  ig: string;
  site?: string | null;
  /** its own Facebook page, for a club that has no website: the website button then leads there */
  fb?: string;
  phone?: string | null;
  /** Google Maps place (CID), when someone found it by hand; it wins over the coordinates for the map link */
  gmaps?: string;
  /** «Выбор редакции» (editors' choice): clubs from round-ups the user sent (guides/best-beach-clubs) */
  pick?: boolean;
  posts: IgPost[];
  sources: Source[];
  checked: string;
  text: Partial<Record<string, ClubText>>;
}

export interface Area {
  slug: string;
  name: string;
  /** weather place slug (src/data/climate.json) and car rental city (src/data/rental.json), when they exist */
  weather?: string;
  rent?: string;
  text: Partial<Record<string, TownText>>;
}

const files = import.meta.glob<{ default: unknown }>("./beachclubs/*/*.json", { eager: true });
const entries = Object.entries(files).map(([path, m]) => [path, m.default] as const);
export const ALL_CAREAS = entries.filter(([p]) => p.endsWith("/_hub.json")).map(([, d]) => d as Area);
export const ALL_CLUBS = markByReels(entries.filter(([p]) => !p.split("/").pop()!.startsWith("_")).map(([, d]) => d as Club));
