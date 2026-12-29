// Beaches, German. Same keys and signatures as en.ts.
// As in ../spa/de.ts and ../hikes/de.ts: neutral and impersonal (no "Sie"/"du"), "auf Zypern", "Paphos", "Larnaka",
// "Nikosia", "Bäder der Aphrodite", "Blaue Flagge"; numbers as 1.450 m, decimals as 1,6 m. Beach names stay as on the
// English page and take "der" ("der Latchi Beach"); hotel names, Instagram handles, street names and organisation names
// (FEE, CYMEPA) stay in Latin script.
import type { BeachesDict, QA, S } from "./en";

const one = (s: S) => Number(s.replace(/\D/g, "")) === 1;

export const beachesDe = {
  nav: "Strände",
  /** /beaches/: areas, every beach in one table, how the pages are made, general questions */
  index: {
    h1: "Strände auf Zypern",
    seoTitle: "Strände auf Zypern: Sand, Blaue Flagge, Rettungsschwimmer",
    desc: "Strände auf Zypern nach Regionen: Sand oder Kies, das letzte Jahr mit Blauer Flagge, Rettungsschwimmer, Liegen und Duschen und der genaue Punkt auf Google Maps.",
    lead: "Eine Seite pro Strand, nach Küstenabschnitten geordnet: organisierte Stadtstrände mit Liegen und Rettungsschwimmern und wilde Buchten, die man nur zu Fuß erreicht. Sand oder Kies, wie schnell das Wasser tief wird, das letzte Jahr mit Blauer Flagge, was es am Strand gibt und wie man hinkommt.",
    areasH: "Regionen",
    listH: "Strände",
    count: (n: S) => `Strände: ${n}`,
    tableH: "Alle Strände im Vergleich",
    /** n: number of beaches in the table */
    tableNote: (n: S) => `${n} ${one(n) ? "Strand" : "Strände"}. Blaue Flagge: das letzte Jahr, in dem der Strand auf der Liste steht. Rettungsschwimmer: was die Quellen für die Sommersaison angeben. Ein Klick auf einen Strand öffnet seine Seite.`,
    cols: { beach: "Strand", area: "Region", surface: "Sand oder Kies", blueFlag: "Blaue Flagge", lifeguard: "Rettungsschwimmer", goodFor: "Gut für" },
    howH: "Wie diese Seiten entstehen",
    how: [
      "Wir haben diese Strände nicht im Auftrag des Portals getestet und bewerten sie nicht. Jede Seite trägt die Liste der Blauen Flagge, die offiziellen Tourismusseiten, Karten und Presseberichte zusammen; alle Quellen sind unten auf der Seite aufgeführt.",
      "Blaue Flaggen und Rettungsschwimmer ändern sich von Saison zu Saison. Jede Seite nennt das Jahr der Liste der Blauen Flagge und das Datum ihrer Quellen; vor Ort zählen die Flaggen am Strand selbst.",
      "Die Schaltfläche für Google Maps öffnet die Mitte des Strandes, entnommen aus OpenStreetMap oder einer offiziellen Quelle, nicht das nächste Hotel oder den nächsten Parkplatz.",
      "Die Fotos bleiben auf Instagram. Die Beiträge erscheinen auf der Seite erst nach einem Klick auf „Instagram-Posts ansehen“; bis dahin lädt die Seite nichts von Instagram.",
    ],
    faqH: "Strände auf Zypern: Fragen",
    faq: [
      { q: "Was ist ein Strand mit Blauer Flagge?", a: "Die Blaue Flagge ist eine Auszeichnung, die die Foundation for Environmental Education (FEE) jedes Jahr an Strände vergibt, die ihre Regeln zu Wasserqualität, Sicherheit, Service und Umweltschutz erfüllen. Auf Zypern betreut CYMEPA, die Cyprus Marine Environment Protection Association, das Programm. Die Flagge wird jeweils für eine Saison vergeben, ein Strand kann also von der Liste fallen; jede Seite zeigt das letzte Jahr, in dem wir den Strand darauf gefunden haben." },
      { q: "Wann sind Rettungsschwimmer im Dienst?", a: "An organisierten Stränden arbeiten Rettungsschwimmer in der Badesaison meist tagsüber, ungefähr von Mai bis Oktober. Daten und Zeiten unterscheiden sich von Strand zu Strand und von Jahr zu Jahr, deshalb bei der Ankunft auf den Rettungsturm und die Flagge am Strand achten. Wilde Buchten haben meist gar keine Rettungsschwimmer." },
      { q: "Kostet ein Strand auf Zypern Eintritt?", a: "An den Strand zu gehen und zu baden kostet nichts. An organisierten Stränden zahlt man für Liegen und Sonnenschirme, meist pro Stück und Tag; wo eine Quelle den Preis nennt, steht er mit Datum auf der Seite des Strandes." },
      { q: "Welche Strände eignen sich für kleine Kinder?", a: "Am besten nach Sandstränden suchen, die in der Tabelle mit „Familien“ markiert sind: Die Quellen beschreiben dort flaches Wasser, das langsam tiefer wird, und die meisten haben in der Saison Rettungsschwimmer. Felsige Buchten und Meereshöhlen sind eher etwas für geübte Schwimmer." },
      { q: "Wann ist das Meer warm genug zum Baden?", a: "Die meisten baden auf Zypern von Juni bis November, wenn das Meer am wärmsten ist; die Seite zur Wassertemperatur auf dieser Website nennt den Durchschnitt für jeden Monat an Stränden rund um die Insel." },
    ] as QA[],
  },
  /** home page tile and block */
  portal: {
    /** n: number of beaches */
    d: (n: S) => `${n} ${one(n) ? "Strand" : "Strände"} nach Regionen: Sand oder Kies, Blaue Flagge, Rettungsschwimmer und der Punkt auf der Karte.`,
    k: "Strände",
    h: "Sand, Kies und Buchten",
    s: (n: S) => (one(n) ? "Strand mit eigener Seite" : "Strände mit eigener Seite"),
    p: (v: { n: S; areas: S }) => `${v.n} ${one(v.n) ? "Strand" : "Strände"} in ${v.areas} ${one(v.areas) ? "Region" : "Regionen"}, von organisierten Stadtstränden mit Rettungsschwimmern bis zu wilden Buchten: Sand oder Kies, das letzte Jahr mit Blauer Flagge, was es am Strand gibt und der genaue Punkt auf Google Maps.`,
    cta: "Alle Strände",
    alt: "Türkisfarbenes Wasser, Reihen von Liegen und eine felsige kleine Insel an der Fig Tree Bay in Protaras, von oben gesehen",
  },
  ui: {
    factsH: "Auf einen Blick",
    place: "Lage",
    surface: "Sand oder Kies",
    blueFlag: "Blaue Flagge",
    /** y: the year of the latest Blue Flag list the beach is on */
    blueFlagYear: (y: S) => `Auf der Liste ${y}`,
    noBlueFlag: "Nicht auf einer aktuellen Liste",
    lifeguard: "Rettungsschwimmer",
    facilities: "Am Strand",
    goodFor: "Gut für",
    coords: "Koordinaten",
    map: "In Google Maps öffnen",
    checked: (d: S) => `Stand: ${d}. Flaggen, Rettungsschwimmer und Liegenpreise ändern sich jede Saison: bei der Ankunft auf die Flaggen am Strand achten.`,
    photosH: (n: S) => `${n} auf Instagram`,
    own: "Beitrag des Strandes",
    guest: "Beitrag eines Besuchers",
    load: "Instagram-Posts ansehen",
    frame: (by: S) => `Instagram-Beitrag von @${by}`,
    faqH: (n: S) => `${n}: Fragen`,
    sourcesH: "Quellen",
    sourcesNote: "Diese Seite ist aus den unten genannten Quellen zusammengestellt, in eigenen Worten.",
    kindSrc: {
      official: "offizielle Quelle", map: "Karte", own: "eigene Seiten des Strandes", site: "Website", instagram: "Instagram-Beitrag",
      review: "Bewertung", guide: "Reiseführer", listing: "Verzeichniseintrag", news: "Zeitungsartikel",
    } as Record<S, S>,
    surfaces: { sand: "Sand", pebble: "Kies", mixed: "Sand und Kies", rocky: "Felsen" } as Record<S, S>,
    lifeguards: { summer: "In der Saison", none: "Keine", unknown: "Keine Angabe" } as Record<S, S>,
    /** chip on a card when lifeguards work in season */
    lifeguardChip: "Rettungsschwimmer in der Saison",
    /** chip on a card: the latest Blue Flag year */
    blueFlagChip: (y: S) => `Blaue Flagge ${y}`,
    facility: {
      sunbeds: "Liegen", umbrellas: "Sonnenschirme", showers: "Duschen", toilets: "Toiletten", changing: "Umkleidekabinen",
      parking: "Parkplatz", bar: "Strandbar", restaurant: "Restaurant", watersports: "Wassersport",
      accessible: "Rollstuhlgerecht", seatrac: "Seatrac-Badestuhl",
    } as Record<S, S>,
    good: {
      families: "Familien", swimming: "Schwimmen", snorkelling: "Schnorcheln", quiet: "Ruhe", lively: "Strandbars und Musik",
      sunset: "Sonnenuntergang", wild: "Wild, ohne Einrichtungen",
    } as Record<S, S>,
    turtles: { label: "Meeresschildkröten", how: "Das Zeichen „Meeresschildkröten“ bekommen Strände, an denen laut Fischereibehörde und Presse jedes Jahr Schildkröten nisten oder oft im Wasser zu sehen sind. Halten Sie Abstand: Anfassen und Füttern ist gesetzlich verboten." },
    weatherLink: (n: S) => `Wetter in ${n} nach Monaten`,
    seaLink: "Wassertemperatur nach Monaten",
    rentLink: (n: S) => `Mietwagen in ${n}`,
    foodLink: (n: S) => `Restaurants in ${n}`,
  },
} satisfies BeachesDict;
