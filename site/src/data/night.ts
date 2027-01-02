// Clubs and parties: nightclubs, electronic-music bars, open-air party venues and party beach clubs. Facts and texts,
// one JSON file per place in src/data/night/<slug>.json. Every fact comes from the sources listed on the page: the
// place's own site, ticket sites, news, maps. We have not been there on the portal's behalf, so no "we tried" and no
// ratings. Strip clubs, cabarets and hostess bars are never listed. Republic-controlled areas only.
import type { NightText } from "../i18n/night/en";
import type { IgPost } from "./food";
import type { Ref, Source } from "./guides";
import { markByReels } from "./reels";
export type { Source };
/** One line of hours: months (1–12), days (1 = Monday … 7); no days = every day */
export interface Slot { m?: [number, number]; d?: [number, number][]; t: [string, string] }

export type NightArea = "ayia-napa" | "limassol" | "nicosia" | "larnaca" | "paphos";
/** what the place is first of all */
export type NightKind = "club" | "electronic" | "openair" | "beach" | "live";
/** the music, as the place or a source says; the filter finds it */
export type NightMusic = "house" | "techno" | "rnb" | "commercial" | "greek" | "live";
export interface Venue {
  slug: string;
  /** Latin script */
  name: string;
  area: NightArea;
  /** weather place slug: the town it is in */
  weather: string;
  lat: number;
  lng: number;
  street: string;
  kind: NightKind;
  music: NightMusic[];
  /** open all year, only in summer, or not clear */
  season: "year" | "summer" | "ask";
  months?: [number, number];
  hours: Slot[];
  /** where the hours come from */
  hoursFrom?: "site" | "maps" | "listing";
  phone?: string;
  gmaps?: string;
  site?: string;
  fb?: string;
  ig?: string;
  /** editors' choice: picked from the round-ups the site owner collects, not a score (as in data/food.ts) */
  pick?: true;
  /** pages of ours about the same place */
  more?: Ref[];
  /** the place already has a page in another section (a beach club, or a bar in the restaurants): its card here links there, and it gets no page of
   * its own here, so one place never has two pages; only kicker, desc, music and entry of its text are used */
  page?: { kind: "club" | "food"; path: string };
  posts: IgPost[];
  sources: Source[];
  checked: string;
  text: Partial<Record<string, NightText>>;
}
const files = import.meta.glob<{ default: unknown }>("./night/*.json", { eager: true });
export const ALL_VENUES = markByReels(Object.values(files).map((m) => m.default as Venue));
