// Hotels (/hotels/): what the list says beyond the hotel's own page in the day passes (data/daypass/) or in the places to
// visit (data/places.ts, type "stay"). The keys are the slug of the day pass or the id of the place. Heated pools: only
// where the hotel says so on its own website (read in December 2026, notes in research/batch3/hotels.md).
import luxury from "./guides/luxury-hotels.json";
import design from "./guides/design-hotels.json";
import heated from "./guides/heated-pool-hotels.json";

/** "in" = indoor pool, "out" = outdoor pool */
export const HEATED: Record<string, ("in" | "out")[]> = {
  "four-seasons-limassol": ["in"], "crowne-plaza-limassol": ["in"], "cap-st-georges": ["in"], "pendeli-resort": ["out"], "casale-panayiotis": ["in"], "cavo-maris-protaras": ["out", "in"],
  "city-of-dreams-mediterranean": ["out", "in"], "amathus-beach-hotel": ["out", "in"], amara: ["in"], "grand-resort-limassol": ["in"], "royal-apollonia": ["in"], parklane: ["in"], ajax: ["in"],
  "atlantica-miramare-beach": ["in"], "columbia-beach-resort": ["in"], elysium: ["in"], "st-george-paphos": ["in"], azia: ["in"], "aphrodite-hills": ["in"], minthis: ["in"], "leonardo-cypria-maris": ["in"],
  annabelle: ["in"], "golden-bay": ["in"], anassa: ["in"], "secret-forest-miliou": ["out"],
};
/** Who the hotel takes: adults only, or guests from the age of 16. (`adultsOnly` in the day passes is about the pass.) */
export const AGE: Record<string, "adults" | "age16"> = {
  "aya-resort": "adults", "agora-hotel": "adults", "m-boutique-paphos": "adults", "euphoria-art-land": "adults", "secret-forest-miliou": "age16", "st-george-paphos": "age16", "leonardo-cypria-maris": "age16",
};
/** Retreat hotels, made for rest and recovery (a quiet setting, a real spa, a programme for body and mind): the
 * "Rejuvenation" shield on the card and its filter. The guide "Retreat hotels in Cyprus" compares them (December 2026). */
export const RETREAT = new Set(["secret-forest-miliou", "aelia-wellness", "casale-panayiotis", "minthis"]);
/** Hotels with a Michelin Key ("<kind>/<path>" of each page): one Key each in the 2026 selection, guide.michelin.com, read in December 2026. */
export const MICHELIN_KEY = new Set(["dp/agora-hotel", "place/agora-hotel-lefkara", "dp/amara", "place/amara-limassol", "place/amyth-nicosia"]);
/** Hotels with a page in the places to visit and another in the day passes that the place does not link to by `link`: one card, the place's. */
export const DP_OF_PLACE: Record<string, string> = { anassa: "anassa", "pendeli-resort": "pendeli-platres" };
/** The hotel's spa that takes visitors, with a page in our spa section: "<town>/<slug>". */
export const SPA_AT: Record<string, string> = {
  almyra: "paphos/almyra-spa", annabelle: "paphos/ouranos-wellbeing-spa", "cap-st-georges": "paphos/cleopatra-spa", elysium: "paphos/opium-health-spa", minthis: "paphos/minthis-spa", amara: "limassol/amara-spa",
  "crowne-plaza-limassol": "limassol/quick-spa-crowne-plaza", parklane: "limassol/kalloni-spa", "st-raphael": "limassol/serenity-spa-st-raphael", anassa: "latchi/thalassa-spa-anassa", "casale-panayiotis": "troodos/myrianthousa-spa",
};
/** Hotels from the round-ups behind our guides ("<kind>/<path>"): they get the editors' choice mark here and in the places. */
export const HOTEL_PICKS = new Set([luxury, design, heated].flatMap((g) => (g.items as { ref?: { kind: string; path: string } }[]).flatMap((i) => (i.ref ? [`${i.ref.kind}/${i.ref.path}`] : []))));

/* Hotel pages (/hotels/<slug>/): one JSON file per hotel in src/data/hotels/, named by the hotel's id in the list (the day
   pass slug, the place id, or a new id for a hotel we only write about here). Facts come from the hotel's own website
   (board plans, season, beach, kids), read in December 2026 unless `checked` says otherwise; the text is our own. A hotel
   with a page of its own in the places to visit (data/spots/) may leave `text` out: its page then takes that text. */
import type { SpotPageText } from "./spots";
import type { Fig, Ref, Source } from "./guides";
import type { IgPost } from "./food";
export interface HotelPageText extends SpotPageText {
  /** one line under the name, as on a place's card; only for hotels with no card text elsewhere */
  kicker?: string;
  /** one sentence above "Show photos" and a line per post, when the hotel has posts of its own here */
  photos?: string; posts?: Record<string, string>;
}
export interface HotelPage {
  id: string;
  /** the address of the page: /hotels/<slug>/ */
  slug: string;
  /** the place to visit with the same hotel (data/places.ts), whose page now lives here */
  place?: string;
  /** a hotel we only write about here: its facts, since no day pass or place has them */
  name?: string; stars?: number | null; town?: string; region?: import("./places").Region; lat?: number; lng?: number; site?: string; phone?: string; street?: string; postcode?: string; gmaps?: string;
  /** board plans on the hotel's own website: all-inclusive for everyone ("only"), as a choice ("option") or not at all */
  board: { ai: "only" | "option" | "no" | "unknown"; plans: string[]; source?: string };
  season?: { allYear: boolean | null; open?: string; close?: string };
  kids?: { club?: boolean | null; slides?: boolean | null };
  rooms?: number | null;
  /** for a hotel we write about only here (the others are in HEATED and AGE above): heated pools, who it takes */
  heated?: ("in" | "out")[]; age?: "adults" | "age16";
  tone?: string; more?: Ref[]; figs?: Fig[]; posts?: IgPost[];
  sources: Source[]; checked: string;
  text: Partial<Record<string, HotelPageText>>;
}
const hp = import.meta.glob<{ default: unknown }>("./hotels/*.json", { eager: true });
export const ALL_HOTEL_PAGES = Object.values(hp).map((m) => m.default as HotelPage);
