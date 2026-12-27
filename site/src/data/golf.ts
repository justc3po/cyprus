// Golf: facts and texts, one JSON file per place in src/data/golf/<slug>.json. "course" is an 18-hole course, "practice"
// a place where one can play without a handicap: a driving range, a par-3 course or a simulator. Every fact comes from
// the club's own pages, the tourism ministry's golf brochure or a dated price list listed in `sources`; we have not
// played there on the portal's behalf, so no ratings. What every golfer needs (handicap, booking, clothes) is a page of
// its own, /golf/how-to-play/: texts in i18n/golf/<lang>.ts, sources below in GUIDE.
import type { GolfText } from "../i18n/golf/en";
import type { IgPost } from "./food";
import type { Source } from "./beachclubs";

export type GolfFeature = "range" | "lessons" | "academy-course" | "simulator" | "floodlit" | "food" | "mini-golf";
export type { Source };

export interface Club {
  slug: string;
  name: string;
  kind: "course" | "practice";
  /** the town whose car rental page is offered */
  area: "paphos" | "limassol" | "larnaca";
  /** weather place slug nearest to it */
  weather: string;
  place: string;
  since?: number | null;
  holes?: number | null;
  par?: number | null;
  metres?: number | null;
  designer?: string | null;
  street?: string | null;
  postcode?: string | null;
  lat: number;
  lng: number;
  /** 18 holes for a visitor, the club's own price: the cheapest and the dearest season, and the year of the price list */
  fee?: { low: number; high: number; year: string } | null;
  /** practice: the lowest price and what it buys */
  from?: { price: number; unit: "bay" | "room" | "nine"; year: string } | null;
  /** a buggy: a seat is in the green fee, or its price per round; null when the club does not say */
  buggy?: "included" | number | null;
  /** hire of a set of clubs for a round, or included in the price */
  clubs?: "included" | number | null;
  /** the highest playing handicap let on the course; "open" = no limit; null = sources differ (see the text) */
  hcp?: { men: number; ladies: number } | "open" | null;
  /** the club's answer about the certificate */
  cert: "required" | "bring" | "no";
  features: GolfFeature[];
  ig: string;
  site?: string | null;
  fb?: string;
  phone?: string | null;
  booking?: string | null;
  gmaps?: string;
  posts: IgPost[];
  sources: Source[];
  checked: string;
  text: Partial<Record<string, GolfText>>;
}

const files = import.meta.glob<{ default: unknown }>("./golf/*.json", { eager: true });
export const ALL_GOLF = Object.values(files).map((m) => m.default as Club);

/** Sources of the page about what one needs to play; the clubs' own rules are on the clubs' pages. */
export const GUIDE: { checked: string; sources: Source[] } = {
  checked: "2026-12-27",
  sources: [
    { kind: "official", name: "Deputy Ministry of Tourism: Golf in Cyprus, brochure 2026", url: "https://www.visitcyprus.com/wp-content/uploads/2026/06/Golf-Brochure-2026-Corrections_web_compressed_compressed.pdf", date: "2026-06" },
    { kind: "own", name: "Minthis Golf Club: general terms and conditions 2026–2027", url: "https://www.minthisresort.com/wp-content/uploads/2026/04/MINTHIS-GOLF-CLUB-GENERAL-TERMS-AND-CONDITIONS_2026-2027.pdf", date: "2026-04" },
    { kind: "own", name: "Aphrodite Hills: golf terms and conditions", url: "https://www.aphroditehills.com/golf-terms-and-conditions/", date: "2026-10-26" },
    { kind: "own", name: "Limassol Greens: golf terms and conditions", url: "https://limassolgreens.com/golf-terms-and-conditions", date: "2026" },
    { kind: "own", name: "Eléa Golf Club: questions and prices", url: "https://eleaestate.com/golf-course/", date: "2026" },
    { kind: "own", name: "Eléa Golf Club: dress code", url: "https://eleaestate.com/dress-code/", date: "2026" },
    { kind: "listing", name: "OWL Tourism: green fees of all five courses, 2026–2028", url: "https://owltourism.com/EN/green-fee-rates-cyprus-paphos", date: "2026-12-12" },
    { kind: "guide", name: "Coral Bay Holiday Villas: golf in Cyprus, handicaps and seasons", url: "https://coral-bay-holiday.com/cyprus-golf/", date: "2026-11-10" },
    { kind: "guide", name: "Kanika Hotels: handicap certificates at the Paphos courses", url: "https://faq.kanikahotels.com/do-i-need-to-have-a-handicap-certificate", date: "" },
  ],
};
