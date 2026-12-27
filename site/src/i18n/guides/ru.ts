// Guides, Russian. Same keys and signatures as en.ts.
// The section is «Путеводители» (long articles; «гиды» would read as tour guides). Names passed into functions are not
// declined: they stand after a colon. Nouns after a count agree with it through pl() (as in ../wineries/ru.ts). The date
// arrives with «г.» at the end, so nothing follows it.
import type { GuidesDict, S } from "./en";

/** Russian plural for a formatted number: 1 / 2–4 / 5+. */
const pl = (s: S, one: S, few: S, many: S) => {
  const n = Number(s.replace(/\D/g, "")), a = n % 10, b = n % 100;
  return a === 1 && b !== 11 ? one : a >= 2 && a <= 4 && (b < 12 || b > 14) ? few : many;
};

export const guidesRu = {
  nav: "Путеводители",
  index: {
    h1: "Путеводители по Кипру",
    seoTitle: "Путеводители по Кипру: винные районы, отели и не только",
    desc: "Большие статьи о Кипре с проверенными фактами, картами, фото и ссылками: горные виноградники Пицилии, роскошные отели у моря и как играть в гольф.",
    lead: "Большие статьи, которые помогут спланировать поездку: каждая об одной теме, с проверенными фактами, местами на карте и ссылками на их страницы.",
    alt: "Каменные дома горной деревни среди деревьев на Кипре",
  },
  portal: {
    d: (n: S) => `${n} ${pl(n, "большая статья", "большие статьи", "больших статей")}: вино, отели, гольф`,
    k: "Путеводители",
    h: "Одна тема, но подробно",
    s: (n: S) => pl(n, "путеводитель", "путеводителя", "путеводителей"),
    p: "Каждый путеводитель берёт одну тему и отвечает на то, о чём спрашивают перед поездкой: что это такое, куда ехать, сколько стоит и что бронировать заранее. Факты взяты из источников, которые перечислены в конце страницы.",
    cta: "Все путеводители",
  },
  ui: {
    read: "Читать путеводитель",
    inShort: "Коротко",
    onSite: "Ещё у нас на сайте:",
    page: (n: S) => `Наша страница: ${n}`,
    photosH: "Фото в Instagram",
    faqH: "Вопросы и ответы",
    sourcesNote: "Текст наш, а факты взяты из этих источников:",
    checked: (d: S) => `Факты проверены: ${d}`,
    photoBy: (a: S) => `Заглавное фото: ${a}, Instagram`,
    moreH: "Другие путеводители",
    linkH: "Читайте также",
  },
} satisfies GuidesDict;
