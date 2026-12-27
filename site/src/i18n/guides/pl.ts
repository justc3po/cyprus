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
    seoTitle: "Przewodniki po Cyprze: regiony winiarskie, hotele i więcej",
    desc: "Dłuższe teksty o Cyprze ze sprawdzonymi faktami, mapami, zdjęciami i linkami: górskie winnice Pitsilii, luksusowe hotele nad morzem i jak zagrać w golfa.",
    lead: "Dłuższe teksty, które pomagają zaplanować wyjazd: za każdym razem jeden temat, sprawdzone fakty, miejsca na mapie i linki do ich stron.",
    alt: "Kamienne domy górskiej wioski wśród drzew na Cyprze",
  },
  portal: {
    d: (n: S) => `${n} ${pl(n, "dłuższy tekst", "dłuższe teksty", "dłuższych tekstów")}: wino, hotele, golf`,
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
    photoBy: (a: S) => `Zdjęcie tytułowe: ${a} na Instagramie`,
    moreH: "Więcej przewodników",
    linkH: "Czytaj także",
  },
} satisfies GuidesDict;
