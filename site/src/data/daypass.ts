// Hotel day passes: facts and texts, one JSON file per hotel in src/data/daypass/<slug>.json. The price is the one the
// hotel gave the site owner by phone (`price.checked`, a month) or, with `price.from: "site"`, the one on the hotel's
// website in that month; everything else comes from the hotel's own pages or a
// published source listed in `sources`. We have not used the passes ourselves. Photos stay on Instagram and load only
// after a click (components/IgPost.astro), as on the restaurant pages. Research notes: site/research/daypass/.
import type { HotelText } from "../i18n/daypass/en";
import type { IgPost } from "./food";

export type SourceKind = "phone" | "own" | "site" | "review" | "guide" | "listing" | "news" | "reseller" | "instagram";
export interface Source { kind: SourceKind; name: string; url?: string; date?: string }
export interface Hotel {
  slug: string;
  name: string;
  /** null when the sources disagree or none gives a category */
  stars: number | null;
  /** weather place slug of the town (ayia-napa, protaras, larnaca, pano-lefkara, nicosia, limassol, pissouri, paphos) */
  town: string;
  area?: string;
  street?: string;
  postcode?: string;
  phone?: string;
  site?: string;
  /** Instagram handle; "" when none (no Instagram row, no photos block) */
  ig: string;
  /** Google Maps place (CID), found by hand; without it the map link is a search */
  gmaps?: string;
  /** EUR per person for a day; null = not given (shown as "on request") */
  price: {
    adult: number | null; child: number | null;
    /** EUR for two people together, when the hotel sells the day only like that (adult is then null) */
    pair?: number;
    /** EUR for the cheapest session, when the hotel sells sessions (a sauna, a hot tub) and not a whole day */
    session?: number;
    /** "site": the price is from the hotel's website; without it, from a phone call */
    from?: "site";
    checked: string;
  };
  allInclusive: boolean;
  spa: boolean;
  adultsOnly: boolean;
  season: "all-year" | "seasonal" | "unknown";
  posts: IgPost[];
  sources: Source[];
  checked: string;
  text: Partial<Record<string, HotelText>>;
}

const files = import.meta.glob<{ default: unknown }>("./daypass/*.json", { eager: true });
export const ALL_HOTELS = Object.entries(files).filter(([p]) => !p.split("/").pop()!.startsWith("_")).map(([, m]) => m.default as Hotel);
