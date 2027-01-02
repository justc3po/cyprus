// Rooftop bars: facts and texts, one JSON file per bar in src/data/rooftops/<slug>.json. Every fact comes from the
// sources listed on the page: the bar's or its hotel's own site, news of the 2026 season, Google Maps for hours. We
// have not been there on the portal's behalf, so no "we tried" and no ratings.
import type { RoofText } from "../i18n/rooftops/en";
import type { IgPost } from "./food";
import type { Ref, Source } from "./guides";
import { markByReels } from "./reels";
export type { Source };

export type RoofArea = "nicosia" | "limassol" | "larnaca" | "ayia-napa" | "paphos";
/** what the card says and the filter finds; "winter" comes from `winter`, not from here */
export type RoofTag = "dinner" | "sea" | "pool" | "music" | "shisha";
/** One line of hours: months (1–12), days (1 = Monday … 7), what it is for; no days = every day */
export interface Slot { m?: [number, number]; d?: [number, number][]; k?: "drinks" | "dinner" | "brunch" | "pool" | "bar"; t: [string, string] }
export interface Bar {
  slug: string;
  /** Latin script */
  name: string;
  area: RoofArea;
  /** weather place slug: the town it is in */
  weather: string;
  lat: number;
  lng: number;
  street: string;
  /** the hotel it is on, when it is on one */
  hotel?: string;
  /** floor as the bar or its hotel writes it; null when no source gives it */
  floor: number | null;
  /** a bar with a view that is not on a roof: the card and the table say so */
  ground?: true;
  /** is it open in winter: "ask" when no source is clear or it was shut for a while when we looked */
  winter: "open" | "closed" | "ask";
  /** first and last month of the season, when the bar states it */
  months?: [number, number];
  hours: Slot[];
  /** where the hours come from: the bar's own site, Google Maps, or news of the summer of 2026 */
  hoursFrom?: "site" | "maps" | "summer26";
  tags: RoofTag[];
  phone?: string;
  gmaps?: string;
  site?: string;
  fb?: string;
  ig?: string;
  /** editors' choice: picked from the round-ups the site owner collects, not a score (as in data/food.ts) */
  pick?: true;
  /** pages of ours about the same hotel or place */
  more?: Ref[];
  posts: IgPost[];
  sources: Source[];
  checked: string;
  text: Partial<Record<string, RoofText>>;
}
const files = import.meta.glob<{ default: unknown }>("./rooftops/*.json", { eager: true });
export const ALL_BARS = markByReels(Object.values(files).map((m) => m.default as Bar));
