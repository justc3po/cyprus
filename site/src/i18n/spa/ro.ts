// Spas, hammams, banyas and saunas, Romanian. Same keys and signatures as en.ts.
// A hammam is «hammam» (plural «hammamuri»); a banya is «baie rusească», the name Romanian readers know; a venue is
// «loc». Numbers take «de» through nr() (as in ../portal/ro.ts). Place names are never declined: they only follow
// prepositions («în Nicosia»). Place and hotel names, Instagram handles and street names stay in Latin script. The
// reader is «tu».
import type { SpaDict, S } from "./en";

/** Romanian puts "de" between a number and its noun when the last two digits are 00 or 20–99: "5 locuri", "20 de locuri". */
const nr = (s: S, one: S, many: S) => {
  const n = Number(s.replace(/\D/g, "")), r = n % 100;
  return n === 1 ? `${s} ${one}` : `${s}${n !== 0 && (r === 0 || r >= 20) ? " de" : ""} ${many}`;
};

export const spaRo = {
  nav: "Spa și saună",
  /** /spa/: towns and how the pages are made */
  index: {
    h1: "Spa-uri, hammamuri și saune în Cipru",
    seoTitle: "Spa-uri, hammamuri, băi rusești și saune în Cipru",
    desc: "Hammamuri, băi rusești, saune și day spa-uri în Cipru, oraș cu oraș: ce găsești înăuntru, prețuri cu dată, rezervări și lunile în care sunt deschise.",
    lead: "Câte o pagină pentru fiecare loc, pe orașe: hammamuri turcești și otomane, băi rusești, complexe de saune, day spa-uri și spa-uri de hotel care primesc și oaspeți din afară. Ce găsești înăuntru, cum decurge o vizită, prețurile așa cum sunt publicate și dacă locul e deschis iarna.",
    townsH: "Orașe",
    listH: "Locuri",
    count: (n: S) => `Locuri: ${n}`,
    howH: "Cum sunt făcute aceste pagini",
    how: [
      "Nu am fost în aceste locuri în numele portalului și nu le dăm note. Fiecare pagină adună ce publică locul despre sine, ce au postat clienții și ce a scris presa, iar toate sursele sunt listate în josul paginii.",
      "Prețurile și programul se schimbă. Fiecare preț de pe aceste pagini are data și sursa lui; înainte să mergi, verifică direct cu locul respectiv și rezervă dacă ți se cere.",
      "Fotografiile rămân pe Instagram. Postările apar pe pagină doar când apeși „Vezi postări de pe Instagram”; până atunci pagina nu încarcă nimic de pe Instagram.",
    ],
    tableH: "Toate spa-urile și saunele, pe scurt",
    tableNote: "Prețurile sunt cele publicate de fiecare loc, cu data lor. Verifică la locul respectiv înainte să mergi.",
    cols: { place: "Loc", town: "Oraș", type: "Tip", price: "Prețuri", season: "Deschis" },
  },
  /** home page tile and block */
  portal: {
    d: (n: S) => `${nr(n, "loc", "locuri")}: hammamuri, băi rusești, saune și spa-uri, oraș cu oraș`,
    k: "Spa și saună",
    h: "Hammamuri, băi rusești și spa-uri",
    s: (n: S) => (Number(n.replace(/\D/g, "")) === 1 ? "loc cu pagină proprie" : "locuri cu pagină proprie"),
    p: (v: { n: S; towns: S }) => `${nr(v.n, "loc", "locuri")} în ${nr(v.towns, "oraș", "orașe")}: hammamuri otomane, băi rusești, complexe de saune, day spa-uri și spa-uri de hotel deschise și pentru oaspeți din afară. Ce găsești înăuntru, prețuri cu data lor și dacă trebuie să rezervi.`,
    cta: "Toate spa-urile și saunele",
    alt: "Cupolele și zidurile de piatră ale hammamului otoman Hamam Omerye, în orașul vechi din Nicosia",
    count: (n: S) => `spa-uri: ${n}`,
  },
  ui: {
    factsH: "Pe scurt",
    since: "Din anul",
    kind: "Ce este",
    hotel: "Hotel",
    price: "Prețuri",
    season: "Deschis",
    address: "Adresă",
    map: "Deschide în Google Maps",
    website: "Site",
    phone: "Telefon",
    checked: (d: S) => `Verificat pe ${d}. Prețurile și programul se schimbă: uită-te pe site-ul sau pe Instagramul locului înainte să mergi.`,
    checkedNoIg: (d: S) => `Verificat pe ${d}. Prețurile și programul se schimbă: sună acolo înainte să mergi.`,
    photosH: (n: S) => `${n} pe Instagram`,
    own: "Postarea locului",
    guest: "Postarea unui client",
    load: "Vezi postări de pe Instagram",
    frame: (by: S) => `Postare pe Instagram de la @${by}`,
    faqH: (n: S) => `${n}: întrebări`,
    sourcesH: "Surse",
    sourcesNote: "Nu am fost noi aici. Pagina e alcătuită din sursele de mai jos, cu cuvintele noastre.",
    kindSrc: {
      own: "Instagramul sau Facebookul locului", site: "site-ul locului", instagram: "postarea unui client pe Instagram", review: "recenzie",
      guide: "ghid de călătorie", listing: "fișă în catalog", news: "articol de presă",
    } as Record<S, S>,
    kinds: { hammam: "Hammam", banya: "Baie rusească", sauna: "Saună", spa: "Spa" } as Record<S, S>,
    weatherLink: (n: S) => `Vremea în ${n} pe luni`,
    rentLink: (n: S) => `Închirieri auto în ${n}`,
    foodLink: (n: S) => `Restaurante în ${n}`,
    allYear: "Deschis tot anul",
    seasonal: "Închis iarna",
  },
} satisfies SpaDict;
