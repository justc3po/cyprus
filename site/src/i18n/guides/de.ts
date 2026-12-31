// Guides, German. Same keys and signatures as en.ts.
// As in ../wineries/de.ts and ../golf/de.ts: neutral and impersonal (no "Sie"/"du"), "auf Zypern", "Paphos", "Larnaka",
// "Nikosia", "Troodos-Gebirge"; prices as 15 €, clock times as 11:00 Uhr, heights as 1.500 m. A guide is «Ratgeber»
// (the same word for one and for many), as on the golf pages; a day pass stays «Day Pass».
import type { GuidesDict, S } from "./en";

export const guidesDe = {
  nav: "Ratgeber",
  index: {
    h1: "Zypern-Ratgeber",
    seoTitle: "Zypern-Ratgeber: Strände, Sonnenuntergänge, Berge, Wein",
    desc: "Längere Artikel über Zypern mit geprüften Fakten, Karten und Fotos: Schildkröten, Sonnenuntergänge, Fotospots, die schönsten Strände, Berge, Wein und Hotels.",
    lead: "Längere Artikel für die Reiseplanung: immer ein Thema auf einmal, mit geprüften Fakten, Orten auf der Karte und Links zu ihren Seiten.",
    alt: "Steinhäuser eines Bergdorfs zwischen Bäumen auf Zypern",
    filterH: "Thema wählen",
    topicLabel: "Thema",
    all: "Alle",
    count: (n: S) => `Ratgeber: ${n}`,
    none: "Zu diesem Thema gibt es hier keinen Ratgeber. Auf „Alle“ klicken.",
    topics: { hotels: "Hotels", food: "Essen & Trinken", nature: "Orte & Natur", sea: "Strände & Meer", towns: "Städte & Regionen", practical: "Praktisches" },
  },
  portal: {
    d: (n: S) => `${n} längere Artikel: Schildkröten, Sonnenuntergänge, Strände, Berge, Wein`,
    k: "Ratgeber",
    h: "Ein Thema, gründlich erklärt",
    s: (_n: S) => "Ratgeber",
    p: "Jeder Ratgeber nimmt sich ein Thema vor und beantwortet, was man vor der Reise wissen möchte: worum es geht, wohin man fährt, was es kostet und was man vorab bucht. Die Fakten stammen aus den Quellen, die am Ende der Seite stehen.",
    cta: "Alle Ratgeber",
  },
  ui: {
    read: "Ratgeber lesen",
    inShort: "Kurz gefasst",
    onSite: "Mehr auf unserer Website:",
    page: (n: S) => `Unsere Seite: ${n}`,
    photosH: "Fotos auf Instagram",
    faqH: "Fragen und Antworten",
    sourcesNote: "Der Text ist von uns. Die Fakten stammen aus diesen Quellen:",
    checked: (d: S) => `Fakten geprüft: ${d}`,
    photoBy: (a: S, on?: S) => on ? `Titelfoto: ${a}, ${on}` : `Titelfoto: ${a} auf Instagram`,
    figBy: (a: S) => `Foto: ${a} auf Instagram`,
    moreH: "Weitere Ratgeber",
    linkH: "Weiterlesen",
  },
} satisfies GuidesDict;
