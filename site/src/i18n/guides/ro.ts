// Guides, Romanian. Same keys and signatures as en.ts.
// The section is «Ghiduri», a long read «articol pe larg», a winery «cramă», as in ../wineries/ro.ts; «day pass» stays.
// The reader is «tu». Numbers take «de» through nr(). Place names are never declined.
import type { GuidesDict, S } from "./en";

/** Romanian puts "de" between a number and its noun when the last two digits are 00 or 20–99: "5 articole", "20 de articole". */
const nr = (s: S, one: S, many: S) => {
  const n = Number(s.replace(/\D/g, "")), r = n % 100;
  return n === 1 ? `${s} ${one}` : `${s}${n !== 0 && (r === 0 || r >= 20) ? " de" : ""} ${many}`;
};

export const guidesRo = {
  nav: "Ghiduri",
  index: {
    h1: "Ghiduri despre Cipru",
    seoTitle: "Ghiduri despre Cipru: plaje, apusuri, munți, vin",
    desc: "Articole pe larg despre Cipru, cu informații verificate, hărți și fotografii: țestoase, apusuri, locuri de fotografiat, plaje, munți, vin și hoteluri.",
    lead: "Articole pe larg, bune când îți plănuiești călătoria: câte un subiect pe rând, cu informații verificate, locuri pe hartă și linkuri spre paginile lor.",
    alt: "Case de piatră dintr-un sat de munte, printre copaci, în Cipru",
    filterH: "Alege tema",
    topicLabel: "Tema",
    all: "Toate",
    count: (n: S) => `Ghiduri: ${n}`,
    none: "Nu există aici niciun ghid pe această temă. Apasă „Toate”.",
    topics: { hotels: "Hoteluri", food: "Mâncare și băutură", nature: "Locuri și natură", sea: "Plaje și mare", towns: "Orașe și zone", practical: "Practic" },
  },
  portal: {
    d: (n: S) => `${n} articole pe larg: țestoase, apusuri, plaje, munți, vin`,
    k: "Ghiduri",
    h: "Un singur subiect, povestit pe îndelete",
    s: (_n: S) => "ghiduri",
    p: "Fiecare ghid ia un singur subiect și răspunde la întrebările pe care ți le pui înainte să pleci: ce este, unde să mergi, cât costă și ce să rezervi din timp. Informațiile provin din sursele trecute la sfârșitul paginii.",
    cta: "Toate ghidurile",
  },
  ui: {
    read: "Citește ghidul",
    inShort: "Pe scurt",
    onSite: "Mai multe pe site-ul nostru:",
    page: (n: S) => `Pagina noastră: ${n}`,
    photosH: "Fotografii pe Instagram",
    faqH: "Întrebări și răspunsuri",
    sourcesNote: "Textul este al nostru. Informațiile provin din aceste surse:",
    checked: (d: S) => `Informații verificate pe ${d}`,
    photoBy: (a: S, on?: S) => on ? `Fotografia de copertă: ${a}, ${on}` : `Fotografia de copertă: ${a} pe Instagram`,
    figBy: (a: S) => `Foto: ${a} pe Instagram`,
    moreH: "Alte ghiduri",
    linkH: "Citește mai departe",
  },
} satisfies GuidesDict;
