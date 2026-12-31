// Guides, French. Same keys and signatures as en.ts.
// The section is « Guides », a long read « article de fond », a winery « domaine », as in ../wineries/fr.ts; « day pass »
// stays. The reader is « vous ». Typography: a narrow no-break space (U+202F) before : ; ? ! and €, as in ../wineries/fr.ts.
import type { GuidesDict, S } from "./en";

export const guidesFr = {
  nav: "Guides",
  index: {
    h1: "Guides de Chypre",
    seoTitle: "Guides Chypre : plages, couchers de soleil, montagnes, vin",
    desc: "Articles de fond sur Chypre, avec faits vérifiés, cartes et photos : tortues marines, couchers de soleil, belles plages, montagnes, photos, vin et hôtels.",
    lead: "Des articles de fond pour préparer un voyage : un sujet à la fois, avec des faits vérifiés, les lieux sur la carte et des liens vers leurs pages.",
    alt: "Maisons de pierre d'un village de montagne au milieu des arbres, à Chypre",
    filterH: "Choisir un thème",
    topicLabel: "Thème",
    all: "Tous",
    count: (n: S) => `Guides : ${n}`,
    none: "Aucun guide ici sur ce thème. Appuyez sur « Tous ».",
    topics: { hotels: "Hôtels", food: "Manger & boire", nature: "Lieux & nature", sea: "Plages & mer", towns: "Villes & régions", practical: "Pratique" },
  },
  portal: {
    d: (n: S) => `${n} articles de fond : tortues, couchers de soleil, plages, montagnes, vin`,
    k: "Guides",
    h: "Un sujet, traité à fond",
    s: (_n: S) => "guides",
    p: "Chaque guide prend un sujet et répond aux questions qu'on se pose avant de partir : ce que c'est, où aller, combien cela coûte et ce qu'il faut réserver à l'avance. Les faits viennent des sources indiquées en bas de page.",
    cta: "Tous les guides",
  },
  ui: {
    read: "Lire le guide",
    inShort: "En bref",
    onSite: "À voir aussi sur notre site :",
    page: (n: S) => `Notre page : ${n}`,
    photosH: "Photos sur Instagram",
    faqH: "Questions et réponses",
    sourcesNote: "Le texte est de nous. Les faits viennent des sources suivantes :",
    checked: (d: S) => `Faits vérifiés le ${d}`,
    photoBy: (a: S, on?: S) => on ? `Photo d'en-tête : ${a}, ${on}` : `Photo d'en-tête : ${a} sur Instagram`,
    figBy: (a: S) => `Photo : ${a} sur Instagram`,
    moreH: "Autres guides",
    linkH: "À lire aussi",
  },
} satisfies GuidesDict;
