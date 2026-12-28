// Spas, hammams, banyas and saunas, German. Same keys and signatures as en.ts.
// A hammam is «Hamam» (as Duden spells it), a banya «Banja» («russische Banja»), a venue «Haus», and in counts
// «Adresse». Neutral and impersonal, as in ../de.ts (no "Sie"/"du"). Place and hotel names, Instagram handles and street
// names stay in Latin script.
import type { SpaDict, S } from "./en";

const one = (s: S) => Number(s.replace(/\D/g, "")) === 1;

export const spaDe = {
  nav: "Spa & Sauna",
  /** /spa/: towns and how the pages are made */
  index: {
    h1: "Spas, Hamams und Saunen auf Zypern",
    seoTitle: "Spas, Hamams, Banjas und Saunen auf Zypern, nach Orten",
    desc: "Hamams, russische Banjas, Saunen und Day Spas auf Zypern, Ort für Ort: was es drinnen gibt, Preise mit Datum, Buchung und Öffnungsmonate.",
    lead: "Eine Seite pro Haus, nach Orten geordnet: türkische und osmanische Hamams, russische Banjas, Saunaanlagen, Day Spas und Hotel-Spas, die auch Gäste von außen empfangen. Was es drinnen gibt, wie ein Besuch abläuft, die Preise, wie sie veröffentlicht sind, und ob im Winter geöffnet ist.",
    townsH: "Orte",
    listH: "Adressen",
    count: (n: S) => `Adressen: ${n}`,
    howH: "Wie diese Seiten entstehen",
    how: [
      "Wir waren nicht im Auftrag des Portals in diesen Häusern und bewerten sie nicht. Jede Seite trägt zusammen, was das Haus über sich selbst veröffentlicht, was Gäste gepostet haben und was die Presse geschrieben hat; alle Quellen sind unten auf der Seite aufgeführt.",
      "Preise und Öffnungszeiten ändern sich. Jeder Preis auf diesen Seiten trägt Datum und Quelle; vor dem Besuch am besten direkt beim Haus nachfragen und buchen, wo das verlangt wird.",
      "Die Fotos bleiben auf Instagram. Die Beiträge erscheinen auf der Seite erst nach einem Klick auf „Instagram-Posts ansehen“; bis dahin lädt die Seite nichts von Instagram.",
    ],
    tableH: "Alle Spas und Saunen auf einen Blick",
    tableNote: "Preise so, wie der jeweilige Ort sie veröffentlicht hat, mit Datum. Vor dem Besuch am besten beim Ort nachfragen.",
    cols: { place: "Ort", town: "Stadt", type: "Art", price: "Preise", season: "Geöffnet" },
  },
  /** home page tile and block */
  portal: {
    d: (n: S) => `${n} ${one(n) ? "Adresse" : "Adressen"}: Hamams, Banjas, Saunen und Spas, Ort für Ort`,
    k: "Spa & Sauna",
    h: "Hamams, Banjas und Spas",
    s: (n: S) => (one(n) ? "Adresse mit eigener Seite" : "Adressen mit eigener Seite"),
    p: (v: { n: S; towns: S }) => `${v.n} ${one(v.n) ? "Adresse" : "Adressen"} in ${v.towns} ${one(v.towns) ? "Ort" : "Orten"}: osmanische Hamams, russische Banjas, Saunaanlagen, Day Spas und Hotel-Spas, die auch Gäste von außen empfangen. Was es drinnen gibt, Preise mit Datum und ob man vorher buchen muss.`,
    cta: "Alle Spas und Saunen",
    alt: "Kuppeln und Steinmauern des osmanischen Hamam Omerye in der Altstadt von Nikosia",
    count: (n: S) => `Spas: ${n}`,
  },
  ui: {
    factsH: "Auf einen Blick",
    since: "Seit",
    kind: "Art",
    hotel: "Hotel",
    price: "Preise",
    season: "Geöffnet",
    address: "Adresse",
    map: "In Google Maps öffnen",
    website: "Website",
    phone: "Telefon",
    checked: (d: S) => `Stand: ${d}. Preise und Öffnungszeiten ändern sich: vor dem Besuch am besten auf der Website oder dem Instagram-Konto des Hauses nachsehen.`,
    checkedNoIg: (d: S) => `Stand: ${d}. Preise und Öffnungszeiten ändern sich: vor dem Besuch am besten dort anrufen.`,
    photosH: (n: S) => `${n} auf Instagram`,
    own: "Beitrag des Hauses",
    guest: "Beitrag eines Gastes",
    load: "Instagram-Posts ansehen",
    frame: (by: S) => `Instagram-Beitrag von @${by}`,
    faqH: (n: S) => `${n}: Fragen`,
    sourcesH: "Quellen",
    sourcesNote: "Wir waren nicht selbst hier. Diese Seite ist aus den unten genannten Quellen zusammengestellt, in eigenen Worten.",
    kindSrc: {
      own: "Instagram oder Facebook des Hauses", site: "Website des Hauses", instagram: "Instagram-Beitrag eines Gastes", review: "Bewertung",
      guide: "Reiseführer", listing: "Verzeichniseintrag", news: "Zeitungsartikel",
    } as Record<S, S>,
    kinds: { hammam: "Hamam", banya: "Banja", sauna: "Sauna", spa: "Spa" } as Record<S, S>,
    weatherLink: (n: S) => `Wetter in ${n} nach Monaten`,
    rentLink: (n: S) => `Mietwagen in ${n}`,
    foodLink: (n: S) => `Restaurants in ${n}`,
    allYear: "Ganzjährig geöffnet",
    seasonal: "Im Winter geschlossen",
  },
} satisfies SpaDict;
