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
  annabelle: ["in"], "golden-bay": ["in"], anassa: ["in"],
};
/** Who the hotel takes: adults only, or guests from the age of 16. (`adultsOnly` in the day passes is about the pass.) */
export const AGE: Record<string, "adults" | "age16"> = {
  "aya-resort": "adults", "agora-hotel": "adults", "m-boutique-paphos": "adults", "euphoria-art-land": "adults", "st-george-paphos": "age16", "leonardo-cypria-maris": "age16",
};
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
