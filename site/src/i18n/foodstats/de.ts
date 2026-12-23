// Restaurant statistics, German. Same keys and signatures as en.ts. Area names passed into functions stand where
// they need no article or case ending («Ayia Napa auf der Karte», after a colon).
import type { FoodStatsDict, V, TownV, QA, S } from "./en";

export const statsDe = {
  crumb: "In Zahlen",
  h1: "Restaurants auf Zypern in Zahlen",
  seoTitle: "Restaurants auf Zypern in Zahlen: Daten von OpenStreetMap",
  desc: (v: V) => `${v.s.places} Lokale auf der Karte von Südzypern, nach Ort, Küche und Kette. OpenStreetMap-Daten vom ${v.date}, mit CSV-Datei.`,
  eyebrow: (v: V) => `OpenStreetMap, ${v.date}`,
  lead: (v: V) => `Wie viele Lokale jeder Ort auf Zypern auf der Karte hat, welche einheimische Küche servieren, wo die Ketten sitzen und wie sich Ferienorte von Städten unterscheiden. Gezählt auf OpenStreetMap am ${v.date}.`,
  tiles: { places: "Lokale auf der Karte", restaurant: "Restaurants", cafe: "Cafés", bar: "Bars und Pubs", fastFood: "Fast Food" },
  tilesNote: (v: V) => `Der Süden der Insel, wo unser Restaurantführer liegt. Im Norden stehen weitere ${v.n.places} Lokale auf der Karte (siehe unten).`,

  findingsH: "Was die Zahlen zeigen",
  findings: (v: V) => [
    `In den Ferienorten isst man, in den Städten trinkt man Kaffee. Ayia Napa hat auf der Karte ${v.a.napa.perCafe} Restaurants pro Café, Akamas (Peyia und Coral Bay) ${v.a.akamas.perCafe}. Nikosia kommt auf ${v.a.nicosia.perCafe}, Limassol auf ${v.a.limassol.perCafe}: das einzige Gebiet mit mehr Cafés als Restaurants (allerdings fehlen auf der Karte auch viele neue Restaurants in Limassol, siehe unten).`,
    `Bars gehören zu den Ferienorten: In Ayia Napa (${v.a.napa.barPct}) und Protaras (${v.a.protaras.barPct}) ist etwa jedes vierte Lokal eine Bar oder ein Pub, gegenüber ${v.a.nicosia.barPct} in Nikosia, ${v.a.limassol.barPct} in Limassol und ${v.a.troodos.barPct} in den Troodos-Dörfern.`,
    `Ketten gehören zu den Städten. In Strovolos, dem Vorort südlich des Zentrums von Nikosia, tragen ${v.a.strovolos.chainPct} der Lokale die Marke einer Kette, bei den Cafés ${v.a.strovolos.cafeChainPct}. In Nikosia sind es ${v.a.nicosia.chainPct}, in Limassol ${v.a.limassol.chainPct}, in Larnaka ${v.a.larnaca.chainPct}; in den Ferienorten ${v.resortChains}; in den Troodos-Dörfern ${v.a.troodos.chainPct}.`,
    `Einheimische Küche ist Bergküche. Von den Restaurants in den Troodos-Dörfern, deren Küche auf der Karte steht, servieren ${v.a.troodos.localPct} griechisches oder zyprisches Essen (${v.a.troodos.local} von ${v.a.troodos.withCuisine}), rund um Polis und Latchi ${v.a.latchi.localPct}. In Limassol sind es ${v.a.limassol.localPct}, in Larnaka ${v.a.larnaca.localPct}.`,
    `Fisch ist Sache der Küste, aber nicht jeder Küste: Fisch und Meeresfrüchte sind bei ${v.a.latchi.seafoodPct} der Restaurants mit bekannter Küche rund um Polis und Latchi vermerkt und bei ${v.a.eastLimassol.seafoodPct} in Ost-Limassol, gegenüber ${v.a.limassol.seafoodPct} in Limassol selbst und ${v.a.nicosia.seafoodPct} in Nikosia.`,
    `Die Kette mit den meisten Lokalen auf der Karte verkauft Kaffee, keine Burger: ${v.brands[0].name} (${v.brands[0].n}), dann ${v.brands[1].name} (${v.brands[1].n}), ${v.brands[2].name} (${v.brands[2].n}) und ${v.brands[3].name} (${v.brands[3].n}).`,
  ],

  tableH: "Orte im Vergleich",
  tableNote: "Lokale auf OpenStreetMap nach Gebiet. Restaurants pro Café: wie viele Restaurants auf ein Café kommen. Einheimische Küche: Anteil der Restaurants mit bekannter Küche, die griechisches oder zyprisches Essen servieren.",
  cols: { area: "Gebiet", places: "Lokale", restaurant: "Restaurants", cafe: "Cafés", bar: "Bars", fastFood: "Fast Food", perCafe: "Restaurants pro Café", chain: "Ketten", local: "Einheimische Küche" },
  south: "Süden der Insel",
  north: "Norden der Insel",
  areas: {
    napa: "Ayia Napa", protaras: "Protaras (Paralimni–Deryneia)", larnaca: "Larnaka", nicosia: "Nikosia", strovolos: "Strovolos",
    limassol: "Limassol", eastLimassol: "Ost-Limassol (Germasogeia)", paphos: "Paphos", akamas: "Peyia und Coral Bay (Akamas)",
    latchi: "Polis und Latchi", troodos: "Troodos-Dörfer",
  },

  perCafeH: "Restaurants pro Café",
  perCafeNote: "Die Ferienorte im Osten und Westen haben zwei bis vier Restaurants pro Café, die Städte etwa eines.",
  cuisineH: "Was die Restaurants kochen",
  cuisineNote: (v: V) => `Anteil an den ${v.s.withCuisine} Restaurants im Süden, deren Küche auf der Karte steht. Ein Restaurant mit mehreren Küchen zählt bei jeder, daher ergeben die Anteile zusammen mehr als 100%.`,
  family: {
    local: "Griechisch und zyprisch", italian: "Italienisch und Pizza", seafood: "Fisch und Meeresfrüchte", asian: "Asiatisch", grill: "Grill und Steak",
    mediterranean: "Mediterran", middleEast: "Nahöstlich und Kebab", burger: "Burger und amerikanisch", indian: "Indisch", international: "International",
  },
  chainsH: "Ketten",
  chainsNote: "Anteil der Lokale, die auf der Karte die Marke einer Kette tragen, nach Gebiet.",
  brandsH: "Ketten mit den meisten Lokalen",
  brandCols: { brand: "Kette", places: "Lokale", kind: "Überwiegend" },
  kind: { cafe: "Café", restaurant: "Restaurant", fastFood: "Fast Food", bar: "Bar", other: "Sonstiges" },

  mapH: "Wie vollständig die Karte ist",
  map: (v: V) => [
    `OpenStreetMap wird von Freiwilligen gezeichnet, daher fehlen Lokale, vor allem neue. Um zu sehen, wie viele, haben wir die ${v.guide.listed} Restaurants unseres eigenen Führers gesucht: ${v.guide.found} stehen auf der Karte. In Limassol, wo viele von ihnen in den letzten Jahren eröffnet haben, nur ${v.guide.limassolFound} von ${v.guide.limassolListed}.`,
    `Die tatsächliche Zahl der Lokale liegt also über den Summen auf dieser Seite. Anteile und der Vergleich der Gebiete sind belastbarer als die Summen.`,
    `Details sind noch spärlicher: Öffnungszeiten stehen bei ${v.s.hoursPct} der Lokale auf der Karte, eine Website bei ${v.s.websitePct}, die Küche bei ${v.s.cuisinePct}.`,
  ],
  northH: "Der Norden der Insel",
  northText: (v: V) => `Der Norden der Insel hat ${v.n.places} Lokale auf OpenStreetMap: ${v.n.restaurant} Restaurants, ${v.n.cafe} Cafés, ${v.n.bar} Bars und Pubs und ${v.n.fastFood} Fast-Food-Lokale. Ketten sind dort seltener (${v.n.chainPct} der Lokale). Unser Restaurantführer deckt den Süden ab, daher gelten die Tabellen oben für den Süden.`,

  methodH: "Wie wir gezählt haben",
  method: (v: V) => [
    `Die Zahlen stammen von OpenStreetMap, der Karte, die jeder bearbeiten kann, mit dem Stand vom ${v.date}. Über die Overpass API haben wir jeden Ort auf Zypern heruntergeladen, der als Restaurant, Café, Fast Food, Bar, Pub, Biergarten, Eisdiele oder Food Court markiert ist: ${v.island} Lokale auf der ganzen Insel.`,
    `Jedes Lokal zählt zu dem Gebiet, in dessen Umriss auf OpenStreetMap es liegt. Die Gebiete sind die Gemeinden der Kommunalreform von 2024; die Troodos-Dörfer sind fünf Gemeindeverbünde: Troodos, die Weindörfer von Limassol, Solea, Nord-Marathasa und Orini. Ein Lokal, das doppelt gezeichnet ist, als Punkt und als Gebäude, zählt einmal.`,
    `Die Art des Lokals ist der amenity-Tag von OpenStreetMap; Pubs und Biergärten zählen als Bars. Eine Kette ist ein Lokal mit brand-Tag. Die Küche ist der cuisine-Tag der Restaurants; griechisches und zyprisches Essen umfasst die Werte greek, cypriot, regional, local und meze. Anteile stehen nur da, wo sie auf mindestens 20 Lokalen beruhen.`,
  ],
  scriptLink: "Das Skript hinter diesen Zahlen",
  dataH: "Daten",
  dataText: "Die Tabelle nach Gebieten mit allen Zahlen dieser Seite als CSV-Datei. Wie die OpenStreetMap-Daten, aus denen sie stammt, steht sie unter der Open Database License.",
  dataLink: "Tabelle herunterladen (CSV)",
  licence: "Kartendaten © OpenStreetMap-Mitwirkende",

  faqH: "Fragen",
  faq: (v: V): QA[] => [
    { q: "Wie viele Restaurants gibt es auf Zypern?", a: `OpenStreetMap zeigt ${v.s.restaurant} Restaurants im Süden der Insel und ${v.n.restaurant} im Norden, insgesamt ${v.islandRestaurants}; mit Cafés, Bars und Fast Food sind es ${v.island} Lokale. Die tatsächliche Zahl ist höher: Auf der Karte fehlen Lokale, vor allem neue.` },
    { q: "Welcher Ort auf Zypern hat die meisten Restaurants?", a: `Auf der Karte: ${v.topRestaurants}. Gezählt wird nach Gemeinden, daher werden Vororte, die eigene Gemeinden sind, etwa Strovolos neben Nikosia oder Germasogeia neben Limassol, getrennt gezählt.` },
    { q: "Wo auf Zypern findet man am leichtesten zyprisches Essen?", a: `In den Troodos-Dörfern: ${v.a.troodos.localPct} der Restaurants mit bekannter Küche servieren dort griechisches oder zyprisches Essen, gegenüber ${v.s.localPct} im ganzen Süden. Danach folgen Polis und Latchi mit ${v.a.latchi.localPct}.` },
    { q: "Wo gibt es die meisten Bars?", a: `In den Ferienorten im Osten: Bars und Pubs machen in Ayia Napa ${v.a.napa.barPct} der Lokale auf der Karte aus und in Protaras ${v.a.protaras.barPct}, gegenüber ${v.s.barPct} im ganzen Süden.` },
    { q: "Darf ich diese Zahlen verwenden?", a: "Ja. Nennen Sie die OpenStreetMap-Mitwirkenden und diese Seite. Die CSV-Datei steht unter der Open Database License, wie die Kartendaten, aus denen sie stammt." },
  ],
  moreH: "Mehr",

  townH: (area: S) => `${area} auf der Karte`,
  townText: (x: TownV) => `${x.places} Lokale zum Essen und Trinken auf OpenStreetMap: ${x.restaurant} Restaurants, ${x.cafe} Cafés und ${x.bar} Bars und Pubs. Das sind ${x.perCafe} Restaurants pro Café, gegenüber ${x.southPerCafe} im ganzen Süden der Insel.${x.localPct ? ` ${x.localPct} der Restaurants mit bekannter Küche servieren griechisches oder zyprisches Essen.` : ""}`,
  townNote: (x: TownV) => `OpenStreetMap, ${x.date}. Auf der Karte fehlen einige Lokale, vor allem neue.`,
  townLink: "Alle Orte im Vergleich",
  indexText: "Wie viele Restaurants, Cafés und Bars jeder Ort auf der Karte hat, welche einheimische Küche servieren und wo die Ketten sitzen.",
} satisfies FoodStatsDict;
