// Guides, Polish. Same keys and signatures as en.ts.
// The section is «Przewodniki» (texts; tour guides would be «przewodnicy»). Names passed into functions are not declined,
// so they stand after a colon. Nouns after a count agree with it through pl(), as in ../golf/pl.ts.
import type { GuidesDict, S } from "./en";

/** Polish plural for a formatted number: 1 / 2–4, 22–24… (not 12–14) / everything else («5 przewodników»). */
const pl = (s: S, one: S, few: S, many: S) => {
  const n = Number(s.replace(/\D/g, "")), a = n % 10, b = n % 100;
  return n === 1 ? one : a >= 2 && a <= 4 && (b < 12 || b > 14) ? few : many;
};

export const guidesPl = {
  nav: "Przewodniki",
  index: {
    h1: "Przewodniki po Cyprze",
    seoTitle: "Przewodniki po Cyprze: plaże, zachody słońca, góry, wino",
    desc: "Dłuższe teksty o Cyprze ze sprawdzonymi faktami, mapami i zdjęciami: żółwie morskie, zachody słońca, miejsca na zdjęcia, najlepsze plaże, góry, wino i hotele.",
    lead: "Dłuższe teksty, które pomagają zaplanować wyjazd: za każdym razem jeden temat, sprawdzone fakty, miejsca na mapie i linki do ich stron.",
    alt: "Kamienne domy górskiej wioski wśród drzew na Cyprze",
    filterH: "Wybierz temat",
    topicLabel: "Temat",
    all: "Wszystkie",
    count: (n: S) => `Liczba przewodników: ${n}`,
    none: "Nie ma tu przewodnika na ten temat. Naciśnij „Wszystkie”.",
    topics: { hotels: "Hotele", food: "Jedzenie i picie", nature: "Miejsca i przyroda", sea: "Plaże i morze", towns: "Miasta i regiony", practical: "Praktyczne" },
  },
  portal: {
    d: (n: S) => `Dłuższe teksty (${n}): żółwie, zachody słońca, plaże, góry, wino`,
    k: "Przewodniki",
    h: "Jeden temat, porządnie opisany",
    s: (n: S) => pl(n, "przewodnik", "przewodniki", "przewodników"),
    p: "Każdy przewodnik bierze jeden temat i odpowiada na pytania, które zadaje się przed wyjazdem: co to jest, dokąd pójść, ile to kosztuje i co zarezerwować wcześniej. Fakty pochodzą ze źródeł podanych na końcu strony.",
    cta: "Wszystkie przewodniki",
  },
  ui: {
    read: "Czytaj przewodnik",
    inShort: "W skrócie",
    onSite: "Więcej w naszym serwisie:",
    page: (n: S) => `Nasza strona: ${n}`,
    photosH: "Zdjęcia na Instagramie",
    faqH: "Pytania i odpowiedzi",
    sourcesNote: "Tekst jest nasz. Fakty pochodzą z tych źródeł:",
    checked: (d: S) => `Fakty sprawdzone: ${d}`,
    photoBy: (a: S, on?: S) => on ? `Zdjęcie tytułowe: ${a}, ${on}` : `Zdjęcie tytułowe: ${a} na Instagramie`,
    figBy: (a: S) => `Zdjęcie: ${a} na Instagramie`,
    moreH: "Więcej przewodników",
    linkH: "Czytaj także",
  },
} satisfies GuidesDict;
