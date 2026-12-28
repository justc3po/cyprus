// Beer bars, German: keys and signatures as in en.ts. Neutral and impersonal (no "Sie"/"du"), "auf Zypern", "Larnaka", "Nikosia";
// «Craft-Bier», «vom Fass», «Zapfhahn», «Pint», «Sportsbar», «das Pub»; hours in running text carry «Uhr».
import type { BeerDict, S, QA } from "./en";

const one = (s: S) => Number(s.replace(/\D/g, "")) === 1;

export const beerDe = {
  nav: "Bierbars",
  /** /beer-bars/: every bar with filters, short tips, a table, general questions */
  index: {
    h1: "Bierbars und Pubs auf Zypern",
    seoTitle: "Bierbars, Pubs und Sportsbars auf Zypern",
    desc: (n: S) => `${n} Bierbars, Pubs und Brauereien auf Zypern, mit Filter für Live-Sport im Fernsehen: was es vom Fass gibt, Essen, Öffnungszeiten, wer im Winter offen hat.`,
    lead: (n: S) => `Craft-Bier aus zyprischen Brauereien, ein Irish Pub mit dem Spiel auf jedem Bildschirm oder ein Pint am Meer. Hier stehen ${n} Bierbars und Pubs. Bei jeder steht dabei, was es vom Fass gibt, ob es eine Küche gibt, ob Sport läuft und wann geöffnet ist.`,
    pickH: "Welche Bar wofür",
    /** `to`: slugs of the bars the line links to */
    picks: [
      { t: "Im Haus gebraut", p: "Golem Brewhouse in der Altstadt von Nikosia braut sein eigenes Bier: ein tschechisches Pils, ein Stout und IPAs. The Brewery in Larnaka schenkt Fassbier unter eigenem Namen aus.", to: ["golem-brewhouse", "the-brewery-larnaca"] },
      { t: "Craft-Bier aus vielen Zapfhähnen", p: "Wechselnde Craft-Biere: 12 Zapfhähne bei BrewFellas in Nikosia, 10 im Beeroom in Paphos, etwa 9 bei The Brewing Hand in Larnaka.", to: ["brewfellas", "beeroom", "the-brewing-hand"] },
      { t: "Das große Spiel", p: "Bars, die ihre Abende rund um Fußball, Rugby und Formel 1 planen: viele Bildschirme, und an großen Abenden reserviert man besser.", to: ["nags-head-limassol", "moondogs", "oneills-paphos", "tamala-kitchen-bar"] },
      { t: "Jeden Abend irische Musik", p: "Paddy's in Ayia Napa hat in der Saison jeden Abend irische Livemusik, von Ende März bis Anfang November.", to: ["paddys-ayia-napa"] },
      { t: "Im Winter am Meer geöffnet", p: "In Protaras und Pernera schließen viele Bars im Winter. Pig n' Whistle in Kapparis und Tipsy O'Turtle in Pernera bleiben geöffnet.", to: ["pig-n-whistle-kapparis", "tipsy-o-turtle"] },
    ] as { t: S; p: S; to: S[] }[],
    filterH: "Bars anzeigen",
    count: (n: S) => `Bars: ${n}`,
    all: "Alle",
    areaLabel: "Region",
    tagLabel: "Was man sucht",
    none: "Bars dieser Art gibt es hier noch nicht.",
    tableH: "Die Bars im Vergleich",
    tableNote: "Die Öffnungszeiten stammen von den Websites der Bars, von Google Maps oder aus Verzeichnissen, geprüft im Dezember 2026. Große Spiele verschieben die Zeiten, also vorher anrufen. Ein Klick auf einen Namen öffnet die Seite der Bar.",
    cols: { bar: "Bar", town: "Ort", kind: "Art", sport: "Live-Sport", hours: "Öffnungszeiten", beer: "Bier" },
    faqH: "Bierbars und Pubs auf Zypern: Fragen",
    faq: [
      { q: "Wo kann man auf Zypern bei einem Bier Fußball schauen?", a: "In jeder Stadt gibt es Bars mit Live-Sport: Im Filter oben „Live-Sport“ anklicken. The Nags Head in Limassol spricht von 50 Bildschirmen, O'Neills in Paphos von 12, Tamala in Kiti bei Larnaka von 16. Für ein großes Spiel einen Tisch reservieren." },
      { q: "Welche zyprischen Biere gibt es vom Fass?", a: "KEO, Carlsberg und Leon stehen auf fast jeder Karte, die wir gelesen haben. Craft-Bier-Bars haben dazu kleine zyprische Brauereien wie Pivo, Octo oder Sandy, neben Bieren aus dem Ausland." },
      { q: "Was kostet ein Pint?", a: "Auf den Karten, die wir 2026 gelesen haben, kostete ein Pint oder 50 cl KEO etwa 3,90 bis 5,20 € und Guinness 6,50 bis 7,50 €. Auf der Seite jeder Bar stehen ihre eigenen Preise mit Datum." },
      { q: "Haben die Bars im Winter geöffnet?", a: "In Nikosia, Limassol, Larnaka und Paphos haben die meisten Bars das ganze Jahr geöffnet. In Ayia Napa und Protaras schließen mehrere von November bis zum Frühjahr: Im Filter „Im Winter geöffnet“ anklicken." },
      { q: "Kann man Kinder mitbringen?", a: "Viele Pubs hier servieren Essen und empfangen tagsüber gern Familien, manche haben eine Kinderkarte. Spät am Abend, an Spielabenden und in Bars mit Livemusik wird es laut und voll." },
    ] as QA[],
    howH: "Wie diese Seiten entstehen",
    how: [
      "Wir haben diese Bars nicht im Auftrag des Portals besucht und bewerten sie nicht. Jede Seite trägt zusammen, was auf der Website oder der Karte der Bar steht, was Nachrichten und Bierdatenbanken berichten und was Google Maps zeigt. Alle Quellen sind unten auf der jeweiligen Seite aufgeführt.",
      "Als „Live-Sport“ markieren wir eine Bar nur, wenn sie selbst oder eine andere Quelle sagt, dass sie Spiele zeigt. Welche Spiele laufen, hängt vom Abend ab: Vor einem großen Spiel bei der Bar nachfragen.",
      "Wir haben jede Bar im Dezember 2026 überprüft und Lokale weggelassen, die geschlossen wurden. Die Liste umfasst die Gebiete unter Kontrolle der Republik Zypern.",
      "Die Fotos bleiben auf Instagram. Die Beiträge erscheinen auf einer Seite erst nach einem Klick auf „Instagram-Posts ansehen“; bis dahin lädt die Seite nichts von Instagram.",
    ],
  },
  /** home page tile and block */
  portal: {
    d: (n: S) => `${n} Bierbars und Pubs: was es vom Fass gibt, Live-Sport im Fernsehen, Öffnungszeiten.`,
    k: "Bierbars",
    h: "Ein Pint und das Spiel",
    s: (_n: S) => "Bierbars und Pubs",
    p: (v: { n: S; sport: S }) => `${v.n} Brauereien, Craft-Bier-Bars und Pubs, ${v.sport} davon mit Sport auf den Bildschirmen. Bei jeder steht dabei, was es vom Fass gibt, was es zu essen gibt und wann geöffnet ist.`,
    cta: "Alle Bierbars",
    alt: "Biergläser auf einem Tisch in einer Bar",
  },
  ui: {
    factsH: "Auf einen Blick",
    f: { kind: "Art", beer: "Vom Fass", food: "Essen", sport: "Live-Sport", hours: "Öffnungszeiten", season: "Saison", phone: "Telefon", address: "Adresse" },
    kind: { brewery: "Brauerei mit Bar", craft: "Craft-Bier-Bar", pub: "Pub", sports: "Sportsbar" } as Record<S, S>,
    taps: (n: S) => `${n} ${one(n) ? "Zapfhahn" : "Zapfhähne"}`,
    daily: "täglich",
    slot: { bar: "Bar", kitchen: "Küche", happy: "Happy Hour" } as Record<S, S>,
    hoursFrom: { site: "von der Website der Bar", maps: "von Google Maps", listing: "aus Verzeichnissen, Dezember 2026" } as Record<S, S>,
    askHours: "Keine Öffnungszeiten veröffentlicht, vorher anrufen",
    /** chips and the facts box */
    winter: { open: "Ganzjährig geöffnet", closed: "Im Winter geschlossen", ask: "Im Winter vorher anrufen" } as Record<S, S>,
    winter1: { open: "Geöffnet", closed: "Geschlossen", ask: "Vorher anrufen" } as Record<S, S>,
    yes: "Ja",
    season: (m: S) => `Saison: ${m}`,
    checked: (d: S) => `Stand: ${d}. Die Öffnungszeiten ändern sich an Spieltagen und mit der Saison, also vorher anrufen.`,
    photosH: (n: S) => `${n} auf Instagram`,
    load: "Instagram-Posts ansehen",
    own: "Beitrag der Bar",
    guest: "Beitrag eines Gastes",
    frame: (by: S) => `Instagram-Beitrag von @${by}`,
    faqH: (n: S) => `${n}: Fragen`,
    sourcesH: "Quellen",
    sourcesNote: "Wir waren nicht selbst hier. Diese Seite ist aus den unten genannten Quellen zusammengestellt, in eigenen Worten.",
    kindSrc: {
      own: "eigene Seite der Bar", official: "offizielle Quelle", map: "Karte", site: "Website", instagram: "Instagram-Beitrag",
      review: "Bewertung", guide: "Reiseführer", listing: "Verzeichniseintrag", news: "Zeitungsartikel",
    } as Record<S, S>,
    areas: { nicosia: "Nikosia", limassol: "Limassol", larnaca: "Larnaka", "ayia-napa": "Ayia Napa und Protaras", paphos: "Paphos" } as Record<S, S>,
    /** buttons of the filter and chips */
    tags: { sport: "Live-Sport", own: "Eigenes Bier", winter: "Im Winter geöffnet", food: "Küche", terrace: "Terrasse oder Garten", music: "Livemusik", quiz: "Quizabende", games: "Billard oder Darts" } as Record<S, S>,
    map: "In Google Maps öffnen",
    moreH: "Weitere Bierbars",
    allCta: "Alle Bierbars",
    weatherLink: (n: S) => `Wetter in ${n} nach Monaten`,
  },
} satisfies BeerDict;
