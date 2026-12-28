// Diving, English: the reference for the other languages (same keys and signatures, `satisfies DiveDict`).
// Facts come only from src/data/diving/, data/divecentres.json and their sources; we have not dived there on the portal's
// behalf, so no "we tried" and no ratings. Plain text only, no HTML. Names of ships, dive sites, dive centres and
// Instagram handles stay in Latin script in every language. A language goes live once its file exists and every site has
// a text in it (lib/diving.ts).
import type { Block } from "../guides/en";

export type S = string;
export interface QA { q: string; a: string }
export interface DiveText {
  /** the site's name in this language, when it is a description rather than a proper name */
  name?: S;
  /** shown above the H1 and in lists */
  kicker: S;
  /** <title>, up to 60 characters; "" for a site whose page is in the places to visit */
  seoTitle: S;
  /** meta description, 70–160 characters; also the summary on the cards */
  desc: S;
  lead: S;
  /** the facts box: what it is, who may dive, how to get there, conditions, rules */
  facts: { kind: S; level: S; access: S; conditions: S; rules?: S };
  body: Block[];
  /** a sentence above the "See Instagram posts" button: what the Instagram posts on the page show */
  photosText: S;
  /** one line per Instagram post (by post id): what it shows, in our words */
  posts: Record<string, S>;
  faq: QA[];
}

export const divingEn = {
  nav: "Diving",
  /** /diving/: every dive site with filters, a table, the dive centres, general questions */
  index: {
    h1: "Diving in Cyprus",
    seoTitle: "Diving in Cyprus: wrecks, reefs, caves and prices",
    desc: (n: S) => `${n} dive sites in Cyprus: the Zenobia and other wrecks, reefs, caves and an underwater museum. Depth, level, how to get in, prices and dive centres.`,
    lead: (n: S) => `Warm water, very clear sea and one of the most famous wrecks in the world. Here are ${n} places to dive, from a calm bay for your first time to a deep reef in the open sea. For each one: how deep it is, who can dive there and how you get in.`,
    needH: "What you need to dive here",
    need: [
      "A diving certificate. Without one you can do a try dive with an instructor, from the age of 10.",
      "A dive centre: most places need a boat or a guide who knows them.",
      "Good health. You fill in a form with questions, and some answers mean you need a doctor's letter first.",
      "24 hours without diving before your flight home.",
      "€70 to €105 for a try dive, €80 to €110 for two dives from the shore, €140 to €175 for a day on the Zenobia.",
    ],
    needCta: "The full guide: rules, prices, season",
    filterH: "Show dive sites",
    count: (n: S) => `${n} dive sites`,
    all: "All",
    areaLabel: "Area",
    levelLabel: "Level",
    kindLabel: "Kind",
    none: "No dive sites of this kind here yet.",
    tableH: "Dive sites compared",
    tableNote: "The depth goes from the shallowest to the deepest part. The level is the lowest one with which dive centres take you there. Deeper parts may need more: see the page of the place. Press a name for its page.",
    cols: { site: "Dive site", kind: "What it is", depth: "Depth", level: "Level", access: "How you get in", snorkel: "With a mask", area: "Area" },
    centresH: "Dive centres",
    centresP: "These centres name the dive sites on this page on their own websites. We opened every site in December 2026. We do not take money from them and do not rate them. Some close for the winter, so write or phone first.",
    faqH: "Diving in Cyprus: questions",
    faq: [
      { q: "What is the best dive in Cyprus?", a: "Most divers name the Zenobia, a ferry 172 metres long that lies off Larnaca from 16 to 42 metres. For experienced divers there is Jubilee Shoals, the largest natural reef of the island. For a first dive people usually go to Green Bay in Protaras." },
      { q: "Can I dive in Cyprus without a certificate?", a: "Yes, with an instructor. It is called a try dive or Discover Scuba Diving, takes about half a day and costs €70 to €105. You need no experience, but you must be able to swim." },
      { q: "When is the best time to dive in Cyprus?", a: "From May to November the sea is 20 °C or warmer. In August it is 27 to 29 °C. September to early November is a good choice: the water is still warm and there are fewer people. In February it is about 17 °C, and some centres are closed." },
      { q: "How many dive sites are there?", a: "A study for the state counted 69 in 2026: 45 by boat and 24 from the shore. We describe the ones that several sources confirm. Others that centres in Paphos visit are the Roman Wall in the harbour, 6 metres deep and used for first dives, Cynthiana, the White River and Devil's Head in the Akamas." },
      { q: "Where can I see something with only a mask?", a: "The sculptures of MUSAN in Ayia Napa, the old harbour of Amathus in Limassol, the turtles of De Costa Bay in Protaras and the rocks around the Blue Lagoon in the Akamas. Use the filter “With a mask” to see all of them." },
      { q: "Do I have to pay the state for diving?", a: "We found no fee and no permit for divers. You pay the dive centre. The only things you may not enter without a written permit are the protected sea caves of Peyia, Ayia Napa, Agios Georgios Alamanou and Chalavro in the Akamas." },
    ] as QA[],
    howH: "How these pages are made",
    how: [
      "We have not dived these places on the portal's behalf, and we do not rate them. Each page brings together the pages of the tourism ministry, the dive centres' own descriptions, ship registers and news. All sources are listed at the bottom of each page.",
      "Where the sources disagree about a depth or a position, the page says so. A point marked as approximate is not good enough for navigation.",
      "The list covers the areas controlled by the Republic of Cyprus. This is information for choosing a dive, not a replacement for a course or a briefing: your instructor and the sea on that day always have the last word.",
      "Photos stay on Instagram. Posts appear on a page only when you press “See Instagram posts”; until then the page loads nothing from Instagram.",
    ],
  },
  /** /diving/how-to-dive/ */
  guide: {
    crumb: "What you need",
    h1: "What you need to dive in Cyprus",
    seoTitle: "Diving in Cyprus: certificate, prices, rules, season",
    desc: "What you need to dive in Cyprus: certificate or try dive, health form, rules, sea temperature by month, prices for 2026 and 2027 and who to call.",
    lead: "You can dive in Cyprus in two ways: with a certificate, or for the first time with an instructor. This page has what is the same for every place: papers, rules, water temperature, prices and what to do if something goes wrong.",
    steps: [
      { h: "1. With or without a certificate", p: [
        "Without a certificate you book a try dive. The instructor explains the equipment, you practise in shallow water and then swim down together. It takes about half a day. Children can do it from the age of 10, and some centres have a lesson for children from 8.",
        "To dive with a partner and a guide you need a course. Open Water is the first one and takes you to 18 metres. Children can take it from 10, with a limit of 12 metres until they are older. Advanced takes you to 30 metres, and that is what you need for most wrecks here.",
        "If your last dive was long ago, say so. A centre in Paphos asks for a refresher after one year.",
      ] },
      { h: "2. Your health", p: [
        "Every centre gives you a form with questions about your heart, lungs, ears and medicines. Answer honestly. If one of the answers is yes, you usually need a doctor's signature before you can dive, so ask for the form while you are still at home.",
        "Do not dive with a cold: you will not be able to clear your ears.",
      ] },
      { h: "3. How to choose a centre", p: [
        "Cyprus has no law for dive centres yet. In November 2026 parliament was still talking about it. So check a few things yourself: that the instructor has a card of a known agency such as PADI or SSI, that the centre is insured, and that there is oxygen on the boat.",
        "Some centres have a certificate called ISO 24803. It is voluntary and shows that somebody from outside has checked them. The tourism ministry has a list of centres with this certificate.",
      ] },
      { h: "4. The rules in the water", ul: [
        "Dive only within your certificate, and never alone.",
        "Carry a red or orange surface buoy, so that boats can see you.",
        "No alcohol for 24 hours before the dive.",
        "Touch nothing and feed nothing. For disturbing a turtle, a seal or a dolphin the fine can be up to €20,000.",
        "Do not enter the protected sea caves of Peyia, Ayia Napa, Agios Georgios Alamanou and Chalavro. Since March 2026 you need a written permit for them.",
        "Leave old pots and anchors where they are. They belong to the state. If you find something new, tell the police or a museum.",
        "Spearfishing has its own rules. Ask the Fisheries Department first.",
      ] },
      { h: "5. When to come and what to wear", dl: [
        { t: "December to April", d: "The sea is 17 to 20 °C. You need a thick suit of 7 mm. Boats go out less often, and some centres are closed." },
        { t: "May and June", d: "20 to 25 °C. A suit of 5 mm is comfortable, later 3 mm." },
        { t: "July to September", d: "26 to 29 °C. A thin suit of 3 mm is enough. This is the busiest time, so book a few days ahead." },
        { t: "October and November", d: "26 °C at first and 23 °C at the end. Warm water, clear sea and fewer people." },
      ], p: ["The temperatures below are at the surface. Deeper down it can be colder, above all in early summer. You can hire a suit from the centre."] },
      { h: "6. What it costs", dl: [
        { t: "Try dive", d: "€70 to €105" },
        { t: "Two dives from the shore", d: "€80 to €110" },
        { t: "The Zenobia, two dives with equipment", d: "€140 to €175" },
        { t: "The wrecks of Limassol, two dives", d: "€135 to €150" },
        { t: "Open Water course", d: "€450 to €695" },
        { t: "Advanced course", d: "€350 to €495" },
        { t: "A place on the boat for somebody who does not dive", d: "€50 to €70" },
      ], p: ["The prices below are from the websites of seven centres in December 2026, and one of them already shows 2027. Ask what is included: equipment, boat, lunch, transfer from the hotel, and in a course the card itself. Sometimes the card costs €100 more."] },
      { h: "7. Before the flight", p: [
        "Keep the last 24 hours before your flight free of diving. That is the advice of the tourism ministry. The international network DAN gives a minimum of 12 hours after one dive and 18 hours after several. So plan the dive for the start of your holiday, not for the last day.",
        "If you want to drive up to the Troodos mountains on the same day, ask the centre first: height matters for your body in the same way.",
      ] },
      { h: "8. If something goes wrong", p: [
        "Call 112. After a dive take every strange feeling seriously: pain in the joints, a tingling skin, dizziness, great tiredness. Breathe oxygen, lie down and do not wait until tomorrow.",
        "The pressure chamber for divers is at Ammochostos General Hospital in Paralimni. It takes diving accidents from all over Cyprus, day and night: +357 23 200000. Check before the trip that your travel insurance covers diving and the chamber.",
      ] },
    ] as Block[],
    packH: "What to take with you",
    pack: [
      "Your diver card, on paper or in the agency's app",
      "Logbook, if you want to dive the Zenobia or Jubilee Shoals",
      "Passport or ID card",
      "Insurance that covers diving, with its phone number",
      "A doctor's letter, if the health form asks for it",
      "Swimwear, a towel and something warm for the boat",
      "Water, a hat and sun cream",
      "Your own mask, if you have one that fits well",
    ],
    firstH: "Never dived? One step after another",
    firstP: "You do not have to decide everything at once. This order works for most people:",
    /** the numbered plan for beginners; `to`: slug of the page the step links to */
    first: [
      { t: "Look with a mask", p: "Start at the surface. In De Costa Bay in Protaras the turtles are often in 2 to 4 metres of water.", to: "de-costa-bay" },
      { t: "Do a try dive", p: "Green Bay is calm and 8 to 10 metres deep, with statues on the sand. An instructor stays next to you all the time.", to: "green-bay" },
      { t: "Take the Open Water course", p: "It takes a few days. Afterwards you can go to 18 metres with a partner, for example to the Vera K in Paphos.", to: "amphorae-caves-vera-k" },
      { t: "See a big wreck", p: "Some centres now take you to the upper side of the Zenobia with a guide. For the rest of the ship take the Advanced course.", to: "zenobia" },
    ],
    termsH: "Words you will hear",
    terms: [
      { t: "Try dive", d: "the first dive with an instructor, no certificate needed" },
      { t: "Open Water", d: "the first full course, down to 18 metres" },
      { t: "Advanced", d: "the second course, down to 30 metres" },
      { t: "Buddy", d: "your partner in the water: you watch each other" },
      { t: "Visibility", d: "how many metres you can see under water" },
      { t: "Swim-through", d: "a passage in the rock where you see the way out" },
      { t: "Nitrox", d: "air with more oxygen: more time at the same depth, needs its own short course" },
      { t: "Surface buoy", d: "a bright float that shows boats where you are" },
    ],
    faqH: "Before the first dive: questions",
    faq: [
      { q: "Do I need a permit to dive in Cyprus?", a: "No state permit that we could find. You need a certificate from a diving agency or an instructor next to you. A written permit is needed only for the protected sea caves." },
      { q: "Can I dive on my own, without a centre?", a: "Never alone: the police rules say you dive in pairs. Two certified divers can rent tanks and go from the shore, but on a new coast it is safer to take a guide." },
      { q: "From what age can children dive?", a: "A try dive and the Open Water course from 10, a short lesson in shallow water from 8. Parents sign the papers." },
      { q: "Can I dive in winter?", a: "Yes, but with fewer boats and a thicker suit. Cydive in Paphos and Pissouri Bay Divers say they are open all year. Cyprus Diving Centre in Protaras closes from December to March." },
      { q: "Does my travel insurance cover diving?", a: "Not always, and some policies have a depth limit. Read the conditions, or take a diver's insurance for the time of the trip." },
    ] as QA[],
    checked: (d: S) => `Rules and prices checked on ${d}. Both change, so ask the centre when you book.`,
    cta: "All dive sites",
  },
  /** home page tile and block */
  portal: {
    d: (n: S) => `${n} dive sites, from the Zenobia wreck to a calm bay for your first dive: depth, level, prices and dive centres.`,
    k: "Diving",
    h: "Down to the wrecks",
    s: (_n: S) => "dive sites",
    p: (v: { n: S; wrecks: S }) => `${v.n} dive sites, ${v.wrecks} of them wrecks. For each one: how deep it is, which certificate you need and how you get in, with dive centres and prices.`,
    cta: "All dive sites",
    alt: "Divers next to the side of the Zenobia wreck off Larnaca",
  },
  ui: {
    factsH: "At a glance",
    f: { kind: "What it is", depth: "Depth", level: "Who can dive", access: "How you get in", conditions: "Water", snorkel: "Worth it with a mask", rules: "Rules", also: "Other names" },
    yes: "Yes",
    no: "No",
    /** label of the coordinates: the wreck itself, the place where one enters, or roughly the area */
    point: { spot: "Position", entry: "Where you enter", about: "Approximate position" } as Record<S, S>,
    checked: (d: S) => `Checked on ${d}. The position is for choosing a place, not for navigation.`,
    photosH: (n: S) => `${n} on Instagram`,
    load: "See Instagram posts",
    own: "Dive centre's post",
    guest: "Diver's post",
    frame: (by: S) => `Instagram post by @${by}`,
    goesH: "Who takes you there",
    goesP: "These centres describe the place on their own websites. Whether there is a trip on your day depends on the season and the sea, so write first.",
    guideLink: "What you need to dive in Cyprus: rules, prices, season",
    faqH: (n: S) => `${n}: questions`,
    sourcesH: "Sources",
    sourcesNote: "We have not dived here ourselves. This page is put together from the sources below, in our own words.",
    kindSrc: {
      own: "a dive centre's own page", official: "official source", map: "map", site: "website", instagram: "Instagram post",
      review: "review", guide: "travel guide", listing: "price list or listing", news: "news article",
    } as Record<S, S>,
    areas: { "ayia-napa": "Ayia Napa and Protaras", larnaca: "Larnaca", limassol: "Limassol", paphos: "Paphos", latchi: "Latchi and Akamas" } as Record<S, S>,
    /** buttons of the filter (plural) and the table (singular) */
    kinds: { wreck: "Wrecks", reef: "Reefs and walls", cave: "Caves and tunnels", museum: "Museums and ruins" } as Record<S, S>,
    kinds1: { wreck: "Wreck", reef: "Reef or wall", cave: "Caves", museum: "Museum or ruins" } as Record<S, S>,
    levels: { try: "First dive", "open-water": "Open Water", advanced: "Advanced", expert: "Experienced" } as Record<S, S>,
    access: { shore: "From the shore", boat: "By boat", both: "Shore or boat" } as Record<S, S>,
    snorkelChip: "With a mask",
    shoreChip: "From the shore",
    /** a, b: metres */
    depth: (a: S, b: S) => `${a}–${b} m`,
    depthTo: (b: S) => `up to ${b} m`,
    map: "Open in Google Maps",
    since: (y: S) => `since ${y}`,
    moreH: "More dive sites",
    weatherLink: (n: S) => `Weather and sea in ${n} by month`,
  },
};
export type DiveDict = typeof divingEn;
