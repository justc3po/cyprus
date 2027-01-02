// Spas, hammams, banyas and saunas: facts and texts, one JSON file per place in src/data/spa/<town>/<slug>.json and
// one _hub.json per town. Every fact comes from the place's own pages or a published source listed in `sources`; we
// have not been there ourselves, so no ratings and no "we tried". Photos stay on Instagram and load only after a
// click (components/IgPost.astro), as on the restaurant pages. Research brief: site/research/spa-brief.md (not published).
import type { SpaText } from "../i18n/spa/en";
import type { IgPost, Source as FoodSource, TownText } from "./food";
import { markByReels } from "./reels";

/** hammam: Turkish or Ottoman bath; banya: Russian steam bath; sauna: Finnish or public sauna; spa: day or hotel spa */
export type SpaKind = "hammam" | "banya" | "sauna" | "spa";
export const SPA_KINDS: SpaKind[] = ["hammam", "banya", "sauna", "spa"];
export type SourceKind = FoodSource["kind"] | "news";
export interface Source { kind: SourceKind; name: string; url: string; date?: string }

export interface Spa {
  slug: string;
  name: string;
  /** town slug: the folder under src/data/spa/ */
  town: string;
  kinds: SpaKind[];
  /** the hotel, for a spa inside one */
  hotel?: string;
  since?: number;
  street?: string;
  postcode?: string;
  /** part of town, or distance from it */
  area?: string;
  /** "all-year", closed in winter ("seasonal"), or "unknown" when no source says (no badge is shown then) */
  season: "all-year" | "seasonal" | "unknown";
  /** Instagram handle; "" when the place has none (no Instagram row) */
  ig: string;
  site?: string;
  phone?: string;
  /** Google Maps place (CID), found by hand; without it the map link is a search */
  gmaps?: string;
  /** € under €30 for entry or a basic session, €€ €30–70, €€€ over €70; only when a source shows prices */
  price?: "€" | "€€" | "€€€";
  posts: IgPost[];
  /** "Editors' choice"; set by markByReels (data/reels.ts) when the page carries enough reels */
  pick?: boolean;
  sources: Source[];
  checked: string;
  text: Partial<Record<string, SpaText>>;
}

export interface Town {
  slug: string;
  name: string;
  weather?: string;
  rent?: string;
  postcode?: string;
  text: Partial<Record<string, TownText>>;
}

const files = import.meta.glob<{ default: unknown }>("./spa/*/*.json", { eager: true });
const entries = Object.entries(files).map(([path, m]) => [path, m.default] as const);
export const ALL_STOWNS = entries.filter(([p]) => p.endsWith("/_hub.json")).map(([, d]) => d as Town);
export const ALL_SPAS = markByReels(entries.filter(([p]) => !p.split("/").pop()!.startsWith("_")).map(([, d]) => d as Spa));
