// Cafés and bakeries, English: the reference for the other languages (same keys and signatures, `satisfies CafesDict`).
// Facts come only from src/data/cafes/, the café pages in src/data/restaurants/ and their sources; we have not been there
// on the portal's behalf, so no "we tried" and no ratings. Plain text only, no HTML. Names of places, streets and
// Instagram handles stay in Latin script in every language. Labels that are the same as on the restaurant pages ("At a
// glance", "Address", "See Instagram posts"…) come from i18n/food/<lang>.ts.
import type { QA } from "../rooftops/en";

export type S = string;
export const cafesEn = {
  nav: "Cafés and bakeries",
  /** /cafes/: every place with filters, short tips, general questions */
  index: {
    h1: "Cafés and bakeries in Cyprus",
    seoTitle: "Cafés, coffee shops and bakeries in Cyprus",
    desc: (n: S) => `${n} cafés, coffee roasters, bakeries and dessert shops in Nicosia, Limassol, Larnaca, Paphos and Troodos: what to order, prices, hours and maps.`,
    lead: (n: S) => `Where to go for a good coffee, fresh bread or something sweet. Here are ${n} places, from roasters and sourdough bakeries to a crepe truck and a garden café by a village forest. For each one: what to order, what it costs and when it is open.`,
    pickH: "Which café for what",
    /** `to`: pages the line links to, "cafe:<town>/<slug>" or "food:<town>/<slug>" */
    picks: [
      { t: "Coffee roasted on the spot", p: "Paul's in Larnaca roasts in the shop. Amber & Joe has its own roasting lab in Nicosia.", to: ["cafe:larnaca/pauls-coffee-roasters", "cafe:nicosia/amber-and-joe"] },
      { t: "Sourdough bread", p: "Nomad in Limassol, Honest Bread in Nicosia and Fika by the sea in Larnaca.", to: ["cafe:limassol/nomad-bread-and-coffee", "cafe:nicosia/honest-bread", "food:larnaca/fika-bakery"] },
      { t: "Old-style places", p: "Hurricane has baked cheese pies in old Nicosia since 1942. Takis Georgiou has made toasted sandwiches in Larnaca since 1950.", to: ["food:nicosia/hurricane-bakery", "food:larnaca/takis-georgiou-kafeneio"] },
      { t: "Without gluten", p: "Puta Gluta in Paphos bakes Cypriot buns and pies without gluten.", to: ["cafe:paphos/mou-floon-puta-gluta"] },
      { t: "Hot and sweet", p: "Loukoumades at Lokmakos, bougatsa at Giagia Victoria and crepes from the Kreppa truck.", to: ["cafe:larnaca/lokmakos", "cafe:nicosia/giagia-victoria", "cafe:limassol/kreppa"] },
      { t: "With children", p: "Twins Coffee in Pyrga has a big garden next to a park.", to: ["cafe:larnaca/twins-coffee"] },
    ] as { t: S; p: S; to: S[] }[],
    filterH: "Show cafés and bakeries",
    count: (n: S) => `Places: ${n}`,
    all: "All",
    areaLabel: "Area",
    kindLabel: "What you want",
    none: "No places of this kind here yet.",
    faqH: "Cafés in Cyprus: questions",
    faq: [
      { q: "How much is a coffee in Cyprus?", a: "On the delivery menus of the cafés on this page a cappuccino cost €3.20 to €3.50 in December 2026. A Cypriot coffee is usually cheaper. Prices at the counter can differ." },
      { q: "How do I order a Cypriot coffee?", a: "It is boiled in a small pot with fine grounds and served in a small cup. Say sketos for no sugar, metrios for a little and glykos for sweet. Do not stir it, and leave the grounds in the cup." },
      { q: "What should I try in a Cypriot bakery?", a: "A tahini pie, an olive pie, a halloumi pie and a koulouri, a bread ring with sesame. Flaounes, pies with cheese and mint, are baked for Easter." },
      { q: "Which cafés are open on Sunday?", a: "Nomad in Limassol and Constantinides, Amber & Joe and Giraffe in Nicosia open every day. Green Colibri in Nicosia and Mou Floon in Paphos are closed on Sunday, and so is Paul's in Larnaca by most listings." },
      { q: "Where can I work on a laptop?", a: "Guides name the Central café of Amber & Joe and Green Colibri in Nicosia. Paul's in Larnaca has a big table indoors with power sockets." },
      { q: "Is there gluten-free baking?", a: "Yes. Puta Gluta in Paphos bakes only without gluten, but it shares the shop with a pastry counter that uses ordinary flour. If you have coeliac disease, ask how the two kitchens are kept apart." },
    ] as QA[],
    howH: "How these pages are made",
    how: [
      "We have not tried these places on the portal's behalf, and we do not rate them. Each page brings together what the café says about itself, published reviews and guides, and the menus we could find. All sources are listed at the bottom of each page.",
      "Prices and hours were checked in December 2026. Many prices come from delivery menus, and at the counter they can be lower.",
      "Restaurants where breakfast or coffee is the main thing are on this list too. Their pages are in the restaurants section.",
      "Photos stay on Instagram. Posts appear on a page only when you press “See Instagram posts”; until then the page loads nothing from Instagram.",
    ],
    pickHow: "The mark “Editors' choice” goes to places we picked from round-ups by food bloggers in Cyprus and similar lists. It is our selection, not a score, and we have not been there ourselves. It also goes to every place whose page carries more than three videos.",
  },
  /** home page tile and block */
  portal: {
    d: (n: S) => `${n} cafés, roasters and bakeries: what to order, prices and hours.`,
    k: "Cafés and bakeries",
    h: "Coffee and something from the oven",
    s: (_n: S) => "cafés and bakeries",
    p: (v: { n: S; bakery: S }) => `${v.n} places for coffee, bread and sweets, ${v.bakery} of them with their own oven. For each one: what to order, what it costs and when it is open.`,
    cta: "All cafés and bakeries",
    alt: "A cup of coffee and a glass of water on a stone wall above the sea",
  },
  ui: {
    /** what a place is for (`cafe` in the data): the buttons of the filter and the chips on the cards */
    kinds: { coffee: "Coffee", bakery: "Bakery", sweets: "Sweets and desserts", brunch: "Breakfast and brunch", icecream: "Ice cream" } as Record<S, S>,
    offer: "What they make",
    checked: (d: S) => `Checked on ${d}. Hours change, so look at the café's Instagram before you go.`,
    /** the same, for a place without Instagram */
    checkedNoIg: (d: S) => `Checked on ${d}. Hours change, so phone before you go.`,
    own: "The café's post",
    sourcesNote: "We have not been here ourselves. This page is put together from the sources below, in our own words.",
    kindSrc: { own: "the café's Instagram", site: "the café's website", instagram: "guest's Instagram post", review: "review", guide: "guide", listing: "listing" } as Record<S, S>,
    moreH: "More cafés and bakeries",
    moreIn: (n: S) => `More cafés in the area: ${n}`,
    allCta: "All cafés and bakeries",
  },
};
export type CafesDict = typeof cafesEn;
