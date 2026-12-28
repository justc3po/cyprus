// Water parks, German. Same keys and signatures as en.ts.
// As in ../beaches/de.ts and ../daypass/de.ts: neutral and impersonal (no "Sie"/"du"), "auf Zypern", "Paphos",
// „Day Pass“; heights as 1,20 m, prices as 36 €. A water park is «Wasserpark», a wave pool «Wellenbad», a lazy river
// «Lazy River», a splash park «Splash-Park». Park, slide and hotel names, street names and Instagram handles stay in
// Latin script.
import type { ParksDict, QA, S } from "./en";

const one = (s: S) => Number(s.replace(/\D/g, "")) === 1;

export const parksDe = {
  nav: "Wasserparks",
  /** /water-parks/: the parks, the sea parks, hotels with slides, one table, general questions */
  index: {
    h1: "Wasserparks auf Zypern",
    seoTitle: "Wasserparks auf Zypern: Ticketpreise, Rutschen, Saison",
    desc: "Wasserparks auf Zypern im Vergleich: WaterWorld, Fasouri Watermania, Aphrodite, Parks auf dem Meer, Hotels mit Rutschen. Preise, Mindestgrößen, Saison.",
    lead: "Zypern hat drei große Wasserparks, je einen bei Ayia Napa, Limassol und Paphos, dazu schwimmende Parks auf dem Meer und Hotels, die Tagesgäste auf ihre Rutschen lassen. Hier stehen sie nebeneinander: Ticketpreise mit Datum, Mindestgrößen, Öffnungsmonate und was es für kleine Kinder gibt.",
    groups: { park: "Große Wasserparks", sea: "Parks auf dem Meer", hotel: "Hotels mit Rutschen" },
    hotelP: "Diese Hotels verkaufen einen Day Pass an Besucher, die nicht dort wohnen. Der Preis gilt für den gesamten Day Pass, und was er enthält, ist von Hotel zu Hotel verschieden.",
    tableH: "Alle Wasserparks im Vergleich",
    /** n: number of rows in the table */
    tableNote: (n: S) => `${n} ${one(n) ? "Ort" : "Orte"}. Die Preise gelten für ein Tagesticket oder den Day Pass eines Hotels, mit dem Jahr, aus dem sie stammen; ein Strich bedeutet, dass wir keinen Preis gefunden haben. Ein Klick auf einen Namen öffnet die Seite.`,
    cols: { park: "Park oder Hotel", place: "Lage", kind: "Art", adult: "Erwachsene", child: "Kinder", extras: "Was es gibt", season: "Saison" },
    /** a price for less than a day; p: the price */
    halfHour: (p: S) => `${p} für eine halbe Stunde`,
    howH: "Wie diese Seiten entstehen",
    how: [
      "Wir haben diese Parks nicht im Auftrag des Portals besucht und bewerten sie nicht. Jede Seite trägt zusammen, was der Park über sich selbst veröffentlicht, was in der Presse steht und was Besucher mit Datum berichten; alle Quellen sind unten auf der Seite aufgeführt.",
      "Die Hotelpreise stammen aus unseren eigenen Anrufen bei den Hotels im Dezember 2026. Die Preise der Parks sind die letzten, die die Parks veröffentlicht haben; die meisten werden für die Saison 2027 neue festlegen.",
      "Jeder Park zählt seine Rutschen auf seine eigene Weise, oft zusammen mit den Becken; deshalb geben wir diese Zahlen als eigene Angabe des Parks wieder.",
      "Die Fotos bleiben auf Instagram. Die Beiträge erscheinen auf der Seite erst nach einem Klick auf „Instagram-Posts ansehen“; bis dahin lädt die Seite nichts von Instagram.",
    ],
    faqH: "Wasserparks auf Zypern: Fragen",
    faq: [
      { q: "Was kostet ein Wasserpark auf Zypern?", a: "Im Sommer 2026 kostete ein Ticket für Erwachsene 50 € im WaterWorld in Ayia Napa (online 47 €) und 36 € im Aphrodite Waterpark in Paphos, wo Kinder von 3 bis 11 Jahren 20 € zahlten. Fasouri Watermania in Limassol hat keinen Tagespreis veröffentlicht. Day Passes für Hotels mit Rutschen beginnen bei 20 € für Erwachsene im King Evelthon." },
      { q: "Wann haben die Wasserparks geöffnet?", a: "In der warmen Jahreshälfte. 2026 öffnete Aphrodite Ende März, WaterWorld am 2. April und Fasouri am 8. Mai; Fasouri schloss am 11. Oktober, die beiden anderen Ende Oktober. Im Winter ist keiner der drei in Betrieb." },
      { q: "Welcher Wasserpark eignet sich am besten für kleine Kinder?", a: "Alle drei großen Parks haben einen eigenen Kinderbereich mit flachen Becken und kleinen Rutschen, und Kinder unter 3 Jahren haben im WaterWorld und im Aphrodite freien Eintritt. Für die meisten großen Rutschen muss man etwa 1,20 m groß sein, für Kleinkinder kann also auch ein Hotel mit Splash-Park genügen." },
      { q: "Gibt es eine Mindestgröße für die Rutschen?", a: "Ja, für die meisten großen: in der Regel 1,20 m, für die steilsten im WaterWorld 1,40 m. Bei manchen gelten außerdem Gewichts- oder Altersgrenzen. Auf der Seite jedes Parks stehen die Grenzen, die wir gefunden haben." },
      { q: "Kann man die Rutschen eines Hotels nutzen, ohne dort zu wohnen?", a: "In manchen Hotels ja, mit einem Day Pass. King Evelthon und Leonardo Laura Beach & Splash bei Paphos haben eigene Wasserparks, und mehrere Hotels in Limassol haben einen Pool mit einer oder zwei Rutschen." },
    ] as QA[],
  },
  /** home page tile and block */
  portal: {
    /** n: number of places in the table */
    d: (n: S) => `${n} ${one(n) ? "Ort" : "Orte"} mit Rutschen: große Parks, Parks auf dem Meer und Hotels, mit Preisen und Saison.`,
    k: "Wasserparks",
    h: "Rutschen, Wellen und Lazy Rivers",
    s: (n: S) => (one(n) ? "Ort mit Wasserrutschen oder Splash-Bereich" : "Orte mit Wasserrutschen oder Splash-Bereich"),
    p: (v: { n: S; hotels: S }) => `Drei große Wasserparks, schwimmende Parks auf dem Meer und ${v.hotels} ${one(v.hotels) ? "Hotel, das" : "Hotels, die"} Tagesgäste auf die Rutschen oder in den Splash-Park ${one(v.hotels) ? "lässt" : "lassen"}: Ticketpreise mit Datum, Mindestgrößen und Öffnungsmonate.`,
    cta: "Alle Wasserparks",
    alt: "Wellenbad und Rutschen im WaterWorld in Ayia Napa",
  },
  ui: {
    factsH: "Auf einen Blick",
    since: "Seit",
    place: "Lage",
    address: "Adresse",
    kind: "Art",
    tickets: "Tickets",
    hours: "Öffnungszeiten",
    season: "Saison",
    extras: "Was es gibt",
    map: "In Google Maps öffnen",
    website: "Website",
    phone: "Telefon",
    checked: (d: S) => `Stand: ${d}. Preise und Öffnungszeiten ändern sich jede Saison: vor dem Besuch am besten auf der Website des Parks nachsehen oder dort anrufen.`,
    photosH: (n: S) => `${n} auf Instagram`,
    own: "Beitrag des Parks",
    guest: "Beitrag eines Besuchers",
    load: "Instagram-Posts ansehen",
    frame: (by: S) => `Instagram-Beitrag von @${by}`,
    faqH: (n: S) => `${n}: Fragen`,
    sourcesH: "Quellen",
    sourcesNote: "Wir waren nicht selbst hier. Diese Seite ist aus den unten genannten Quellen zusammengestellt, in eigenen Worten.",
    kindSrc: {
      own: "Website oder Seiten des Parks", official: "offizielle Quelle", map: "Karte", site: "Website", instagram: "Instagram-Beitrag",
      review: "Bewertung", guide: "Reiseführer", listing: "Verzeichniseintrag", news: "Zeitungsartikel",
    } as Record<S, S>,
    /** short labels for the table and the cards */
    kinds: { park: "Wasserpark", "sea-park": "Park auf dem Meer", hotel: "Hotel" } as Record<S, S>,
    feature: {
      slides: "Rutschen", "wave-pool": "Wellenbad", "lazy-river": "Lazy River", "kids-area": "Kinderbereich", food: "Essen",
      lockers: "Schließfächer", sunbeds: "Liegen", parking: "Parkplatz", transfer: "Hoteltransfer",
    } as Record<S, S>,
    /** chips with prices; p: the price ("€36") */
    adultChip: (p: S) => `Erwachsene ${p}`,
    childChip: (p: S) => `Kinder ${p}`,
    allYear: "Ganzjährig geöffnet",
    seasonal: "Im Winter geschlossen",
    /** chip on a hotel's card; p: the adult price of its day pass */
    dayPass: (p: S) => `Day Pass ${p}`,
    moreH: "Weitere Wasserparks auf Zypern",
    weatherLink: (n: S) => `Wetter in ${n} nach Monaten`,
    rentLink: (n: S) => `Mietwagen in ${n}`,
    beachLink: (n: S) => `Der Strand: ${n}`,
  },
} satisfies ParksDict;
