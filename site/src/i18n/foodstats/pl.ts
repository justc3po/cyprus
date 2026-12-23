// Restaurant statistics, Polish. Same keys and signatures as en.ts. The noun after a whole number depends on the
// number (2 lokale, 5 lokali), so counts never stand before a noun: they go after a colon («Restauracje: 1841») or
// stand alone («49 z 83»). Shares and decimals are safe («35% lokali», «3,4 restauracji»). Tile labels are
// nominative captions. Area names passed into functions are not declined (before a colon or in the nominative).
import type { FoodStatsDict, V, TownV, QA, S } from "./en";

export const statsPl = {
  crumb: "W liczbach",
  h1: "Restauracje na Cyprze w liczbach",
  seoTitle: "Restauracje na Cyprze w liczbach: dane OpenStreetMap",
  desc: (v: V) => `Lokale na mapie południowego Cypru (${v.s.places}) według miast, kuchni i sieci: gdzie kuchnia lokalna, bary i sieci. Dane OpenStreetMap z ${v.date}, CSV.`,
  eyebrow: (v: V) => `OpenStreetMap, ${v.date}`,
  lead: (v: V) => `Ile lokali, w których można zjeść i wypić, ma na mapie każde cypryjskie miasto, które serwują lokalną kuchnię, gdzie są sieci i czym kurorty różnią się od miast. Policzone na podstawie OpenStreetMap na dzień ${v.date}.`,
  tiles: { places: "lokale na mapie", restaurant: "restauracje", cafe: "kawiarnie", bar: "bary i puby", fastFood: "fast food" },
  tilesNote: (v: V) => `Południe wyspy, gdzie działa nasz przewodnik po restauracjach. Lokale na mapie północy wyspy: ${v.n.places} (zob. niżej).`,

  findingsH: "Co pokazują liczby",
  findings: (v: V) => [
    `W kurortach je się na mieście, w miastach pije się kawę. W Ayia Napie na każdą kawiarnię na mapie przypada ${v.a.napa.perCafe} restauracji, a w Akamas (Peyia i Coral Bay) ${v.a.akamas.perCafe}. W Nikozji ${v.a.nicosia.perCafe}, a w Limassolu ${v.a.limassol.perCafe}: to jedyny obszar, gdzie kawiarni jest więcej niż restauracji (na mapie brakuje też wielu nowych restauracji Limassolu, zob. niżej).`,
    `Bary to domena kurortów: mniej więcej co czwarty lokal to bar lub pub w Ayia Napie (${v.a.napa.barPct}) i Protaras (${v.a.protaras.barPct}), wobec ${v.a.nicosia.barPct} w Nikozji, ${v.a.limassol.barPct} w Limassolu i ${v.a.troodos.barPct} w wioskach Troodos.`,
    `Sieci to domena miast. W Strovolos, przedmieściu na południe od centrum Nikozji, ${v.a.strovolos.chainPct} lokali nosi markę sieci, a wśród kawiarni ${v.a.strovolos.cafeChainPct}. W Nikozji jest to ${v.a.nicosia.chainPct}, w Limassolu ${v.a.limassol.chainPct}, w Larnace ${v.a.larnaca.chainPct}; w kurortach ${v.resortChains}; w wioskach Troodos ${v.a.troodos.chainPct}.`,
    `Lokalna kuchnia to kuchnia gór. Spośród restauracji w wioskach Troodos, których kuchnia jest na mapie, ${v.a.troodos.localPct} serwuje dania greckie lub cypryjskie (${v.a.troodos.local} z ${v.a.troodos.withCuisine}), a w okolicach Polis i Latchi ${v.a.latchi.localPct}. W Limassolu jest to ${v.a.limassol.localPct}, w Larnace ${v.a.larnaca.localPct}.`,
    `Ryby to sprawa wybrzeża, choć nie każdego: ryby i owoce morza ma w opisie ${v.a.latchi.seafoodPct} restauracji o znanej kuchni w okolicach Polis i Latchi oraz ${v.a.eastLimassol.seafoodPct} we Wschodnim Limassolu, wobec ${v.a.limassol.seafoodPct} w samym Limassolu i ${v.a.nicosia.seafoodPct} w Nikozji.`,
    `Sieć z największą liczbą lokali na mapie sprzedaje kawę, nie burgery: ${v.brands[0].name} (${v.brands[0].n}), dalej ${v.brands[1].name} (${v.brands[1].n}), ${v.brands[2].name} (${v.brands[2].n}) i ${v.brands[3].name} (${v.brands[3].n}).`,
  ],

  tableH: "Porównanie miast",
  tableNote: "Lokale w OpenStreetMap według obszarów. Restauracje na kawiarnię: ile restauracji przypada na jedną kawiarnię. Lokalna kuchnia: odsetek restauracji o znanej kuchni, które serwują dania greckie lub cypryjskie.",
  cols: { area: "Obszar", places: "Lokale", restaurant: "Restauracje", cafe: "Kawiarnie", bar: "Bary", fastFood: "Fast food", perCafe: "Restauracje na kawiarnię", chain: "Sieci", local: "Lokalna kuchnia" },
  south: "Południe wyspy",
  north: "Północ wyspy",
  areas: {
    napa: "Ayia Napa", protaras: "Protaras (Paralimni–Deryneia)", larnaca: "Larnaka", nicosia: "Nikozja", strovolos: "Strovolos",
    limassol: "Limassol", eastLimassol: "Wschodni Limassol (Germasogeia)", paphos: "Pafos", akamas: "Peyia i Coral Bay (Akamas)",
    latchi: "Polis i Latchi", troodos: "Wioski Troodos",
  },

  perCafeH: "Restauracje na jedną kawiarnię",
  perCafeNote: "W kurortach na wschodzie i zachodzie na każdą kawiarnię przypadają od dwóch do czterech restauracji, w miastach mniej więcej jedna.",
  cuisineH: "Co gotują restauracje",
  cuisineNote: (v: V) => `Odsetek wśród restauracji południa, których kuchnia jest na mapie (${v.s.withCuisine}). Restauracja z kilkoma kuchniami liczy się w każdej z nich, więc odsetki sumują się do ponad 100%.`,
  family: {
    local: "Grecka i cypryjska", italian: "Włoska i pizza", seafood: "Ryby i owoce morza", asian: "Azjatycka", grill: "Grill i steki",
    mediterranean: "Śródziemnomorska", middleEast: "Bliskowschodnia i kebab", burger: "Burgery i amerykańska", indian: "Indyjska", international: "Międzynarodowa",
  },
  chainsH: "Sieci",
  chainsNote: "Odsetek lokali oznaczonych na mapie marką sieci, według obszarów.",
  brandsH: "Sieci z największą liczbą lokali",
  brandCols: { brand: "Sieć", places: "Lokale", kind: "Głównie" },
  kind: { cafe: "kawiarnia", restaurant: "restauracja", fastFood: "fast food", bar: "bar", other: "inne" },

  mapH: "Jak kompletna jest mapa",
  map: (v: V) => [
    `OpenStreetMap tworzą wolontariusze, więc na mapie brakuje lokali, zwłaszcza nowych. Żeby sprawdzić, ile, poszukaliśmy na niej restauracji z naszego przewodnika: znaleźliśmy ${v.guide.found} z ${v.guide.listed}. W Limassolu, gdzie wiele z nich otwarto w ostatnich latach, tylko ${v.guide.limassolFound} z ${v.guide.limassolListed}.`,
    `Prawdziwa liczba lokali jest więc wyższa niż sumy na tej stronie. Odsetki i porównanie obszarów są bardziej wiarygodne niż sumy.`,
    `Szczegółów jest jeszcze mniej: godziny otwarcia ma na mapie ${v.s.hoursPct} lokali, stronę internetową ${v.s.websitePct}, kuchnię ${v.s.cuisinePct}.`,
  ],
  northH: "Północ wyspy",
  northText: (v: V) => `Lokale na północy wyspy w OpenStreetMap: ${v.n.places}, w tym restauracje: ${v.n.restaurant}, kawiarnie: ${v.n.cafe}, bary i puby: ${v.n.bar}, fast foody: ${v.n.fastFood}. Sieci są tam rzadsze (${v.n.chainPct} lokali). Nasz przewodnik po restauracjach obejmuje południe, więc tabele powyżej dotyczą południa.`,

  methodH: "Jak liczyliśmy",
  method: (v: V) => [
    `Liczby pochodzą z OpenStreetMap, mapy, którą może edytować każdy, w stanie na dzień ${v.date}. Przez Overpass API pobraliśmy wszystkie miejsca na Cyprze oznaczone jako restauracja, kawiarnia, fast food, bar, pub, ogródek piwny, lodziarnia lub food court. Łącznie na całej wyspie: ${v.island}.`,
    `Każdy lokal liczy się w obszarze, w którego granicach leży na OpenStreetMap. Obszary to gminy z reformy samorządowej z 2024 roku; wioski Troodos to pięć klastrów gmin wiejskich: Troodos, wioski winiarskie Limassolu, Solea, Północna Marathasa i Orini. Lokal narysowany dwa razy, jako punkt i jako budynek, liczy się raz.`,
    `Rodzaj lokalu to tag amenity w OpenStreetMap; puby i ogródki piwne liczą się jako bary. Sieć to lokal z tagiem brand. Kuchnia to tag cuisine restauracji; kuchnia grecka i cypryjska obejmuje wartości greek, cypriot, regional, local i meze. Odsetki pokazujemy tylko wtedy, gdy opierają się na co najmniej 20 lokalach.`,
  ],
  scriptLink: "Skrypt, który liczy te dane",
  dataH: "Dane",
  dataText: "Tabela według obszarów ze wszystkimi liczbami z tej strony, w pliku CSV. Tak jak dane OpenStreetMap, z których pochodzi, jest dostępna na licencji Open Database License.",
  dataLink: "Pobierz tabelę (CSV)",
  licence: "Dane mapy © autorzy OpenStreetMap",

  faqH: "Pytania",
  faq: (v: V): QA[] => [
    { q: "Ile restauracji jest na Cyprze?", a: `Restauracje w OpenStreetMap na południu wyspy: ${v.s.restaurant}, na północy: ${v.n.restaurant}, razem: ${v.islandRestaurants}; z kawiarniami, barami i fast foodami: ${v.island}. Prawdziwa liczba jest wyższa: na mapie brakuje lokali, zwłaszcza nowych.` },
    { q: "Które miasto na Cyprze ma najwięcej restauracji?", a: `Na mapie: ${v.topRestaurants}. Liczymy według gmin, więc przedmieścia będące osobnymi gminami, takie jak Strovolos obok Nikozji czy Germasogeia obok Limassolu, liczą się osobno.` },
    { q: "Gdzie na Cyprze najłatwiej o kuchnię cypryjską?", a: `W wioskach Troodos: ${v.a.troodos.localPct} restauracji o znanej kuchni serwuje tam dania greckie lub cypryjskie, wobec ${v.s.localPct} na całym południu. Dalej są Polis i Latchi z wynikiem ${v.a.latchi.localPct}.` },
    { q: "Gdzie jest najwięcej barów?", a: `W kurortach na wschodzie: bary i puby to ${v.a.napa.barPct} lokali na mapie w Ayia Napie i ${v.a.protaras.barPct} w Protaras, wobec ${v.s.barPct} na całym południu.` },
    { q: "Czy mogę korzystać z tych liczb?", a: "Tak. Podaj jako źródło autorów OpenStreetMap i tę stronę. Plik CSV jest dostępny na licencji Open Database License, tak jak dane mapy, z których pochodzi." },
  ],
  moreH: "Więcej",

  townH: (area: S) => `${area} na mapie`,
  townText: (x: TownV) => `Lokale w OpenStreetMap, w których można zjeść i wypić: ${x.places}, w tym restauracje: ${x.restaurant}, kawiarnie: ${x.cafe}, bary i puby: ${x.bar}. Na jedną kawiarnię przypada ${x.perCafe} restauracji, wobec ${x.southPerCafe} na całym południu wyspy.${x.localPct ? ` Dania greckie lub cypryjskie serwuje ${x.localPct} restauracji o znanej kuchni.` : ""}`,
  townNote: (x: TownV) => `OpenStreetMap, ${x.date}. Na mapie brakuje niektórych lokali, zwłaszcza nowych.`,
  townLink: "Porównanie wszystkich miast",
  indexText: "Ile restauracji, kawiarni i barów ma na mapie każde miasto, które serwują lokalną kuchnię i gdzie są sieci.",
} satisfies FoodStatsDict;
