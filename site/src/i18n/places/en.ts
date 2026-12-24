// Places to visit, English: the reference for the other languages (same keys and signatures, `satisfies PlacesDict`).
// Facts come from the sources in src/data/places.ts; we write what a visitor finds there, in our own words, without
// ratings and without "we went". Plain text only, no HTML. Instagram handles stay as they are in every language.
// Region and type names are used as filter buttons, so keep them short.

export type S = string;
export interface QA { q: S; a: S }
export interface SpotText {
  name: S;
  /** one line under the name: what kind of place it is and where */
  kicker: S;
  /** 2–3 sentences: what the place is */
  desc: S;
  /** what a visitor finds there, 3–5 short items */
  find: S[];
  /** practical line: ticket, access, best time, a safety note */
  tip: S;
  /** one sentence above "Show photos": what the Instagram posts of this card show */
  photos: S;
  /** one line per Instagram post (by post id): what it shows, in our words */
  posts: Record<S, S>;
}
/** Figures for the page texts, already formatted. */
export interface IndexV { n: S }

export const placesEn = {
  nav: "Places to visit",
  index: {
    h1: "Places to visit in Cyprus",
    seoTitle: "Places to visit in Cyprus: sights by region, with maps",
    desc: (v: IndexV) => `${v.n} places in Cyprus that the island's most-watched Instagram reels are about: beaches, gorges, ruins and villages, with the point on Google Maps.`,
    lead: (v: IndexV) => `${v.n} places from the most-watched Cyprus reels on Instagram, from the Akamas coast to Cape Greco and the Troodos villages. Each card says what is there, how to get in, and opens the exact point on Google Maps; the photos stay on Instagram until you ask for them.`,
    filterH: "Show places",
    regionLabel: "Area",
    typeLabel: "Kind",
    all: "All",
    count: (n: S) => `${n} places`,
    none: "No places of this kind here yet.",
    howH: "How this list was made",
    how: [
      "In December 2026 we looked through the reels of the largest Cyprus accounts on Instagram, among them @cyprus, @visitcypruscom and @myamazingcyprus, sorted them by views and noted which places they show. The places that came up most, together with the island's best-known sights, made this list.",
      "The facts on each card come from the sources listed at the bottom of the page: the Department of Antiquities, the Cyprus Tourism Organisation, the Forestry Department, Wikipedia and local guides. Ticket prices and opening hours change, so check before you go. We do not rate the places.",
      "The Instagram posts belong to their authors and appear only when you press “Show photos”; until then the page loads nothing from Instagram.",
    ],
    faqH: "Places to visit: questions",
    faq: (v: IndexV): QA[] => [
      { q: "Which places in Cyprus are free to visit?", a: "Beaches, forest trails, villages and the monasteries on this list are free. Tickets are needed at the sites run by the Department of Antiquities: the Paphos Archaeological Park and Kourion cost €4.50, the Tombs of the Kings and Kolossi Castle €2.50, and a one-day card for several sites €8.50." },
      { q: "What are the opening hours of the archaeological sites?", a: "Paphos Archaeological Park, the Tombs of the Kings, Kourion and Kolossi open 08:30–19:30 from 16 April to 15 September and 08:30–17:00 from 16 September to 15 April. They close on 25 December, 1 January and Orthodox Easter Sunday." },
      { q: "Is Avakas Gorge open?", a: "No. The Forestry Department closed it on 6 December 2025 after rockfalls and high water, and Visit Cyprus still lists it as temporarily closed. The entrance is chained off, and in March 2026, 31 hikers had to be rescued there." },
      { q: "How do you get to the Blue Lagoon in Akamas?", a: "Most people take a boat from Latchi harbour, about 30–45 minutes each way. The land route along the forest road from the Baths of Aphrodite to Fontana Amorosa is closed from 9 November to 31 December 2026, and even when open it needs a high-clearance 4x4." },
      { q: "When can you see flamingos in Cyprus?", a: "From November to March, on the Larnaca and Akrotiri salt lakes. Their numbers change from year to year, and in a dry winter the lakes may not fill." },
      { q: "How were these places chosen?", a: `We started from the places that the most-watched Cyprus reels on Instagram show, added the best-known sights, and kept the ${v.n} for which we found both Instagram posts and facts we could check in official sources.` },
    ],
    sourcesH: "Sources",
  },
  ui: {
    regions: { paphos: "Paphos", latchi: "Latchi & Akamas", limassol: "Limassol", troodos: "Troodos", nicosia: "Nicosia", larnaca: "Larnaca", "ayia-napa": "Ayia Napa & Protaras" } as Record<S, S>,
    types: { beach: "Beaches", nature: "Nature", history: "History", village: "Villages", church: "Churches" } as Record<S, S>,
    findH: "What you find there",
    map: "Google Maps",
    mapLabel: (n: S) => `${n} on Google Maps`,
    load: "Show photos",
    own: "Post by the place",
    guest: "Visitor's post",
    frame: (by: S) => `Instagram post by @${by}`,
    free: "Free",
    fee: (p: S) => `Ticket ${p}`,
  },
  spots: {
    "tombs-of-the-kings": {
      name: "Tombs of the Kings",
      kicker: "Rock-cut necropolis in Kato Paphos",
      desc: "A field of underground tombs cut into solid rock about 2 km north of Paphos harbour. They date from the 4th century BC and were used until the 3rd century AD by the city's officials and wealthy families; no kings were buried here, the name comes from how grand the tombs look. The site is part of the Paphos UNESCO World Heritage Site.",
      find: ["Tombs laid out like houses, with burial rooms around a courtyard of Doric columns", "Steps down into the chambers", "Open ground by the sea, a short way from the harbour", "The same UNESCO site as the Paphos mosaics"],
      tip: "Open 08:30–19:30 from mid-April to mid-September and 08:30–17:00 the rest of the year; closed on 25 December, 1 January and Orthodox Easter Sunday. A one-day card for several Antiquities sites costs €8.50.",
      photos: "A reel from the tombs, posted together with the Cyprus tourism account.",
      posts: { CrtNeFHIb1Z: "The Tombs of the Kings, by @vanitaiuk with @visitcypruscom" },
    },
    "paphos-mosaics": {
      name: "Paphos Archaeological Park and mosaics",
      kicker: "Roman villas and mosaics by Paphos harbour",
      desc: "The ruins of Nea Paphos, the capital of Cyprus from the 2nd century BC to the 4th century AD. The floors of four Roman villas, the houses of Dionysos, Theseus, Aion and Orpheus, are covered in mosaics with scenes from Greek myths. The first one was found by a farmer ploughing his field in 1962.",
      find: ["The House of Dionysos, with 556 m² of mosaics: vintage, hunting and myth", "The Odeon, a small 2nd-century theatre", "Saranta Kolones, the ruined Forty Columns castle", "The Agora and the Asklepieion"],
      tip: "The Tombs of the Kings need a separate ticket. Open 08:30–19:30 from mid-April to mid-September and 08:30–17:00 the rest of the year; single houses sometimes close for conservation work.",
      photos: "A reel from the mosaics.",
      posts: { DaKilLSouFR: "The Paphos mosaics, by @loic.lehygge" },
    },
    "aphrodites-rock": {
      name: "Aphrodite's Rock (Petra tou Romiou)",
      kicker: "Sea stack and pebble beach between Paphos and Limassol",
      desc: "A rock in the sea right by the B6 coastal road, about 25 km east of Paphos. Legend says Aphrodite rose from the sea foam here. The Greek name, Rock of the Greek, comes from the Byzantine hero Digenis Akritas, who is said to have thrown the rocks at raiders.",
      find: ["A pebble beach facing the rock", "The old story that swimming around the rock three times brings luck in love", "Sunsets over the sea", "A picnic site and a restaurant across the road"],
      tip: "Open at any time. The Sanctuary of Aphrodite at Palaepaphos is in the same community, Kouklia, and is part of the Paphos UNESCO site.",
      photos: "A photo of the rock from the beach and one of a sunset there.",
      posts: { DgkqIEmHHZh: "The rock from the beach, by @about.cyprus", Dg5ohPNmB96: "Sunset at Petra tou Romiou, by @hotspotcyprus" },
    },
    "sea-caves-peyia": {
      name: "Sea Caves and the Edro III wreck",
      kicker: "Limestone caves and a stranded ship near Coral Bay",
      desc: "Low cliffs and sea caves on the coast between Coral Bay and Agios Georgios, in Peyia. Along the shore sits the Edro III, an 83-metre cargo ship that ran aground in a storm on 8 December 2011; the crew was lifted off by helicopter and the ship has stayed on the rocks ever since.",
      find: ["Caves and arches cut into the limestone", "The rusting wreck, a short walk along the coast", "Sea Caves Avenue, the road that runs along this shore"],
      tip: "Open coast, at any time. Do not climb onto the wreck: it is privately owned and nobody maintains it.",
      photos: "A drone video of the coast.",
      posts: { C7871qrtuft: "The Peyia coast from a drone, by @mr_droner_cy" },
    },
    "avakas-gorge": {
      name: "Avakas Gorge",
      kicker: "Limestone gorge on the Akamas peninsula",
      desc: "A gorge cut by the Avgas river on the south-west side of Akamas. The marked trail is 1.2 km long and ends in the stream bed, where the cliffs close in until they nearly meet overhead.",
      find: ["Sheer walls that narrow to a tunnel-like passage", "A stream that usually flows all year", "The endangered Akamas centaury, a plant endemic to Cyprus", "Toxeftra Bay at the start of the trail"],
      tip: "Closed since 6 December 2025 after rockfalls and high water, and Visit Cyprus still lists it as temporarily closed. The entrance is chained off and anyone who goes in does so at their own risk: in March 2026, 31 hikers had to be rescued there.",
      photos: "A video of the walk through the gorge.",
      posts: { "Df9l9zIRik-": "The walk through the gorge in two minutes, by @cyprusadventures.insta" },
    },
    "lara-bay": {
      name: "Lara Bay",
      kicker: "Turtle beach on the Akamas west coast",
      desc: "Two sandy bays on the wild west coast of Akamas, inside a protected area. Loggerhead and green turtles nest here and a hatchery protects their eggs. There are no sunbeds, umbrellas or other beach facilities.",
      find: ["Two sandy bays with nothing built on them", "Turtle nesting sites from June to September", "A long drive on unpaved forest roads"],
      tip: "From 1 June to 30 September umbrellas, sunbeds and tents are banned, and you cannot stay on the beach from an hour before dusk to an hour after dawn. Driving onto the sand is banned all year, and there is no public transport.",
      photos: "A post about a loggerhead turtle followed by satellite after it left Lara Bay.",
      posts: { DhDzMgahp11: "A satellite-tracked loggerhead that left Lara Bay on 24 June 2026, by @medtracs" },
    },
    "blue-lagoon-akamas": {
      name: "Blue Lagoon, Akamas",
      kicker: "Turquoise bay west of Latchi",
      desc: "A sheltered bay on the north coast of the Akamas peninsula with a sandy bottom, seagrass and rocks about 10 m down, and visibility often over 20 m. There is nothing on shore: no bar, toilets, sunbeds or shade. Most people come on a boat trip from Latchi harbour.",
      find: ["Clear water for snorkelling and beginner diving", "Boat trips from Latchi, about 30–45 minutes each way", "A protected coast with no buildings"],
      tip: "Boat trips are priced by the operators in Latchi. The forest road from the Baths of Aphrodite to Fontana Amorosa, the land route to the lagoon, is closed from 9 November to 31 December 2026; it is rough even when open, and many rental contracts exclude unpaved roads.",
      photos: "Two summer reels: the lagoon itself and the nearby Green Lagoon.",
      posts: { DZuRy6WIF9k: "The Blue Lagoon, by @loic.lehygge", DaXEu0XqOBS: "Sounds of summer at the Green Lagoon in Akamas, by @chooseyourcyprus with @visitcypruscom" },
    },
    "omodos": {
      name: "Omodos",
      kicker: "Wine village in the Troodos foothills",
      desc: "A village at about 800 m among the wine villages of the Limassol hills, 42 km from Limassol. Its cobbled square leads to the Holy Cross monastery, Timios Stavros, with old icons and wood carving.",
      find: ["The Holy Cross monastery on the main square", "A medieval wine press and local wineries", "Zivania, arkatena bread and local lace", "A three-day fair from 14 September"],
      tip: "The village is free to walk around; the small museums may charge. The monastery and the wine press came through the July 2025 wildfires undamaged.",
      photos: "A reel from the village.",
      posts: { C_KJ4o_oguB: "Omodos, by @myamazingcyprus" },
    },
    "caledonia-waterfall": {
      name: "Caledonia Waterfall",
      kicker: "Forest waterfall above Platres",
      desc: "A waterfall about 12 m high on the Kryos Potamos, the Cold River, some 2 km north of Pano Platres. British visitors named it after Scotland in 1878. The Kalidonia trail follows the river down through thick forest.",
      find: ["The Kalidonia trail: 3 km, about 1.5 hours, downhill from 1,571 m to 1,238 m", "Several stream crossings on stones", "Golden oak, a tree that grows only in Cyprus", "The shortest way in from the trout farm above Pano Platres"],
      tip: "The rocks are slippery after rain or snow, so wear hiking boots. In a cold winter the waterfall can freeze.",
      photos: "A video of the waterfall frozen in winter.",
      posts: { DGbTqt7Nteu: "The frozen waterfall, by @boramarkovicphotography" },
    },
    "mount-olympus-troodos": {
      name: "Mount Olympus, Troodos",
      kicker: "The highest point of Cyprus, 1,952 m",
      desc: "The top of the Troodos range and the highest point on the island; a radar station occupies the summit itself. When there is snow a small ski area opens; the rest of the year marked trails cross the pine forest around it.",
      find: ["The Artemis trail: a 7 km loop around the summit at about 1,850 m", "Black pines around 500 years old", "Ski lifts of the Cyprus Ski Club in snowy winters", "A forest visitor centre near Troodos Square"],
      tip: "The trails are free; ski passes are sold separately. Snow usually comes between January and March, but not every year: in January 2026 only one lift opened.",
      photos: "A video of Troodos under snow.",
      posts: { DgswbtuCOTj: "Troodos in snow, by @boramarkovicphotography" },
    },
    "kykkos-monastery": {
      name: "Kykkos Monastery",
      kicker: "The wealthiest monastery in Cyprus, 1,318 m up in Troodos",
      desc: "A monastery founded around the end of the 11th century in the north-west of the Troodos mountains. It has burned down several times, so the buildings are later; it keeps an icon of the Virgin that tradition attributes to the Apostle Luke. Archbishop Makarios III, the first President of Cyprus, began here as a novice and is buried at Throni, 3 km away.",
      find: ["The icon of the Virgin of Kykkos in a shrine of tortoiseshell and mother-of-pearl", "The monastery museum", "Makarios's grave at Throni", "Fairs on 15 August and 8 September"],
      tip: "Open 10:00–16:00 from November to May and 10:00–18:00 from June to October; closed on public holidays. Entry to the monastery is free; we could not confirm the museum ticket.",
      photos: "A post about the icon of Panagia Kykkotissa.",
      posts: { DhRrm4glZrN: "The icon of Panagia Kykkotissa, by @prayerorthodoxy" },
    },
    "kakopetria": {
      name: "Kakopetria",
      kicker: "Stone village in the Solea Valley",
      desc: "The highest village of the Solea Valley, at 667 m on the north side of Troodos, where two rivers meet, about 55 km from Nicosia. Its old quarter of stone lanes and wooden balconies is a protected heritage site.",
      find: ["The old quarter and a watermill from 1754", "Agios Nikolaos tis Stegis, 5 km away: an 11th-century church painted inside from the 11th to the 17th century", "One of the ten Painted Churches of Troodos on the UNESCO list", "Small museums of local life and of olive pressing"],
      tip: "Agios Nikolaos tis Stegis is free to enter and closed on Mondays and public holidays; its hours change with the season.",
      photos: "A photo of the village at Christmas.",
      posts: { "DhU-H_mgE2m": "Christmas in Kakopetria, by @justinna_vi" },
    },
    "kourion": {
      name: "Kourion",
      kicker: "Ancient city on a cliff above Episkopi Bay",
      desc: "A city-kingdom on a limestone bluff about 100 m above the sea west of Limassol, destroyed by earthquakes in the 4th century AD. Its theatre, built in the late 2nd century BC and enlarged under the Romans, has been restored and hosts plays and concerts in summer.",
      find: ["The theatre facing the sea", "Mosaics in the House of Eustolios and the House of the Gladiators, the only gladiator mosaics in Cyprus", "An early Christian basilica and the forum", "The Sanctuary of Apollo Hylates nearby"],
      tip: "Open 08:30–19:30 from mid-April to mid-September and 08:30–17:00 the rest of the year. The site lies in a British Sovereign Base Area but is run by the Cyprus Department of Antiquities. The separate museum in Episkopi village has been closed since 1 August 2026.",
      photos: "A reel of sunset at the theatre.",
      posts: { DTsNRJviApL: "Sunset at the Kourion theatre, by @uniquecyprus_" },
    },
    "kolossi-castle": {
      name: "Kolossi Castle",
      kicker: "Crusader keep west of Limassol",
      desc: "A square three-storey keep, 21 m high, at the edge of Kolossi village, 14 km west of Limassol. The present tower was built in 1454 by the Knights Hospitaller. The knights made a sweet wine here, the ancestor of today's Commandaria.",
      find: ["The keep, with the coat of arms of Louis de Magnac, who built it", "Ruins of a 14th-century sugar mill next door", "A bus stop named after the castle"],
      tip: "Open 08:30–19:30 from mid-April to mid-September and 08:30–17:00 the rest of the year; closed on 25 December, 1 January and Orthodox Easter Sunday.",
      photos: "A photo of the castle with its story, back to Richard the Lionheart in 1191.",
      posts: { DhVCB1PgSuy: "Kolossi Castle and its history, by @wildlifebyjack" },
    },
    "cape-aspro-pissouri": {
      name: "Cape Aspro, Pissouri",
      kicker: "White cliffs halfway between Limassol and Paphos",
      desc: "White chalk cliffs on both sides of Pissouri Bay, about 30 km west of Limassol; aspro means white. West of the bay the Asprorotsos headland drops to small sandy coves, and falcons hunt along the cliffs.",
      find: ["Cliff-top paths with views over the bay", "Pissouri beach: sand and pebbles, Blue Flag, lifeguards from April to October", "Small coves under the cliffs", "Pissouri village on the hill, 3 km away"],
      tip: "There is no official waymarked trail: the cliff-top paths are stony, unmarked and in places run along the edge, with no shade or water.",
      photos: "A video along the Cape Aspro cliffs.",
      posts: { CpCOuhDALcn: "The Cape Aspro cliffs, filmed by @lukasz_topa and posted by @myamazingcyprus" },
    },
    "akrotiri-salt-lake": {
      name: "Akrotiri Salt Lake",
      kicker: "Flamingo lake south-west of Limassol",
      desc: "The largest inland body of water in Cyprus, 10.65 km², in the British Western Sovereign Base Area. It is very shallow and usually dries out in summer. From November to March thousands of greater flamingos feed here, along with cranes and waders.",
      find: ["Flamingos from November to March", "Lady's Mile, 5 km of grey sand and shallow water, with fish tavernas", "The monastery of St Nicholas of the Cats", "The Akrotiri environmental centre"],
      tip: "Flamingo numbers change from year to year, and in a dry winter the lake may not fill.",
      photos: "A photo of the flamingos coming back and a map of where to see them.",
      posts: { DfrC4CvnHYN: "The flamingos are back, November 2026, by @theswanakrotiri", DWs3SH4CApN: "A map of flamingo spots, by @cyprus_maps" },
    },
    "lefkara": {
      name: "Lefkara",
      kicker: "Lace and silver village in the hills of Larnaca",
      desc: "A hill village at about 650 m, 43 km from Larnaca, split into Pano and Kato Lefkara. It is known for lefkaritika lace and filigree silver, and women still embroider in the lanes. Legend says Leonardo da Vinci came here in 1481 and bought an altar cloth for Milan Cathedral.",
      find: ["Lace and silver shops along stone lanes", "The Museum of Traditional Embroidery and Silversmith-work in the House of Patsalos", "Timios Stavros church", "Archangelos Michail chapel in Kato Lefkara, with 12th- and 15th-century frescoes"],
      tip: "The museum is free and open daily: 09:30–17:00 in summer, 08:30–16:00 in winter. The Lefkara Festival is held every August; the village is just off the Nicosia–Limassol motorway.",
      photos: "A reel from the village in the Christmas crowds, the most-watched place video we found.",
      posts: { DS1o7KWjHmk: "Christmas crowds in Lefkara, by @cyprus" },
    },
    "larnaca-salt-lake": {
      name: "Larnaca Salt Lake and Hala Sultan Tekke",
      kicker: "Flamingo lakes by Larnaca airport",
      desc: "A network of four salt lakes west of Larnaca, next to the airport road. In winter thousands of greater flamingos feed on brine shrimp here; in summer the water dries to a crust of salt. On the west bank stands Hala Sultan Tekke, one of the most revered Muslim sites, built over the grave of Umm Haram.",
      find: ["Flamingos from November to March", "A 4 km nature trail from the lake to the Kamares aqueduct", "Hala Sultan Tekke mosque, free to enter", "Salt flats in summer"],
      tip: "Hala Sultan Tekke is open 08:30–19:30 from mid-April to mid-September and 08:30–17:00 the rest of the year, and closes to visitors on days of organised pilgrimages.",
      photos: "A video of flamingos on the lake in winter.",
      posts: { DgndQxjx0rk: "Winter flamingos on the salt lake, by @nastiaontheisland" },
    },
    "nicosia-old-town": {
      name: "Old Nicosia inside the Venetian walls",
      kicker: "The capital's walled old town",
      desc: "The old town sits inside round Venetian walls begun in 1567, about 5 km around, with 11 bastions and a moat that is now parks and car parks. Ledra Street, the main shopping street, leads to a crossing to the north of the island that opened in 2008.",
      find: ["Laiki Geitonia, a restored quarter of old houses, craft shops and tavernas", "Ledra Street and the crossing to the north", "Famagusta Gate, the largest of the Venetian gates, now a cultural centre", "Dates carved over the doors of old houses"],
      tip: "Famagusta Gate is free and open on weekdays only. To cross at Ledra Street you need a passport or ID card.",
      photos: "Photos of the old town and of the dates carved over its doors.",
      posts: { DhPd1YyiNu9: "Old Nicosia, by @benvanleng", DfRcXfxjO1x: "Dates carved over old-town doors, by @theislanderstories with @secret.cyprus" },
    },
    "nissi-beach": {
      name: "Nissi Beach",
      kicker: "Sandy cove west of Ayia Napa",
      desc: "A golden-sand beach in a sheltered cove, 3.3 km west of the centre of Ayia Napa, named after the small islet you can wade out to. It is a Blue Flag beach known for its bars and music.",
      find: ["Shallow water out to the islet", "Beach bars, water sports and beach volleyball", "Lifeguards from April to October", "Wheelchair access"],
      tip: "Entry is free; sunbeds and umbrellas are paid. There are car parks by the beach.",
      photos: "A summer reel from the beach.",
      posts: { DZtpeK4ASn_: "Nissi Beach in summer, by @cyprus with @np.vision" },
    },
    "cape-greco": {
      name: "Cape Greco",
      kicker: "Headland and forest park between Ayia Napa and Protaras",
      desc: "A headland of limestone cliffs and sea caves, protected as a national forest park of 385 ha with about 400 plant species. Short marked trails link the sea caves, the natural arch known as the Love Bridge, the Agioi Anargyroi chapel and the Cyclops Cave.",
      find: ["The Love Bridge, a natural rock arch", "Sea caves and the Agioi Anargyroi chapel above them", "The Sea Caves – Agioi Anargyroi trail: 4 km, about 1.5 hours", "Birds of prey passing on migration in spring and autumn"],
      tip: "Car parks at the visitor centre, Agioi Anargyroi and Konnos. Jumping from the caves is dangerous: people have died and been injured here, and the caves were fenced off in May 2026.",
      photos: "A winter walk on the trail and a list of favourite spots on the cape.",
      posts: { DhSr6f8qXhG: "The Cape Greco trail with daffodils in bloom, by @katerina_malahovskaja", Db0D7fOodl1: "Favourite places around Cape Greco, by @simonsnopek with @visitcypruscom" },
    },
    "agioi-saranta": {
      name: "Agioi Saranta cave church",
      kicker: "Chapel in a cave above Protaras",
      desc: "A small Orthodox chapel inside a natural cave on a hill above Protaras, dedicated to the Forty Martyrs of Sebaste. Bones once thought to belong to the forty saints turned out to be those of extinct dwarf hippos.",
      find: ["A blue door into the cave", "Icons and candles in the rock", "A small dome built over the cave", "A liturgy in the cave on the feast day, 9 March"],
      tip: "Open all year with no set hours.",
      photos: "A reel inside the cave church.",
      posts: { C_MtFXoId8_: "The cave church and its blue door, by @myamazingcyprus" },
    },
    "green-bay-protaras": {
      name: "Green Bay, Protaras",
      kicker: "Calm bay for snorkelling near Cape Greco",
      desc: "A small sheltered bay between Protaras and Cape Greco and the most popular dive site in Protaras. You walk straight in from the shore; there are no currents, the water is at most about 11 m deep, and dive schools train here.",
      find: ["Replica ancient Greek statues on the seabed at about 10 m", "Amphora fragments and schools of sea bream", "Turtles, often", "Easy entry from the shore"],
      tip: "We could not confirm lifeguards or beach facilities here.",
      photos: "A summer reel from the bay.",
      posts: { DbF45IvKZnG: "Green Bay in summer, by @chooseyourcyprus with @visitcypruscom" },
    },
  } as Record<S, SpotText>,
};
export type PlacesDict = typeof placesEn;
