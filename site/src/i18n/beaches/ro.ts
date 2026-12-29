// Beaches, Romanian. Same keys and signatures as en.ts. Terms and tone follow ../spa/ro.ts and ../food/ro.ts: the
// reader is «tu», a lifeguard is «salvamar», pebbles are «pietricele», Blue Flag is «Steagul Albastru». Numbers take
// «de» through nr() (as in ../portal/ro.ts). Beach names, place names, Instagram handles and organisation names (FEE,
// CYMEPA) stay in Latin script; Cypriot towns keep their English spellings and are never declined («în Paphos»).
import type { BeachesDict, QA, S } from "./en";

/** Romanian puts "de" between a number and its noun when the last two digits are 00 or 20–99: "5 plaje", "54 de plaje". */
const nr = (s: S, one: S, many: S) => {
  const n = Number(s.replace(/\D/g, "")), r = n % 100;
  return n === 1 ? `${s} ${one}` : `${s}${n !== 0 && (r === 0 || r >= 20) ? " de" : ""} ${many}`;
};

export const beachesRo = {
  nav: "Plaje",
  /** /beaches/: areas, every beach in one table, how the pages are made, general questions */
  index: {
    h1: "Plaje în Cipru",
    seoTitle: "Plaje în Cipru: nisip, Steagul Albastru și salvamari",
    desc: "Plajele din Cipru, zonă cu zonă: nisip sau pietricele, ultimul an cu Steagul Albastru, salvamari, șezlonguri, dușuri și punctul exact pe Google Maps.",
    lead: "Câte o pagină pentru fiecare plajă, grupate pe porțiuni de coastă: plaje de oraș organizate, cu șezlonguri și salvamari, și golfulețe sălbatice la care ajungi pe jos. Nisip sau pietricele, cât de repede se adâncește apa, ultimul an cu Steagul Albastru, ce găsești pe plajă și cum ajungi acolo.",
    areasH: "Zone",
    listH: "Plaje",
    count: (n: S) => `Plaje: ${n}`,
    tableH: "Toate plajele, comparate",
    /** n: number of beaches in the table */
    tableNote: (n: S) => `${nr(n, "plajă", "plaje")}. Steagul Albastru: ultimul an în care plaja apare pe listă. Salvamari: ce spun sursele despre sezonul de vară. Apasă pe o plajă ca să-i deschizi pagina.`,
    cols: { beach: "Plajă", area: "Zonă", surface: "Nisip sau pietricele", blueFlag: "Steagul Albastru", lifeguard: "Salvamari", goodFor: "Potrivită pentru" },
    howH: "Cum sunt făcute aceste pagini",
    how: [
      "Nu am testat aceste plaje în numele portalului și nu le dăm note. Fiecare pagină adună lista Steagul Albastru, paginile oficiale de turism, hărțile și ce a scris presa, iar toate sursele sunt listate în josul paginii.",
      "Steagurile Albastre și salvamarii se schimbă de la un sezon la altul. Fiecare pagină dă anul listei Steagul Albastru și data surselor; în ziua în care mergi, contează steagurile de pe plaja însăși.",
      "Butonul Google Maps deschide mijlocul plajei, luat din OpenStreetMap sau dintr-o sursă oficială, nu cel mai apropiat hotel sau cea mai apropiată parcare.",
      "Fotografiile rămân pe Instagram. Postările apar pe pagină doar când apeși „Vezi postări de pe Instagram”; până atunci pagina nu încarcă nimic de pe Instagram.",
    ],
    faqH: "Plaje în Cipru: întrebări",
    faq: [
      { q: "Ce este o plajă cu Steagul Albastru?", a: "Steagul Albastru este o distincție acordată în fiecare an de Foundation for Environmental Education (FEE) plajelor care respectă regulile sale privind calitatea apei, siguranța, serviciile și grija pentru mediu. În Cipru, programul este condus de CYMEPA (Cyprus Marine Environment Protection Association), asociația cipriotă pentru protecția mediului marin. Steagul se acordă pentru câte un singur sezon, așa că o plajă poate ieși de pe listă; fiecare pagină arată ultimul an în care am găsit plaja pe ea." },
      { q: "Când sunt salvamarii de serviciu?", a: "Pe plajele organizate, salvamarii lucrează de obicei ziua, în sezonul de îmbăiere, cam din mai până în octombrie. Datele și orele diferă de la o plajă la alta și de la un an la altul, așa că, atunci când ajungi, uită-te la turnul salvamarilor și la steagul arborat pe plajă. Golfulețele sălbatice de obicei nu au deloc salvamari." },
      { q: "Se plătește pe plajă în Cipru?", a: "Să intri pe plajă și să faci baie nu costă nimic. Pe plajele organizate plătești șezlongurile și umbrelele, de obicei la bucată, pentru toată ziua; acolo unde o sursă dă prețul, pagina plajei îl arată, împreună cu data lui." },
      { q: "Ce plaje sunt potrivite pentru copii mici?", a: "Caută în tabel plajele cu nisip marcate „Familii”: sursele descriu apă mică, care se adâncește treptat, iar cele mai multe au salvamari în sezon. Golfulețele stâncoase și peșterile marine sunt mai potrivite pentru înotătorii buni." },
      { q: "Când e marea destul de caldă pentru baie?", a: "Cei mai mulți fac baie în Cipru din iunie până în noiembrie, când marea e cea mai caldă; pagina despre temperatura mării de pe acest site dă media fiecărei luni la plajele din jurul insulei." },
    ] as QA[],
  },
  /** home page tile and block */
  portal: {
    /** n: number of beaches */
    d: (n: S) => `${nr(n, "plajă", "plaje")} pe zone: nisip sau pietricele, Steagul Albastru, salvamari și punctul pe hartă.`,
    k: "Plaje",
    h: "Nisip, pietricele și golfulețe",
    s: (n: S) => (Number(n.replace(/\D/g, "")) === 1 ? "plajă cu pagină proprie" : "plaje cu pagină proprie"),
    p: (v: { n: S; areas: S }) => `${nr(v.n, "plajă", "plaje")} în ${nr(v.areas, "zonă", "zone")}, de la plaje de oraș organizate, cu salvamari, până la golfulețe sălbatice: nisip sau pietricele, ultimul an cu Steagul Albastru, ce găsești pe plajă și punctul exact pe Google Maps.`,
    cta: "Toate plajele",
    alt: "Apă turcoaz, șiruri de șezlonguri și o insuliță stâncoasă la Fig Tree Bay, în Protaras, văzute de sus",
  },
  ui: {
    factsH: "Pe scurt",
    place: "Unde",
    surface: "Nisip sau pietricele",
    blueFlag: "Steagul Albastru",
    /** y: the year of the latest Blue Flag list the beach is on */
    blueFlagYear: (y: S) => `Pe lista din ${y}`,
    noBlueFlag: "Nu e pe o listă recentă",
    lifeguard: "Salvamari",
    facilities: "Pe plajă",
    goodFor: "Potrivită pentru",
    coords: "Coordonate",
    map: "Deschide în Google Maps",
    checked: (d: S) => `Verificat pe ${d}. Steagurile, salvamarii și prețurile șezlongurilor se schimbă în fiecare sezon: uită-te la steagurile de pe plajă când ajungi.`,
    photosH: (n: S) => `${n} pe Instagram`,
    own: "Postarea plajei",
    guest: "Postarea unui vizitator",
    load: "Vezi postări de pe Instagram",
    frame: (by: S) => `Postare pe Instagram de la @${by}`,
    faqH: (n: S) => `${n}: întrebări`,
    sourcesH: "Surse",
    sourcesNote: "Pagina e alcătuită din sursele de mai jos, cu cuvintele noastre.",
    kindSrc: {
      official: "sursă oficială", map: "hartă", own: "paginile plajei", site: "site", instagram: "postare pe Instagram",
      review: "recenzie", guide: "ghid de călătorie", listing: "fișă în catalog", news: "articol de presă",
    } as Record<S, S>,
    surfaces: { sand: "Nisip", pebble: "Pietricele", mixed: "Nisip și pietricele", rocky: "Stânci" } as Record<S, S>,
    lifeguards: { summer: "În sezon", none: "Nu sunt", unknown: "Sursele nu spun" } as Record<S, S>,
    /** chip on a card when lifeguards work in season */
    lifeguardChip: "Salvamari în sezon",
    /** chip on a card: the latest Blue Flag year */
    blueFlagChip: (y: S) => `Steagul Albastru ${y}`,
    facility: {
      sunbeds: "Șezlonguri", umbrellas: "Umbrele", showers: "Dușuri", toilets: "Toalete", changing: "Cabine de schimb",
      parking: "Parcare", bar: "Bar pe plajă", restaurant: "Restaurant", watersports: "Sporturi nautice",
      accessible: "Acces cu scaun cu rotile", seatrac: "Scaun Seatrac pentru intrarea în mare",
    } as Record<S, S>,
    good: {
      families: "Familii", swimming: "Înot", snorkelling: "Snorkeling", quiet: "Liniște", lively: "Baruri și muzică",
      sunset: "Apus", wild: "Sălbatică, fără dotări",
    } as Record<S, S>,
    turtles: { label: "Broaște țestoase marine", how: "Marcajul „Broaște țestoase marine” îl primesc plajele unde, după Departamentul de Pescuit și presă, țestoasele cuibăresc în fiecare an sau sunt văzute des în apă. Păstrați distanța: atingerea și hrănirea lor sunt interzise de lege." },
    weatherLink: (n: S) => `Vremea în ${n} pe luni`,
    seaLink: "Temperatura mării pe luni",
    rentLink: (n: S) => `Închirieri auto în ${n}`,
    foodLink: (n: S) => `Restaurante în ${n}`,
  },
} satisfies BeachesDict;
