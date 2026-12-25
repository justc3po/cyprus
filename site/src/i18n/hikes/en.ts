// Hikes, English: the reference for the other languages (same keys and signatures, `satisfies HikesDict`).
// Facts come from the sources in src/data/hikes.ts (Department of Forests, Cyprus Tourism); every sentence is our own,
// written for a visitor, without ratings and without "we walked". Plain text only, no HTML.
// Region and level names are used as filter buttons, so keep them short.

export type S = string;
export interface QA { q: S; a: S }
export interface HikeText {
  name: S;
  /** one line under the name: what kind of trail it is and where */
  kicker: S;
  /** 2–3 sentences: what the walk is */
  desc: S;
  /** what you see on the way, 3–5 short items */
  see: S[];
  /** practical line: start/parking, season, water, safety, closure */
  tip: S;
  /** one sentence above "Show photos": what the Instagram posts of this card show (only when the hike has posts) */
  photos?: S;
  /** our line about each post, by shortcode */
  posts?: Record<S, S>;
}
/** Figures for the page texts, already formatted. */
export interface IndexV { n: S }

const WINTER = "Closed by the Department of Forests since 17 December 2026 for the winter.";

export const hikesEn = {
  nav: "Hikes",
  index: {
    h1: "Hiking trails in Cyprus",
    seoTitle: "Hiking trails in Cyprus: Troodos, Akamas, Cape Greco",
    desc: (v: IndexV) => `${v.n} hiking trails in Cyprus from the Forestry Department and Cyprus Tourism: length, time, difficulty, closures and the start on Google Maps.`,
    lead: (v: IndexV) => `${v.n} nature trails, from the pine forests of Troodos to the Akamas peninsula and the sea caves of Cape Greco. Each card gives the official length, walking time and difficulty, says whether the trail is open, and opens its starting point on Google Maps.`,
    filterH: "Show trails",
    regionLabel: "Area",
    levelLabel: "Difficulty",
    all: "All",
    count: (n: S) => `${n} trails`,
    none: "No trails of this kind here yet.",
    closedNote: "Most Troodos trails close every winter because of snow, ice and landslides; the Department of Forests reopens them in spring.",
    howH: "How this list was made",
    how: [
      "We started from the Department of Forests list of nature trails, about 115 trails in and outside the state forests, and the 32 trails that Cyprus Tourism features on visitcyprus.com. To those we added the trails that come up most on hiking apps and in the island's hiking communities.",
      "Length, time, difficulty, start point and closures come from the Forestry Department pages and map data first, then from Cyprus Tourism. Where the sources disagree, we give the Forestry figure. All facts were checked on 25 December 2026; trails close at short notice, so check the latest Forestry announcement before you go.",
      "We do not draw the full trail lines: the map pin shows only where each trail starts. We do not rate the trails; the difficulty is the official one.",
    ],
    faqH: "Hiking in Cyprus: questions",
    faq: (v: IndexV): QA[] => [
      { q: "When is the best time to hike in Cyprus?", a: "The coastal trails of Akamas and Cape Greco can be walked all year, though summer middays are very hot. In Troodos the Forestry Department recommends March to November, and April to October for the wheelchair trail at Livadi. Spring brings the wild orchids to Cape Greco." },
      { q: "Are the Troodos trails open in winter?", a: "Usually not all of them. On 17 December 2026 the Department of Forests closed 15 trails around Troodos until further notice because of snow, frost, erosion and landslides, among them Artemis, Atalanti, Persephone, Kalidonia, Psilo Dentro – Pouziaris, Teisia tis Madaris and the Troodos part of the E4. The same happens most winters, and the trails reopen in spring." },
      { q: "Which trails are the easiest?", a: "Among those rated easy by the Forestry Department: Artemis, an almost level loop at about 1,850 m; Persephone and Livadi near Troodos Square; the coastal paths at Cape Greco, such as Sea Caves – Agioi Anargyroi and Konnoi – Cyclops Cave; Petra tou Romiou; and Oroklini near Larnaca." },
      { q: "Is Avakas Gorge open?", a: "No. The Department of Forests closed it on 6 December 2025 after rockfalls and high water, and Cyprus Tourism still lists it as temporarily closed. In March 2026, 31 hikers had to be rescued there." },
      { q: "Do I need a guide, a ticket or a permit?", a: "No. The nature trails of the Department of Forests and the community trails are free and open to everyone, and junctions have wooden signposts. Walk on the marked path, tell someone where you are going, and in an emergency call 112." },
      { q: "Is there drinking water on the trails?", a: "Rarely. Most Troodos trails have none. There are drinking-water taps on Atalanti, 3 km from the start, at Doxa soi o Theos on the Madari ridge, at the Kionia picnic site and at the Petra tou Romiou picnic site. The taps on the Aphrodite and Adonis trails in Akamas are not drinking water. Carry at least a litre or two, more in summer." },
      { q: "Can I bring my dog?", a: "None of the trails on this page is marked as suitable for dogs in the Forestry Department's data. The Department has dedicated dog paths in the Athalassa (Nicosia) and Polemidia (Limassol) national forest parks." },
      { q: `How were these ${v.n} trails chosen?`, a: "We took the trails that Cyprus Tourism features, added those that hikers walk most according to hiking apps and the island's hiking groups, and kept only trails with official facts. Closed trails stay on the list with their status, because people still look for them." },
    ],
    sourcesH: "Sources",
    credit: "Trail data: Department of Forests, Republic of Cyprus; Cyprus Deputy Ministry of Tourism.",
  },
  ui: {
    regions: { paphos: "Paphos", latchi: "Akamas & Polis", limassol: "Limassol", troodos: "Troodos", nicosia: "Nicosia", larnaca: "Larnaca", "ayia-napa": "Ayia Napa & Cape Greco" } as Record<S, S>,
    levels: { easy: "Easy", moderate: "Moderate", hard: "Hard" } as Record<S, S>,
    km: (n: S) => `${n} km`,
    time: (a: S, b: S) => (a === b ? `${a} h` : `${a}–${b} h`),
    loop: "Loop",
    linear: "One way",
    alt: (a: S, b: S) => `${a}–${b} m`,
    water: "Drinking water on the way",
    start: "Start on Google Maps",
    startLabel: (n: S) => `Start of ${n} on Google Maps`,
    open: "Open",
    closed: (d: S) => `Closed since ${d}`,
    partly: (d: S, u?: S) => (u ? `Partly closed from ${d} to ${u}` : `Partly closed since ${d}`),
    seeH: "On the way",
    popular: "Popular",
  },
  hikes: {
    // ───── Troodos ─────
    "kalidonia-caledonia-waterfall": {
      name: "Kalidonia (Caledonia) Waterfall trail",
      kicker: "Stream-side forest walk to a waterfall above Platres",
      desc: "One of the best-known walks in Cyprus: a 3 km path down the valley of the Kryos Potamos, the Cold River, which flows all year, between the old Troodos – Platres road and Psilo Dentro above Pano Platres. On the way it passes the Kalidonia waterfall. From the upper start to the waterfall it is part of the E4 European path.",
      see: ["The Kryos Potamos stream", "The Kalidonia (Caledonia) waterfall", "Dense forest in a narrow valley", "Stepping-stone crossings of the stream"],
      tip: `${WINTER} When open: start at the top, 2–3 km from Troodos Square on the old road below the Presidential summer residence, or at the bottom at Psilo Dentro near Pano Platres. There is no drinking water, and the stones in the stream are slippery; best March to November.`,
      photos: "Two reels of the walk up the stream to the waterfall, one after a wet winter.",
      posts: { "DbfWGotIN2A": "Walking up the shaded stream path to the waterfall.", "DYZr9p6MsTh": "The forest path ending at a full waterfall after a wet winter." },
    },
    atalanti: {
      name: "Atalanti trail",
      kicker: "Long loop around Mount Olympos from Troodos Square",
      desc: "A 14 km loop around Chionistra, the summit of Mount Olympos, at about 1,700–1,800 m, starting and ending at Troodos Square. It runs through black pine and Troodos juniper with views over much of the island, and it is one of the Troodos Geopark geotrails.",
      see: ["A juniper about 800 years old, one of the largest on the island", "The entrance of a chrome mine gallery, closed since 1982", "Black pine forest", "Views in almost every direction"],
      tip: `${WINTER} When open, the best months are March to November. There is a drinking-water tap 3 km from the start. After about 9 km the path meets the Troodos – Prodromos road: cross it and walk about 200 m along the forest road towards Agios Nikolaos tis Stegis, where a wooden sign shows the way back to the square.`,
      photos: "Two reels from the pine forest on the trail, on a rainy day and in snow.",
      posts: { "DdMYA4sug7o": "The path through the pines on a rainy day.", "DWl8xG5Ccwn": "The same stretch of the trail in snow and in the green season." },
    },
    artemis: {
      name: "Artemis trail",
      kicker: "Easy high loop around the summit of Olympos",
      desc: "The highest trail in Cyprus: a 7 km loop around Chionistra, the top of Mount Olympos, at about 1,850 m. It stays almost level and runs through black pine forest above the Atalanti trail, and the two can be joined where they come close. It is a Troodos Geopark geotrail.",
      see: ["Two black pines about 500 years old", "Remains of makeshift fortifications built by Venetian officers in 1571", "Rare mountain plants and rocks", "Views in every direction"],
      tip: `${WINTER} The start is on the Chionistra road, 300 m from the Troodos – Prodromos road. No drinking water on the way; best March to November.`,
      photos: "A reel of the loop around the summit, with pines and wide views.",
      posts: { "C5TOQjBMzoZ": "The loop around the Olympos summit, with pines and wide views." },
    },
    persephone: {
      name: "Persephone trail",
      kicker: "Short forest walk to a viewpoint near Troodos Square",
      desc: "A 3 km path that starts 150 m south of Troodos Square, towards the police station, and ends at a viewpoint called Makria Kontarka. The first 2 km run through dense black pine forest. It is part of the E4 European path.",
      see: ["Black pine forest", "Wide views to the south and south-west from the end", "Links to the Pouziaris and Kalidonia trails"],
      tip: `${WINTER} It is one way, so count about 2 hours there and back. Gentle gradients, no drinking water; best March to November.`,
      photos: "A group walk with dogs and a set of photos from the trail.",
      posts: { "DZVGBYXurUM": "A group walk with dogs and the mountain views on the way.", "DfFg4_vEaiB": "Photos taken along the trail." },
    },
    "millomeris-waterfall": {
      name: "Millomeris Waterfall trail",
      kicker: "Short, steep walk down to a waterfall below Pano Platres",
      desc: "A 1.2 km community path from Pano Platres down to the Millomeris waterfall. The first half follows the Kryos Potamos through thick vegetation; the second crosses open hillside with low scrub and views to the south.",
      see: ["The Millomeris waterfall", "Lush stream-side vegetation", "Open mountain scrub with views south"],
      tip: "Start between the Faneromeni church and the centre of Pano Platres, closer to the church. A dirt road from the Platres – Limassol road also leads to just before the waterfall. Steep, with stream crossings and slippery stones, and no drinking water. It is not on the winter closure list of 17 December 2026.",
      photos: "Two reels of the waterfall and the green gorge around it.",
      posts: { "Dd6tQgjKz0_": "The tall waterfall below Pano Platres.", "DZFmbDtI2ok": "The waterfall and the green gorge around it." },
    },
    "psilo-dentro-pouziaris": {
      name: "Psilo Dentro – Pouziaris trail",
      kicker: "Steep forest loop above Platres",
      desc: "A 9 km loop from Psilo Dentro above Pano Platres up to the Pouziaris ridge and back, with about 500 m between its lowest and highest points. The first kilometre runs through Calabrian pine; higher up it crosses a dense, tall black pine forest.",
      see: ["Calabrian pine and black pine forest", "Panoramic views towards the south coast from the highest points", "The link to the Kalidonia trail near Psilo Dentro"],
      tip: `${WINTER} The start is where the Platres – Mesa Potamos forest road meets the Moniatis – Platres – Troodos road. Steep ups and downs, no drinking water; best March to November.`,
    },
    "madari-ridge-loop": {
      name: "Madari ridge loop",
      kicker: "Ridge walk around Adelfoi peak in Pitsilia",
      desc: "Four linked trails make a 13 km loop along the Madari ridge, mostly at 1,400–1,600 m, with views over Troodos, the Pentadaktylos range, Morphou Bay and the south coast. It passes through golden oak, Cyprus cedar and Calabrian pine in the Mavra Dasi, the Black Forests, one of the least disturbed forests on the island. Two of its trails are part of the E4.",
      see: ["All-round views from the ridge", "Adelfoi peak (1,613 m) and the Madari fire lookout", "Golden oak, a tree found only in Cyprus, and Cyprus cedar", "A giant kermes oak on a short side path"],
      tip: "The Doxa soi o Theos – Madari lookout stretch has been closed since 17 December 2026 for the winter, so the full loop is not possible until it reopens. Starts: Doxa soi o Theos on the Kyperounta – Spilia road, with a drinking-water tap; Moutti tis Choras above Spilia; Selladi tou Karamanli; or the lookout. Hard, about 5.5 hours for the whole loop.",
      photos: "A reel of a day on the rocky ridge.",
      posts: { "C1v9buTIsLI": "A day on the rocky ridge of the loop." },
    },
    "teisia-tis-madaris": {
      name: "Teisia tis Madaris trail",
      kicker: "Cliff-top loop below the Madari fire lookout",
      desc: "A 3 km loop from just below the Madari fire lookout on Adelfoi peak (1,613 m). It runs past tall cliffs and unusual rock and is a Troodos Geopark geotrail.",
      see: ["High cliffs along the path", "Rocks of geological interest", "Views over the Mesaoria plain and Morphou Bay", "The Madari fire lookout tower"],
      tip: `${WINTER} By car, take the Chandria – Polystypos road towards Adelfoi peak, 3 km; the last 800 m to the start are on a dirt road. The Forestry Department rates it moderate, Cyprus Tourism hard.`,
      photos: "A reel of the loop's narrow rocky start, its benches and viewpoints.",
      posts: { "Dg9sbBPoaQq": "The narrow rocky start, the benches and the viewpoints." },
    },
    "doxa-soi-o-theos-madari": {
      name: "Doxa soi o Theos – Madari lookout",
      kicker: "Climb to the Madari fire lookout from the Kyperounta road",
      desc: "A 3.8 km path that climbs about 270 m from Doxa soi o Theos, between Kyperounta and Spilia, to the fire lookout on Madari. It is one of the four trails of the Madari ridge loop and part of the E4.",
      see: ["The Madari ridge and its views", "Golden oak and pine forest", "The fire lookout near Adelfoi peak"],
      tip: `${WINTER} Doxa soi o Theos is 2 km from Kyperounta and 5 km from Spilia, and has a drinking-water tap. It is one way: walk back the same path or arrange a pick-up near the lookout.`,
      photos: "Two reels from the fire lookout at the top, one at sunset above the clouds.",
      posts: { "DP6m_l-ClOE": "Sunset above the clouds at the fire lookout.", "DDVF7AxsO_2": "The view from the fire lookout at the top." },
    },
    livadi: {
      name: "Livadi trail",
      kicker: "Short wheelchair-friendly loop near Troodos Square",
      desc: "A 1.5 km loop on a level gravel surface, made so that wheelchair users can reach a viewpoint over the Solea valley. It starts about 300 m up the narrow paved road to the Kampos tou Livadiou picnic site.",
      see: ["Black pine and juniper forest", "A viewpoint over the Solea valley", "The Kampos tou Livadiou picnic site"],
      tip: `${WINTER} Best April to October. To close the loop, turn back at the viewpoint, walk about 100 m the same way and turn right at the sign. No drinking water.`,
    },
    "kampos-tou-livadiou": {
      name: "Kampos tou Livadiou trail",
      kicker: "Short forest loop by a picnic site near Troodos",
      desc: "A 3 km loop off the road to the Kampos tou Livadiou picnic site, 1.5 km from Troodos Square towards Karvounas. It passes many very old black pines and links with the Livadi and Mnimata Piskopon trails.",
      see: ["Centuries-old black pines", "Juniper thickets", "Views over the Solea valley", "The Kampos tou Livadiou picnic site"],
      tip: `${WINTER} At the start the path crosses forest roads, so follow the signs. No drinking water; best March to November.`,
    },
    "mnimata-piskopon": {
      name: "Mnimata Piskopon trail",
      kicker: "Long descent from Troodos towards Agios Nikolaos tis Stegis",
      desc: "An 8 km path that starts level near the Kampos tou Livadiou picnic site and then drops about 900 m along the edge of cliffs above the Chromio river. It ends on the dirt road between Platania and the church of Agios Nikolaos tis Stegis.",
      see: ["Black pine forest", "Cliff-edge views of the Solea valley, Morphou Bay and Chionistra", "The 11th-century church of Agios Nikolaos tis Stegis, a UNESCO site, at the bottom"],
      tip: `${WINTER} It is one way and ends far from the start: from the dirt road you can walk on to Agios Nikolaos tis Stegis, Kakopetria or Platania, so arrange transport back. The first kilometre is shared with the Kampos tou Livadiou trail. No drinking water.`,
    },
    "kannoures-agios-nikolaos-tis-stegis": {
      name: "Kannoures – Agios Nikolaos tis Stegis trail",
      kicker: "Downhill valley walk from Troodos towards Kakopetria",
      desc: "A 9 km descent of almost 800 m from the source of the Karkotis river, 1 km before Troodos Square on the Karvounas road, down the valley to the church of Agios Nikolaos tis Stegis. From there you can walk on about 3 km by road to Kakopetria.",
      see: ["The spring of the Karkotis river", "Untouched forest in the Karkotis valley", "The closed chrome mine", "The 11th-century painted church of Agios Nikolaos tis Stegis, a UNESCO site"],
      tip: `${WINTER} A steep one-way descent with frequent stream crossings, so arrange to be picked up below. No drinking water.`,
    },
    "prodromos-dam-stavroulia": {
      name: "Prodromos Dam – Stavroulia trail",
      kicker: "Steep forest descent below Prodromos dam",
      desc: "A path that starts on the Troodos – Prodromos road just above Prodromos dam, 8 km from Troodos Square, and drops about 300 m through dense black pine forest. It has two finishes, 4.5 km or 5.5 km from the start, both on the road down the north side of the mountain.",
      see: ["Views of Morphou Bay and the Troodos range", "Abandoned chrome mine tunnels to the east", "Black pine forest", "Prodromos dam and its picnic site"],
      tip: `${WINTER} The descent is very steep. Both finishes are on the Pedoulas – Kakopetria road, so plan transport back. No drinking water.`,
    },
    "prodromos-zoumi": {
      name: "Prodromos – Zoumi trail",
      kicker: "Forest path with valley views from Prodromos",
      desc: "A 3 km path from the playground in Prodromos through black pine forest to the Zoumi area, where it joins the Prodromos Dam – Stavroulia trail. Viewpoints on the way look over the Marathasa valley and Morphou Bay.",
      see: ["Black pine forest", "Views of the Marathasa valley, Morphou Bay, Kykkos Monastery and Tripylos", "Vouni Panagias in the distance"],
      tip: `${WINTER} To make it a loop, come back along the Prodromos – Troodos road, 2.7 km more. Official sources disagree on the length, from 3 to 12 km, so follow the signs. No drinking water.`,
    },
    "trooditissa-foini": {
      name: "Trooditissa – Foini trail",
      kicker: "Downhill walk past a waterfall to Foini village",
      desc: "A 4.3 km descent from near Trooditissa Monastery to the village of Foini, about 400 m lower, mostly along a forest road. About 3 km from the monastery it passes the Chantara waterfall.",
      see: ["The Chantara waterfall", "Rich mountain vegetation", "Views over Foini"],
      tip: "Start on the Platres – Prodromos road near Trooditissa Monastery, or walk it uphill from Foini. The forest road is open to cars, so watch for traffic. No drinking water; best March to November. It is not on the winter closure list of 17 December 2026.",
      photos: "A hike from Prodromos to Foini and a photo of Chantara waterfall, which the trail passes.",
      posts: { "DZQPsyZsT1g": "A hike from Prodromos past Trooditissa to Foini, with a dip at Chantara waterfall.", "Db20VvLiFus": "Chantara waterfall near Foini." },
    },
    chrysovrysi: {
      name: "Chrysovrysi trail",
      kicker: "Short descent from a mountain spring on the Karvounas – Troodos road",
      desc: "A 1.5 km path that starts 300 m from the Chrysovrysi spring on the Karvounas – Troodos road and drops about 250 m through the forest towards Amiantos.",
      see: ["The Chrysovrysi spring near the start", "Forest on the slopes above Amiantos", "A short, steady descent"],
      tip: "Drinking water at the spring by the start. It is one way and downhill, so the walk back is uphill. It is not on the winter closure list of 17 December 2026.",
    },
    "loumata-ton-aeton": {
      name: "Loumata ton Aeton trail",
      kicker: "Riverside walk at Kato Amiantos",
      desc: "A 2.5 km path that crosses a hillside west of Kato Amiantos and follows the river through thick vegetation to Amiantos park. It passes a restored hideout of EOKA fighters.",
      see: ["The Loumata ton Aeton stream", "A restored EOKA hideout", "Lush stream-side vegetation"],
      tip: `${WINTER} Start on the road between Kato Amiantos and the SEK holiday camp; village roads let you make it a loop. It crosses the river, which runs high in winter; best April to November.`,
      photos: "Two reels of the green stream valley, its water and rocks.",
      posts: { "DWRjLKRCGwj": "The green stream valley at Amiantos.", "DerAOedoSmb": "Water, rocks and forest along the trail." },
    },
    "panagia-tou-araka-stavros-tou-agiasmati": {
      name: "Panagia tou Araka – Stavros tou Agiasmati trail",
      kicker: "Walk between two UNESCO painted churches in Pitsilia",
      desc: "A 7 km path between two of the painted churches of the Troodos UNESCO site: Panagia tou Araka at Lagoudera, from 1192, and Stavros tou Agiasmati, from 1494. It crosses pine forest, vineyards and almond groves along old dry-stone walls.",
      see: ["Panagia tou Araka and its 12th-century frescoes", "An oak about 700 years old at the church entrance", "Stavros tou Agiasmati, 8 km from Platanistasa", "Views of Kionia, the Morphou plain, Pentadaktylos, Olympos and Madari"],
      tip: "One way, about 3 hours; start at either church. Stavros tou Agiasmati is open 10:00–17:00 daily according to the Forestry Department. The path links with the Lagoudera – Agros – Madari trails.",
      photos: "A reel of the quiet path between the two painted churches.",
      posts: { "DVwkwnbCW-l": "The quiet path between the two painted churches." },
    },
    "agia-eirini-limeria": {
      name: "Agia Eirini – Limeria trail",
      kicker: "Steep climb to the hideouts of Limeria above Agia Eirini",
      desc: "A 5 km path that climbs about 300 m from the village of Agia Eirini through Calabrian pine to Limeria, where fighters of the 1955–1959 struggle had their hideouts. The views open over Morphou Bay.",
      see: ["Hideouts of the 1955–1959 struggle", "Calabrian pine forest", "Views over Morphou Bay"],
      tip: "A steep uphill. For a shorter walk, drive about 2 km on the dirt road from Spilia to Selladi tis Straorouthkias and walk the last 2 km to Limeria, shared with the Kourdali – Limeria trail.",
    },
    "xyliatos-dam": {
      name: "Xyliatos Dam trail",
      kicker: "Loop around a reservoir in the Troodos foothills",
      desc: "A 3.8 km loop around Xyliatos dam, about 2 km south of the village, following the highest water line of the reservoir.",
      see: ["The reservoir from all sides", "The dam's picnic site, reached by steps"],
      tip: "Start above the dam's overflow or at the picnic site. It is not on the winter closure list of 17 December 2026.",
      photos: "Two reels of the reservoir: overflowing after the spring rains, and low and full again.",
      posts: { "DWv7BsaDYWr": "The dam overflowing into a big waterfall after the spring rains.", "DfUqkO8gw1Y": "The reservoir low and then full again, with the lakeside path and forest." },
    },

    // ───── Akamas & Polis ─────
    "aphrodite-akamas": {
      name: "Aphrodite trail (Akamas)",
      kicker: "Coastal hill loop from the Baths of Aphrodite",
      desc: "A 7.5 km loop from the Baths of Aphrodite, west of Latchi, up into the Akamas forest and back. It climbs about 300 m, passes Moutti tis Sotiras and the ruins of Pyrgos tis Rigainas, the Queen's Tower, and looks out across Chrysochou Bay.",
      see: ["The Baths of Aphrodite and the Akamas botanical garden at the start", "Pyrgos tis Rigainas, ruins that may belong to a medieval monastery", "A centuries-old oak near the ruins", "Views of Cape Arnaoutis, Polis and the Paphos forest"],
      tip: "From 9 November to 31 December 2026 the section from Moutti tis Sotiras through Kakoskali to the Baths is closed for forest-road works; check for a new notice before you go in January. The taps on the way are not drinking water, so carry your own. Rocky in places; walkable all year.",
      photos: "Two reels of the loop and its views over the Akamas coast.",
      posts: { "DZb4FIDIzf3": "The loop from the Baths of Aphrodite with views over the coast.", "DZmx9bANFA2": "Coastal views and the bench viewpoint on the way." },
    },
    adonis: {
      name: "Adonis trail",
      kicker: "Forest loop from the Baths of Aphrodite to the Queen's Tower",
      desc: "A 7.5 km loop that starts 400 m before the Baths of Aphrodite on the road from Latchi and climbs about 280 m into the Akamas forest. It shares the stretch to Pyrgos tis Rigainas with the Aphrodite trail and is part of the E4.",
      see: ["Pyrgos tis Rigainas, the Queen's Tower ruins", "A centuries-old oak by the ruins", "The Kefalovrysia spring", "Views of Polis, the Paphos forest and Akamas"],
      tip: "The last 400 m follow the road back to the start. The tap at Kefalovrysia is not drinking water. Rocky and slippery in places. The neighbouring Aphrodite trail is partly closed until 31 December 2026.",
      photos: "A reel of the loop with a detour to the Moutti tis Sotiras viewpoint.",
      posts: { "DWBuZL3jdA0": "The loop with a detour to the Moutti tis Sotiras viewpoint." },
    },
    "avakas-gorge": {
      name: "Avakas Gorge trail",
      kicker: "Limestone gorge on the Akamas west coast",
      desc: "A gorge cut by the Avgas stream in the limestone of south-west Akamas, near Toxeftra Bay. The marked walk goes about 1.1 km into the gorge, where the walls close in overhead.",
      see: ["Sheer limestone walls", "The stream bed you walk in", "The Akamas centaury, a rare plant that grows only here", "Toxeftra Bay near the start"],
      tip: "Closed since 6 December 2025 after rockfalls and high water, and still closed. Anyone who goes in does so at their own risk: 31 hikers had to be rescued there in March 2026. When it reopens, check the weather first, as the water rises fast in a storm.",
      photos: "Two reels from inside the gorge, filmed before the closure.",
      posts: { "DNGEdEZo6PB": "Walking between the tall limestone walls of the gorge.", "DcX0KRIob1t": "The walk from the car park into the gorge." },
    },
    smigies: {
      name: "Smigies trail",
      kicker: "Ridge loops above Neo Chorio with views of both Akamas coasts",
      desc: "Two loops from the Smigies picnic site, 2.5 km west of Neo Chorio: a short one of 2.5 km and a long one of 7.5 km. Both pass the Piana fire lookout and look over Lara Bay to the west and Chrysochou Bay to the east. The trail is part of the E4.",
      see: ["Views of Lara Bay, Latchi, Polis and the Paphos forest", "Old mines and abandoned kilns on the long loop", "Dense Akamas forest", "The Piana fire lookout"],
      tip: "Drinking water at the picnic site; the tap at Kefalovrysia on the long loop is not drinkable. Sources give the long loop as 6 or 7.5 km and 2 to 3 hours. Rocky and slippery in places; walkable all year.",
      photos: "A reel of the short loop walked with a dog.",
      posts: { "DaTBuGTMKEP": "The short loop walked with a dog." },
    },
    pissouromoutti: {
      name: "Pissouromoutti trail",
      kicker: "Short hill loop from the Smigies picnic site",
      desc: "A 3 km loop around and over Pissouromoutti hill, starting at the Smigies picnic site near Neo Chorio. It climbs through pine, juniper and lentisk to a summit with all-round views.",
      see: ["Views of Chrysochou Bay to the north-east and the Akamas beaches to the west", "Partly shaded pine woodland", "A panoramic summit"],
      tip: "Drinking water at the picnic site. Ups and downs around the hill; walkable all year. The Smigies loops start next to it.",
    },

    // ───── Paphos ─────
    "venetian-bridges": {
      name: "Venetian Bridges trail",
      kicker: "Long forest walk linking three medieval bridges",
      desc: "A 17 km, six-hour path through the Paphos forest from Kaminaria to Vretsia that links three medieval stone bridges: Elia, Kelefos and Roudias. The views are wide for most of the way.",
      see: ["The Elia, Kelefos and Roudias bridges", "Arminou dam", "The Pera Vasa picnic site, with part of the trunk of a giant pine on show", "Saouris, a farm of Kykkos Monastery, and its cave", "A vulture viewing point"],
      tip: "Long and hard, and the sources mention no drinking water, so carry plenty. You can walk it in stages: Kaminaria – Elia bridge 3.2 km (1 h), Elia – Kelefos 3.9 km (2 h), Kelefos – Roudias 6.9 km (2 h), Roudias – Vretsia 3 km (1 h). It is one way, so arrange transport.",
      photos: "A reel of the Elia bridge and infrared photos of two of the bridges.",
      posts: { "DXEQRACCPma": "The single-arch Elia bridge over the river.", "DafwFO8DIFZ": "Infrared photos of the Kelefos and Elia bridges in the forest." },
    },
    "vouni-panagias": {
      name: "Vouni Panagias trail",
      kicker: "Vineyard and hill loop from Pano Panagia",
      desc: "A 9.8 km community trail from the village of Pano Panagia through vineyards and the Natura 2000 area of Vouni Panagias. Near the end you can go straight back to the village or take the longer way via Chrysorrogiatissa Monastery.",
      see: ["Views of Panagia, the Akamas peninsula, the Paphos forest and Troodos", "Vineyards", "The Vouni fire lookout", "Chrysorrogiatissa Monastery on the longer finish"],
      tip: "Start in Pano Panagia, opposite the cultural centre just below the church. Rated hard by the Forestry Department because of the climbs; about 3 hours.",
    },
    "petra-tou-romiou": {
      name: "Petra tou Romiou trail",
      kicker: "Easy walk in the hills above Aphrodite's Rock",
      desc: "A 7.1 km path through the national forest park above Petra tou Romiou, mostly on forest roads, with the rock in sight almost all the way. It ends at a car park on the park's western edge.",
      see: ["Petra tou Romiou, Aphrodite's birthplace in legend", "Coastal scrub and new Forestry plantings", "The park's picnic site, with drinking water and toilets"],
      tip: "Start at the tourist pavilion by the rock on the coastal road. The forest roads let you make shorter or longer loops, and the park can also be reached from the Aphrodite Hills resort next to it.",
      photos: "A reel of Aphrodite's Rock and the coast below the trail.",
      posts: { "DWlFCCoAZ3M": "Aphrodite's Rock and the coast." },
    },
    ezousa: {
      name: "Ezousa walking trail",
      kicker: "Valley loop from Episkopi village, Paphos",
      desc: "A 7.6 km loop from the Environmental Information Centre in Episkopi, a village in the Ezousa valley north-east of Paphos. It goes down into the valley and back up again.",
      see: ["The Ezousa river valley", "The Environmental Information Centre at the start", "Climbs and descents around the valley"],
      tip: "About 3 hours, rated moderate by Cyprus Tourism. It is not part of the Forestry Department network.",
    },
    "moutti-tou-stavrou": {
      name: "Moutti tou Stavrou trail",
      kicker: "Easy loop in the Paphos forest above Stavros tis Psokas",
      desc: "A 2.5 km loop from Selladi tou Stavrou, the crossroads of the roads to Kykkos, Stavros tis Psokas and Pyrgos Tyllirias, through natural Calabrian pine in the heart of the Paphos forest.",
      see: ["Views of Morphou Bay and the east side of Akamas", "Calabrian pine forest", "A path to the Zacharou fire lookout", "A branch to the Stavros tis Psokas helipad, 1.5 km"],
      tip: "About 500 m from the start, keep right at the fork to stay on the loop. The Stavros tis Psokas forest station is 3 km below the start.",
    },

    // ───── Limassol ─────
    "kyparissia-germasogeia-dam": {
      name: "Kyparissia – Germasogeia Dam trail",
      kicker: "Descent through rare cypress forest to Germasogeia dam",
      desc: "An 11 km path in the Limassol forest that starts in the hills off the Parekklisia – Kellaki road and drops about 550 m to Germasogeia dam. It runs briefly along the Kyparissia river and through rare natural stands of cypress with spreading branches.",
      see: ["Natural cypress forest", "A short stretch along the Kyparissia river", "Views of Germasogeia dam and Limassol"],
      tip: "The start is reached by dirt and forest roads off the Parekklisia – Kellaki road. Very steep downhill at the start. It is one way to the dam, so arrange transport back; a 3.7 km loop from the same start takes about 1.5 hours.",
      photos: "A photo from the top over the reservoir, the port and the salt lake.",
      posts: { "DItqbLhozXT": "The view from the peak over the reservoir, Limassol port and the salt lake." },
    },
    "apollon-hylates-kourion": {
      name: "Apollon Hylates trail, Kourion",
      kicker: "Short walk between the Sanctuary of Apollo and ancient Kourion",
      desc: "A 2 km path that starts opposite the Sanctuary of Apollo Hylates, west of Kourion, crosses scrub of lentisk, juniper and scattered pines and passes the ancient stadium of Kourion. It ends on a hill next to the basilica outside the city walls.",
      see: ["The ancient stadium of Kourion", "Views of the ancient city on the opposite slope", "Episkopi beach below", "Lentisk, juniper and scattered pines"],
      tip: "The path is free; the Sanctuary and Kourion have their own tickets and opening hours. About 40 minutes one way.",
      photos: "Photos of the Sanctuary of Apollo Hylates, where the trail runs.",
      posts: { "DPqmsYCjCsu": "The ruins of the Sanctuary of Apollo Hylates." },
    },

    // ───── Nicosia ─────
    "kionia-profitis-ilias": {
      name: "Kionia – Profitis Ilias trail",
      kicker: "Long descent from Kionia through the Machairas forest",
      desc: "A 7 km path from the Kionia picnic site, at about 1,250 m in the Machairas forest, down to the monastery of Profitis Ilias, almost 600 m lower. It runs through forest with wide views over the Mesaoria plain and is part of the E4.",
      see: ["Views over the Mesaoria plain", "The Machairas forest", "The monastery of Profitis Ilias at the end"],
      tip: "Drinking water at the Kionia picnic site. Reach the start from the Machairas Monastery road or from Vavatsinia. The descent gets steep towards the end, and the monastery is reached only by dirt roads, about 8 km from Lythrodontas, so arrange transport.",
    },
    "machairas-lazanias": {
      name: "Machairas – Lazanias trail",
      kicker: "E4 stretch from Machairas Monastery down to Lazanias",
      desc: "A 3 km community path that starts 500 m from Machairas Monastery and goes down to the village of Lazanias, crossing the Pedieos river. It is part of the E4 and continues as the 2 km Lazanias – Fikardou trail.",
      see: ["The Pedieos river and its plants", "Machairas Monastery near the start", "The village of Fikardou, 2 km further on the E4"],
      tip: "Rated hard by the Forestry Department. One way, about 1 hour; add the Lazanias – Fikardou trail for a longer walk.",
      photos: "A reel of a club hike from Machairas down to Lazanias.",
      posts: { "DT8fkixDZle": "A club hike from Machairas down to Lazanias, crossing the river." },
    },

    // ───── Larnaca ─────
    "agia-varvara-stavrovouni": {
      name: "Agia Varvara – Stavrovouni trail",
      kicker: "Path up the hill of Stavrovouni Monastery",
      desc: "A 3 km path that starts at the church of Agia Varvara at the foot of Stavrovouni and leads up the hill towards the monastery on the summit. It is part of a network of linked trails of about 20 km around the hill.",
      see: ["Views over the Mesaoria plain, Larnaca and Nicosia", "Rich wild plants and birds", "The link to the Stavrovouni – Anglisides trail, with views of Larnaca airport and the salt lake"],
      tip: "Stavrovouni Monastery admits men only. One way, about 1 hour; come back the same way or on another trail of the network.",
      photos: "A reel of the pine slopes below Stavrovouni monastery at golden hour.",
      posts: { "DYl3VINFOhR": "Pine slopes and a golden-hour view below the monastery." },
    },
    oroklini: {
      name: "Oroklini trail",
      kicker: "Easy forest loop above Oroklini with views of Larnaca Bay",
      desc: "An 8.2 km loop from the Oroklini picnic site through the state forest above the village. It passes the church of Profitis Ilias and runs partly alongside the E4.",
      see: ["The church of Profitis Ilias", "The saint's footprints in a nearby rock, as local tradition has it", "Views of Larnaca Bay and the town"],
      tip: "Rated easy, about 2–2.5 hours. Start at the Oroklini picnic site.",
    },
    choirokoitia: {
      name: "Choirokoitia trail",
      kicker: "Short path by the Neolithic settlement of Choirokoitia",
      desc: "A 2 km community path between the archaeological site of Choirokoitia, one of the most important Neolithic settlements and a UNESCO World Heritage Site, and the village of the same name.",
      see: ["The Neolithic settlement of Choirokoitia", "The village of Choirokoitia", "The churches of Agios Fanourios and Agios Nektarios near the start"],
      tip: "Start on the road to Choirokoitia just after the archaeological site's car park, or walk it the other way from the village. The site itself has a ticket.",
      photos: "A photo from the trail by the Neolithic settlement.",
      posts: { "DdJht3ViKoc": "The trail by the Neolithic settlement." },
    },
    "lefkara-metamorfosis": {
      name: "Lefkara – Metamorfosis tou Sotiros trail",
      kicker: "Short loop with views over Pano and Kato Lefkara",
      desc: "A 2.3 km loop from Pano Lefkara to the church of Metamorfosis tou Sotiros. It looks over both Lefkara villages and Kato Drys, towards the Dipotamos dam and Stavrovouni.",
      see: ["Views of Pano and Kato Lefkara and Kato Drys", "The Dipotamos dam and Agios Minas Monastery", "Stavrovouni on the horizon", "The church of Metamorfosis tou Sotiros"],
      tip: "Start at either of two points, 600 m apart, on the road from Pano Lefkara to Vavatsinia; the last 600 m of the loop follow that road. It links with the Lefkara – Kato Drys trail.",
    },

    // ───── Ayia Napa & Cape Greco ─────
    "sea-caves-agioi-anargyroi": {
      name: "Sea Caves – Agioi Anargyroi trail",
      kicker: "Coastal path past the sea caves and arches of Cape Greco",
      desc: "A 4 km path along the rocky coast of the Cape Greco national forest park, between the church of Agioi Anargyroi and the Ayia Napa sea caves. It passes the natural arch of Kamara tou Koraka and runs below Kavos hill.",
      see: ["Kamara tou Koraka, the Raven's Arch", "The sea caves, with fossils of sea creatures", "Agioi Anargyroi church, built over a sea cave", "Wild orchids in winter and spring"],
      tip: "Start at either end; it is one way. Easy and mostly flat, rocky in places, with little shade and no drinking water. Walkable all year.",
      photos: "Reels of the white cliffs and sea caves and of the Agioi Anargyroi chapel.",
      posts: { "DKo-V-WImgV": "The white cliffs and the sea caves.", "DeRvG5DKs_8": "The white and blue Agioi Anargyroi chapel on the cliffs." },
    },
    "konnoi-agioi-anargyroi": {
      name: "Konnoi – Agioi Anargyroi trail",
      kicker: "Coastal loop between Konnos Bay and Cape Greco",
      desc: "A 4.8 km loop from Konnos Bay along the coast to the church of Agioi Anargyroi and the Cape Greco visitor centre, and back. It links with the other trails of the national forest park.",
      see: ["Views of Konnos Bay", "Agioi Anargyroi church and its sea cave", "The Kamara tou Koraka arch", "Wild orchids in winter and spring"],
      tip: "Start at Konnos Bay, at Agioi Anargyroi church or at the visitor centre car park. Easy, about 2 hours; no drinking water and little shade.",
      photos: "Photos of the coastal path from Konnos Bay to the chapel.",
      posts: { "DfuHWiNDDxV": "The coastal path from Konnos Bay to the Agioi Anargyroi chapel." },
    },
    "konnoi-cyclops-cave": {
      name: "Konnoi – Cyclops Cave trail",
      kicker: "Short coastal loop to Cyclops Cave from Konnos Bay",
      desc: "A 1.7 km loop from the Konnos Bay car park along the rugged coast to the Cyclops Cave, coming back by a parallel path.",
      see: ["Cyclops Cave", "Views of Konnos Bay and Agioi Anargyroi church", "A stretch along the beach"],
      tip: "Easy, about 45 minutes. No drinking water.",
      photos: "A reel of the short path over the rocks and a photo of Cyclops Cave.",
      posts: { "DcMGFzvAlua": "The short path from Konnos Bay over the rocks to the cave.", "CQtkepBtzDF": "The Cyclops Cave rock formation." },
    },
    "aphrodite-cape-greco": {
      name: "Aphrodite trail (Cape Greco)",
      kicker: "Short walk from the Cape Greco visitor centre",
      desc: "A 2 km walk from the visitor centre of the Cape Greco national forest park around a low hill towards the tip of the cape. The Forestry Department lists it as one way; Cyprus Tourism describes it as a loop.",
      see: ["Natural caves with old dry-stone walls, once used as animal pens", "Views to the tip of Cape Greco", "Wild orchids in winter and spring", "The Kamara tou Koraka arch"],
      tip: "Start at the visitor centre car park. Easy, about 1 hour; no drinking water.",
      photos: "Photos from the trail in Cape Greco park.",
      posts: { "DQZ1hLxCLLf": "Photos from the trail in the park." },
    },
    "kavos-cape-greco": {
      name: "Kavos trail (Cape Greco)",
      kicker: "Hill loop over the sea cliffs of Cape Greco",
      desc: "A short loop that starts at an old quarry near the tip of Cape Greco and goes over Kavos hill, whose sea cliffs are used for climbing.",
      see: ["Views from the top of Kavos", "Sheer cliffs on the south side", "Fossils of sea creatures in the rock", "Links to the sea caves trails"],
      tip: "Keep away from the cliff edge on the south side. Sources give 1.2 km or 2.5 km; allow about 45 minutes. No drinking water.",
    },
    "profitis-ilias-konnoi": {
      name: "Profitis Ilias – Konnoi trail",
      kicker: "From a hilltop church in Protaras down to Konnos Bay",
      desc: "An 8.5 km community path from the church of Profitis Ilias, on a hill in Protaras, past the chapels of Agioi Saranta and Agios Ioannis to Konnos Bay. It runs alongside the E4.",
      see: ["Panoramic views from Profitis Ilias", "The small churches of Agioi Saranta and Agios Ioannis", "Konnos Bay at the end"],
      tip: "One way, easy, about 3 hours. Profitis Ilias is reached from the Cape Greco – Paralimni road. At Konnos it links with the Cape Greco trails.",
    },
  } as Record<S, HikeText>,
};
export type HikesDict = typeof hikesEn;
