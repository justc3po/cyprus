// Water parks: facts and texts, one JSON file per park in src/data/waterparks/<slug>.json (water parks on land and
// inflatable or floating parks in the sea), plus _linked.json: places with slides that already have a page in another
// section (hotels that sell a day pass, a beach club with a sea park). Those get a card and a table row here and link
// to that page. Every fact comes from the park's own pages, the press or dated reviews listed in `sources`; we have not
// been there on the portal's behalf, so no ratings. Research brief: site/research/waterparks/brief.md (not published).
import type { ParkText } from "../i18n/waterparks/en";
import type { IgPost } from "./food";
import type { Source } from "./beachclubs";

export type ParkFeature = "slides" | "wave-pool" | "lazy-river" | "kids-area" | "food" | "lockers" | "sunbeds" | "parking" | "transfer";
export type { Source };
export interface Tickets { adult: number; child?: number; childAges?: string; freeUnder?: number; /** the price is for half an hour, not a day */ halfHour?: boolean; date: string }

export interface Park {
  slug: string;
  name: string;
  /** weather place slug nearest to it; also groups the links to other sections */
  area: string;
  kind: "park" | "sea-park";
  place: string;
  beach?: string | null;
  since?: number | null;
  street?: string | null;
  postcode?: string | null;
  lat?: number | null;
  lng?: number | null;
  features: ParkFeature[];
  tickets?: Tickets | null;
  minAge?: number | null;
  season: "all-year" | "seasonal" | "unknown";
  ig: string;
  site?: string | null;
  phone?: string | null;
  gmaps?: string;
  posts: IgPost[];
  sources: Source[];
  checked: string;
  text: Partial<Record<string, ParkText>>;
}

/** A place with slides whose page is in another section: "dp" a hotel's day-pass page, "club" a beach club's page. */
export interface Linked {
  slug: string;
  to: "dp" | "club";
  kind: "hotel" | "sea-park";
  features: ParkFeature[];
  /** one or two sentences on what is there for children and slide fans, per language */
  text: Partial<Record<string, { line: string }>>;
}

const files = import.meta.glob<{ default: unknown }>("./waterparks/*.json", { eager: true });
const entries = Object.entries(files).map(([path, m]) => [path, m.default] as const);
export const ALL_PARKS = entries.filter(([p]) => !p.split("/").pop()!.startsWith("_")).map(([, d]) => d as Park);
export const ALL_LINKED = (entries.find(([p]) => p.endsWith("/_linked.json"))?.[1] ?? []) as Linked[];
