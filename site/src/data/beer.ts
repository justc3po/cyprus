// Beer bars: facts and texts, one JSON file per bar in src/data/beer/<slug>.json. Every fact comes from the sources
// listed on the page: the bar's own site or menu, news, beer databases, maps. We have not been there on the portal's
// behalf, so no "we tried" and no ratings. `sport` is set only when a source says the bar shows matches.
import type { BeerText } from "../i18n/beer/en";
import type { IgPost } from "./food";
import type { Ref, Source } from "./guides";
import { markByReels } from "./reels";
export type { Source };
/** One line of hours: months (1–12), days (1 = Monday … 7), what it is for; no days = every day */
export interface Slot { m?: [number, number]; d?: [number, number][]; k?: "bar" | "kitchen" | "happy"; t: [string, string] }

export type BeerArea = "nicosia" | "limassol" | "larnaca" | "ayia-napa" | "paphos";
/** what the place is first of all: a brewery with its own bar, a bar for craft beer, a pub, a bar built around sport */
export type BeerKind = "brewery" | "craft" | "pub" | "sports";
/** what the card says and the filter finds; "sport", "own" and "winter" come from their own fields */
export type BeerTag = "food" | "terrace" | "music" | "quiz" | "games";
export interface Pub {
  slug: string;
  /** Latin script */
  name: string;
  area: BeerArea;
  /** weather place slug: the town it is in */
  weather: string;
  lat: number;
  lng: number;
  street: string;
  kind: BeerKind;
  /** shows live sport on screens, as the bar or a source says */
  sport: boolean;
  /** brews its own beer */
  own?: true;
  /** number of taps, when a source gives it */
  taps?: number;
  /** is it open in winter: "ask" when no source is clear */
  winter: "open" | "closed" | "ask";
  months?: [number, number];
  hours: Slot[];
  /** where the hours come from */
  hoursFrom?: "site" | "maps" | "listing";
  tags: BeerTag[];
  phone?: string;
  gmaps?: string;
  site?: string;
  fb?: string;
  ig?: string;
  /** editors' choice: picked from the round-ups the site owner collects, not a score (as in data/food.ts) */
  pick?: true;
  /** pages of ours about the same place */
  more?: Ref[];
  posts: IgPost[];
  sources: Source[];
  checked: string;
  text: Partial<Record<string, BeerText>>;
}
const files = import.meta.glob<{ default: unknown }>("./beer/*.json", { eager: true });
export const ALL_PUBS = markByReels(Object.values(files).map((m) => m.default as Pub));
