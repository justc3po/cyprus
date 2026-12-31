// Guides, Hungarian. Same keys and signatures as en.ts. The section is «útmutatók» (as in ../golf/hu.ts: «a részletes
// útmutató»), a long read is a «hosszabb cikk». Formal or impersonal («Ön», «érdemes»). A noun after a number stays
// singular («2 hosszabb cikk», «5 útmutató»). Names passed in stand after a colon and take no suffix.
import type { GuidesDict, S } from "./en";

export const guidesHu = {
  nav: "Útmutatók",
  index: {
    h1: "Ciprusi útmutatók",
    seoTitle: "Ciprusi útmutatók: strandok, naplementék, hegyek, bor",
    desc: "Hosszabb cikkek Ciprusról ellenőrzött adatokkal, térképpel, fotókkal: teknősök, naplementék, fotós helyek, a legszebb strandok, hegyek, bor és szállodák.",
    lead: "Hosszabb cikkek az utazás tervezéséhez: mindig egy téma, ellenőrzött adatokkal, a helyekkel a térképen és a saját oldalukra mutató linkekkel.",
    alt: "Egy hegyi falu kőházai a fák között Cipruson",
    filterH: "Téma választása",
    topicLabel: "Téma",
    all: "Mind",
    count: (n: S) => `Útmutatók: ${n}`,
    none: "Ebben a témában nincs itt útmutató. Nyomja meg a „Mind” gombot.",
    topics: { hotels: "Szállodák", food: "Étel és ital", nature: "Helyek és természet", sea: "Strandok és tenger", towns: "Városok és vidékek", practical: "Gyakorlati tudnivalók" },
  },
  portal: {
    d: (n: S) => `${n} hosszabb cikk: teknősök, naplementék, strandok, hegyek, bor`,
    k: "Útmutatók",
    h: "Egy téma, alaposan körüljárva",
    s: (_n: S) => "útmutató",
    p: "Minden útmutató egy témát vesz elő, és arra válaszol, amit indulás előtt kérdezni szoktak: mi ez, hová érdemes menni, mennyibe kerül, és mit kell előre lefoglalni. Az adatok az oldal végén felsorolt forrásokból származnak.",
    cta: "Az összes útmutató",
  },
  ui: {
    read: "Az útmutató elolvasása",
    inShort: "Röviden",
    onSite: "További oldalaink a témában:",
    page: (n: S) => `Saját oldalunk: ${n}`,
    photosH: "Fotók az Instagramon",
    faqH: "Kérdések és válaszok",
    sourcesNote: "A szöveg a miénk. Az adatok ezekből a forrásokból származnak:",
    checked: (d: S) => `Az adatok ellenőrizve: ${d}`,
    photoBy: (a: S, on?: S) => on ? `Címkép: ${a}, ${on}` : `Címkép: ${a}, Instagram`,
    figBy: (a: S) => `Fotó: ${a} az Instagramon`,
    moreH: "További útmutatók",
    linkH: "Bővebben",
  },
} satisfies GuidesDict;
