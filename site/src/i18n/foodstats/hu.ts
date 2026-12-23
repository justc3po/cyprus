// Restaurant statistics, Hungarian. Same keys and signatures as en.ts. Area names passed into functions never take a
// suffix: they stand in the nominative («Ayia Napa a térképen») or before a colon. Numbers are followed by a singular
// noun («812 hely») and never take a suffix or an article; percentages take the suffix of "százalék" («34%-a»).
import type { FoodStatsDict, V, TownV, QA, S } from "./en";

export const statsHu = {
  crumb: "Számokban",
  h1: "Ciprus éttermei számokban",
  seoTitle: "Ciprus éttermei számokban: OpenStreetMap-adatok",
  desc: (v: V) => `${v.s.places} hely, ahol enni és inni lehet Dél-Ciprus térképén, városonként, konyha és lánc szerint. OpenStreetMap-adatok (${v.date}), CSV-fájllal.`,
  eyebrow: (v: V) => `OpenStreetMap, ${v.date}`,
  lead: (v: V) => `Hány hely van a térképen az egyes ciprusi városokban, ahol enni és inni lehet, melyek kínálnak helyi ételeket, hol vannak a láncok, és miben különböznek az üdülőhelyek a városoktól. Az OpenStreetMap alapján számoltuk (állapot: ${v.date}).`,
  tiles: { places: "hely a térképen", restaurant: "étterem", cafe: "kávézó", bar: "bár és pub", fastFood: "gyorsétterem" },
  tilesNote: (v: V) => `A sziget déli része, amelyről az éttermi kalauzunk szól. Az északi részen további ${v.n.places} hely van a térképen (lásd lent).`,

  findingsH: "Mit mutatnak a számok",
  findings: (v: V) => [
    `Az üdülőhelyeken étterembe járnak, a városokban kávéznak. Ayia Napán a térképen minden kávézóra ${v.a.napa.perCafe} étterem jut, Akamason (Peyia és Coral Bay) ${v.a.akamas.perCafe}. Nicosiában ${v.a.nicosia.perCafe}, Limassolban ${v.a.limassol.perCafe}: ez az egyetlen terület, ahol több a kávézó, mint az étterem (igaz, Limassol új éttermei közül sok hiányzik a térképről, lásd lent).`,
    `A bárok az üdülőhelyekhez tartoznak: Ayia Napán (${v.a.napa.barPct}) és Protarasban (${v.a.protaras.barPct}) nagyjából minden negyedik hely bár vagy pub, míg ez az arány Nicosiában ${v.a.nicosia.barPct}, Limassolban ${v.a.limassol.barPct}, a Troodosz falvaiban ${v.a.troodos.barPct}.`,
    `A láncok a városokhoz tartoznak. Strovolosban, a Nicosia központjától délre fekvő elővárosban a helyek ${v.a.strovolos.chainPct}-a egy lánc márkanevét viseli, a kávézóknak pedig ${v.a.strovolos.cafeChainPct}-a. Nicosiában ez az arány ${v.a.nicosia.chainPct}, Limassolban ${v.a.limassol.chainPct}, Larnacában ${v.a.larnaca.chainPct}; az üdülőhelyeken ${v.resortChains}; a Troodosz falvaiban ${v.a.troodos.chainPct}.`,
    `A helyi konyha a hegyek konyhája. A Troodosz falvaiban azoknak az éttermeknek, amelyeknek a konyhája szerepel a térképen, ${v.a.troodos.localPct}-a görög vagy ciprusi ételeket kínál (${v.a.troodos.withCuisine} étteremből ${v.a.troodos.local}), Polis és Latchi környékén pedig ${v.a.latchi.localPct}-a. Limassolban ez az arány ${v.a.limassol.localPct}, Larnacában ${v.a.larnaca.localPct}.`,
    `A hal a tengerpart ügye, de nem minden partszakaszé: Polis és Latchi környékén az ismert konyhájú éttermek ${v.a.latchi.seafoodPct}-ánál szerepel a hal és a tenger gyümölcsei, Kelet-Limassolban ${v.a.eastLimassol.seafoodPct}-ánál, míg magában Limassolban ${v.a.limassol.seafoodPct}-ánál, Nicosiában ${v.a.nicosia.seafoodPct}-ánál.`,
    `A térképen a legtöbb hellyel rendelkező lánc nem hamburgert, hanem kávét árul: ${v.brands[0].name} (${v.brands[0].n}), utána ${v.brands[1].name} (${v.brands[1].n}), ${v.brands[2].name} (${v.brands[2].n}) és ${v.brands[3].name} (${v.brands[3].n}).`,
  ],

  tableH: "A városok összehasonlítása",
  tableNote: "Helyek az OpenStreetMapen területenként. Étterem kávézónként: hány étterem jut egy kávézóra. Helyi konyha: az ismert konyhájú éttermek közül azok aránya, amelyek görög vagy ciprusi ételeket kínálnak.",
  cols: { area: "Terület", places: "Helyek", restaurant: "Éttermek", cafe: "Kávézók", bar: "Bárok", fastFood: "Gyorséttermek", perCafe: "Étterem kávézónként", chain: "Láncok", local: "Helyi konyha" },
  south: "A sziget déli része",
  north: "A sziget északi része",
  areas: {
    napa: "Ayia Napa", protaras: "Protaras (Paralimni–Deryneia)", larnaca: "Larnaca", nicosia: "Nicosia", strovolos: "Strovolos",
    limassol: "Limassol", eastLimassol: "Kelet-Limassol (Germasogeia)", paphos: "Páfosz", akamas: "Peyia és Coral Bay (Akamas)",
    latchi: "Polis és Latchi", troodos: "Troodoszi falvak",
  },

  perCafeH: "Étterem kávézónként",
  perCafeNote: "A keleti és a nyugati üdülőhelyeken minden kávézóra két-négy étterem jut, a városokban nagyjából egy.",
  cuisineH: "Mit főznek az éttermek",
  cuisineNote: (v: V) => `Arány a déli rész azon éttermei között, amelyeknek a konyhája szerepel a térképen (${v.s.withCuisine} étterem). A több konyhát kínáló éttermek mindegyikben számítanak, ezért az arányok összege meghaladja a 100%-ot.`,
  family: {
    local: "Görög és ciprusi", italian: "Olasz és pizza", seafood: "Hal és tenger gyümölcsei", asian: "Ázsiai", grill: "Grill és steak",
    mediterranean: "Mediterrán", middleEast: "Közel-keleti és kebab", burger: "Hamburger és amerikai", indian: "Indiai", international: "Nemzetközi",
  },
  chainsH: "Láncok",
  chainsNote: "Azoknak a helyeknek az aránya területenként, amelyek a térképen egy lánc márkanevét viselik.",
  brandsH: "A legtöbb hellyel rendelkező láncok",
  brandCols: { brand: "Lánc", places: "Helyek", kind: "Főleg" },
  kind: { cafe: "kávézó", restaurant: "étterem", fastFood: "gyorsétterem", bar: "bár", other: "egyéb" },

  mapH: "Mennyire teljes a térkép",
  map: (v: V) => [
    `Az OpenStreetMapet önkéntesek rajzolják, ezért hiányoznak róla helyek, főleg az újak. Hogy lássuk, mennyi, megkerestük rajta saját kalauzunk ${v.guide.listed} éttermét: ${v.guide.found} szerepel a térképen. Limassolban, ahol sokuk az elmúlt években nyílt, ${v.guide.limassolListed} étteremből csak ${v.guide.limassolFound}.`,
    `A helyek valódi száma tehát nagyobb, mint az oldalon szereplő összesítések. Az arányok és a területek összehasonlítása megbízhatóbb, mint az összesített számok.`,
    `A részletek még hiányosabbak: a nyitvatartás a helyek ${v.s.hoursPct}-ánál szerepel a térképen, a weboldal ${v.s.websitePct}-ánál, a konyha ${v.s.cuisinePct}-ánál.`,
  ],
  northH: "A sziget északi része",
  northText: (v: V) => `A sziget északi részén ${v.n.places} hely van az OpenStreetMapen: ${v.n.restaurant} étterem, ${v.n.cafe} kávézó, ${v.n.bar} bár és pub, valamint ${v.n.fastFood} gyorsétterem. A láncok ott ritkábbak (a helyek ${v.n.chainPct}-a). Éttermi kalauzunk a déli részről szól, ezért a fenti táblázatok is a déli részre vonatkoznak.`,

  methodH: "Hogyan számoltunk",
  method: (v: V) => [
    `A számok az OpenStreetMapből, a bárki által szerkeszthető térképből származnak (állapot: ${v.date}). Az Overpass API-n keresztül letöltöttük Ciprus összes olyan helyét, amely étteremként, kávézóként, gyorsétteremként, bárként, pubként, sörkertként, fagyizóként vagy ételudvarként van megjelölve: az egész szigeten ${v.island} helyet.`,
    `Minden helyet abba a területbe számoltunk, amelynek az OpenStreetMapen rögzített határa magában foglalja. A területek a 2024-es helyi önkormányzati reformmal kialakított önkormányzatok; a Troodosz falvai öt településcsoportot jelentenek: Troodosz, a limassoli borfalvak, Solea, Észak-Marathasa és Oreini. Az a hely, amely kétszer szerepel, pontként és épületként is, egyszer számít.`,
    `A hely típusa az OpenStreetMap amenity címkéje; a pubok és a sörkertek bárnak számítanak. Lánc az a hely, amelynek brand címkéje van. A konyha az éttermek cuisine címkéje; a görög és ciprusi konyhához a greek, cypriot, regional, local és meze értékek tartoznak. Arányokat csak akkor mutatunk, ha legalább 20 helyen alapulnak.`,
  ],
  scriptLink: "A számokat előállító szkript",
  dataH: "Adatok",
  dataText: "A területenkénti táblázat az oldalon használt összes számmal, CSV-fájlként. Akárcsak az OpenStreetMap-adatok, amelyekből készült, az Open Database License alatt érhető el.",
  dataLink: "A táblázat letöltése (CSV)",
  licence: "Térképadatok © az OpenStreetMap közreműködői",

  faqH: "Kérdések",
  faq: (v: V): QA[] => [
    { q: "Hány étterem van Cipruson?", a: `Az OpenStreetMapen a sziget déli részén ${v.s.restaurant}, az északi részén ${v.n.restaurant} étterem szerepel, összesen ${v.islandRestaurants}; kávézókkal, bárokkal és gyorséttermekkel együtt ${v.island} hely. A valódi szám nagyobb: a térképről hiányoznak helyek, főleg az újak.` },
    { q: "Melyik ciprusi városban van a legtöbb étterem?", a: `A térkép szerint: ${v.topRestaurants}. A számolás önkormányzatonként történik, ezért az önálló önkormányzatot alkotó elővárosokat, például a Nicosia melletti Strovolost vagy a Limassol melletti Germasogeiát, külön számoljuk.` },
    { q: "Hol a legkönnyebb ciprusi ételeket találni Cipruson?", a: `A Troodosz falvaiban: ott az ismert konyhájú éttermek ${v.a.troodos.localPct}-a kínál görög vagy ciprusi ételeket, míg a déli rész egészén ${v.s.localPct}-a. Utána Polis és Latchi következik ${v.a.latchi.localPct}-kal.` },
    { q: "Hol van a legtöbb bár?", a: `A keleti üdülőhelyeken: Ayia Napán a térképen szereplő helyek ${v.a.napa.barPct}-a bár vagy pub, Protarasban ${v.a.protaras.barPct}-a, a déli rész egészén pedig ${v.s.barPct}-a.` },
    { q: "Felhasználhatom ezeket a számokat?", a: "Igen. Hivatkozzon az OpenStreetMap közreműködőire és erre az oldalra. A CSV-fájl az Open Database License alatt érhető el, akárcsak a térképadatok, amelyekből készült." },
  ],
  moreH: "Továbbiak",

  townH: (area: S) => `${area} a térképen`,
  townText: (x: TownV) => `Az OpenStreetMapen ${x.places} hely szerepel, ahol enni és inni lehet: ${x.restaurant} étterem, ${x.cafe} kávézó, valamint ${x.bar} bár és pub. Egy kávézóra ${x.perCafe} étterem jut, a sziget déli részén átlagosan ${x.southPerCafe}.${x.localPct ? ` Az ismert konyhájú éttermek ${x.localPct}-a görög vagy ciprusi ételeket kínál.` : ""}`,
  townNote: (x: TownV) => `OpenStreetMap, ${x.date}. A térképről hiányzik néhány hely, főleg az újak.`,
  townLink: "Az összes város összehasonlítása",
  indexText: "Hány étterem, kávézó és bár van a térképen az egyes városokban, melyek kínálnak helyi ételeket, és hol vannak a láncok.",
} satisfies FoodStatsDict;
