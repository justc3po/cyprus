// Rooftop bars, German: keys and signatures as in en.ts.
// As in ../diving/de.ts and ../beachclubs/de.ts: neutral and impersonal (no "Sie"/"du"), "auf Zypern", "Paphos",
// "Larnaka", "Nikosia", "Kap Greco", "Eleftheria-Platz". The term is «Rooftop-Bar», a floor is «Stock» («13. Stock»);
// hours in running text carry «Uhr».
import type { RoofDict, S } from "./en";

const one = (s: S) => Number(s.replace(/\D/g, "")) === 1;
const bars = (n: S) => (one(n) ? "Rooftop-Bar" : "Rooftop-Bars");

export const rooftopsDe = {
  nav: "Bars mit Blick",
  /** /rooftop-bars/: every bar with filters, short tips, a table, general questions */
  index: {
    h1: "Rooftop-Bars auf Zypern und Bars mit Aussicht",
    seoTitle: "Rooftop-Bars auf Zypern und Bars mit Aussicht",
    desc: (n: S) => `${n} Bars mit Aussicht, fast alle auf einem Dach, von Nikosia und Limassol bis Ayia Napa und Paphos: Zeiten, Essen, Dresscode und was im Winter geöffnet hat.`,
    lead: (n: S) => `Ein Drink, der Sonnenuntergang und unten die Stadt, das Meer oder die Hügel. Hier stehen ${n} Bars mit Aussicht, fast alle auf einem Dach. Überall steht dabei, wie hoch die Bar liegt, wann sie öffnet, was es zu essen gibt, was man anzieht und ob sie im Winter geöffnet hat.`,
    pickH: "Welche Bar wofür",
    /** `to`: slugs of the bars the line links to */
    picks: [
      { t: "Am höchsten", p: "Die Sky Bar in Larnaka liegt im 16. Stock, Ethers in Limassol im 13.", to: ["sky-bar-radisson-larnaca", "ethers-nyx-limassol"] },
      { t: "Im Winter", p: "Sechs Bars haben auch im Winter geöffnet: zwei in Larnaka, je eine in Limassol, Ayia Napa und Peyia und eine in den Hügeln oberhalb von Paphos.", to: ["memories", "sky-bar-radisson-larnaca", "ethers-nyx-limassol", "glasshouse", "neos-roof-garden", "bar-m-minthis"] },
      { t: "Mit Pool", p: "In Ayia Napa kann man den Tag am Pool auf dem Dach verbringen und am Abend einfach bleiben.", to: ["napa-view-sky-lounge", "ethers-nyx-limassol"] },
      { t: "Sushi mit Aussicht", p: "Japanische und asiatische Küche auf den Dächern von Nikosia und Protaras.", to: ["seline", "7-skies", "hippocampus"] },
      { t: "Etwas Besonderes", p: "Im REVO in Protaras dreht sich langsam der Boden, und so ändert sich im Sitzen die Aussicht.", to: ["revo"] },
      { t: "Aussicht ohne Dach", p: "Von der BAR-M im Resort Minthis blickt man über die Hügel oberhalb von Paphos. Die Cliff Bar steht auf der Klippe über der Konnos-Bucht und hat von April bis November geöffnet.", to: ["bar-m-minthis", "food:ayia-napa/cliff-bar"] },
    ],
    filterH: "Bars anzeigen",
    count: (n: S) => `Bars: ${n}`,
    all: "Alle",
    areaLabel: "Region",
    tagLabel: "Was man sucht",
    none: "Bars dieser Art gibt es hier noch nicht.",
    tableH: "Die Bars im Vergleich",
    tableNote: "Die Öffnungszeiten stammen von den Websites der Bars, von Google Maps oder aus Meldungen vom Sommer 2026. Sie ändern sich mit der Saison, also vorher anrufen. Ein Klick auf einen Namen öffnet die Seite der Bar.",
    cols: { bar: "Bar", town: "Ort", floor: "Stock", hours: "Öffnungszeiten", winter: "Im Winter", food: "Essen und Getränke" },
    faqH: "Rooftop-Bars auf Zypern und Bars mit Aussicht: Fragen",
    faq: [
      { q: "Wann ist auf Zypern Saison für Rooftop-Bars?", a: "Von Mai bis Oktober haben die meisten geöffnet. AMARA in Limassol ist von Mai bis November offen, die Bar des Hotels Asterias in Ayia Napa vom 15. Mai bis zum 15. Oktober. Im Winter schließen viele ganz." },
      { q: "Welche Rooftop-Bars haben im Winter geöffnet?", a: "Memories und die Sky Bar in Larnaka, Ethers in Limassol, GlassHouse in Ayia Napa, Neo's in Peyia und die BAR-M in Tsada. Memories hat einen verglasten Raum, in der Sky Bar stehen Tische an großen Fenstern, bei Neo's gibt es Heizstrahler und Decken, und die BAR-M hat einen Innenraum und eine Feuerstelle." },
      { q: "Kann man in die Rooftop-Bar eines Hotels gehen, ohne dort zu wohnen?", a: "Ja, alle Bars auf dieser Seite empfangen auch Gäste von außen. Im Sommer reserviert man besser, und für das Abendessen im Ouranos in Paphos ist eine Reservierung Pflicht." },
      { q: "Was zieht man an?", a: "Am strengsten sind die Hotels. Bei AMARA kommt man mit Flip-Flops, Badesachen, ärmellosem Shirt oder zerrissenen Jeans nicht hinein. Ouranos bittet darum, nicht in Strandkleidung zu kommen, gepflegte Shorts und Sandalen sind aber in Ordnung. Bei GlassHouse und Balza gilt smart casual." },
      { q: "Kann man Kinder mitbringen?", a: "Nicht überall. AMARA empfängt Gäste ab 16 Jahren, Napa View ist nur für Erwachsene, und bei Balza galt 2025 ein Mindestalter von 21. Neo's in Peyia bezeichnet sich als Ort auch für Familien." },
      { q: "Wann sollte man zum Sonnenuntergang da sein?", a: "Im Juni geht die Sonne kurz nach acht unter, Anfang Oktober gegen halb sieben, im Dezember vor fünf. Manche Bars öffnen erst um sieben, im Herbst kann man den Sonnenuntergang also verpassen. Die Öffnungszeiten stehen in der Tabelle." },
    ],
    howH: "Wie diese Seiten entstehen",
    how: [
      "Wir haben diese Bars nicht im Auftrag des Portals besucht und bewerten sie nicht. Jede Seite trägt zusammen, was auf der Website der Bar steht, was in der letzten Saison berichtet wurde und was Google Maps zeigt. Alle Quellen sind unten auf der jeweiligen Seite aufgeführt.",
      "Wir haben jede Bar im Dezember 2026 überprüft. Nicht aufgenommen haben wir Bars, die geschlossen wurden, und Lokale, bei denen wir nicht bestätigen konnten, dass es die Aussicht gibt oder dass die Bar Gäste von außerhalb des Hotels empfängt. Liegt eine Bar nicht auf einem Dach, steht das auf ihrer Seite.",
      "Die Liste umfasst die Gebiete unter Kontrolle der Republik Zypern.",
      "Die Fotos bleiben auf Instagram. Die Beiträge erscheinen auf der Seite erst nach einem Klick auf „Instagram-Posts ansehen“; bis dahin lädt die Seite nichts von Instagram.",
    ],
  },
  /** home page tile and block */
  portal: {
    d: (n: S) => `${n} Bars mit Aussicht: Stockwerk, Öffnungszeiten, Essen und was im Winter geöffnet hat.`,
    k: "Bars mit Aussicht",
    h: "Sonnenuntergang vom Dach",
    s: (_n: S) => "Bars mit Aussicht",
    p: (v: { n: S; winter: S }) => `${v.n} Bars über der Stadt, dem Meer und den Hügeln, davon ${v.winter} ganzjährig geöffnet. Überall steht dabei, in welchem Stock die Bar liegt, wann sie öffnet, was es zu essen gibt und was man anzieht.`,
    cta: "Alle Bars mit Aussicht",
    alt: "Das Meer am Hafen von Limassol nach Sonnenuntergang",
  },
  ui: {
    factsH: "Auf einen Blick",
    f: { floor: "Stock", hours: "Öffnungszeiten", season: "Saison", food: "Essen und Getränke", dress: "Dresscode und Alter", phone: "Telefon", address: "Adresse", hotel: "Hotel" },
    /** a: number of the floor, as the bar writes it */
    floor: (n: S) => `${n}. Stock`,
    daily: "täglich",
    slot: { drinks: "Getränke", dinner: "Abendessen", brunch: "Brunch", pool: "Pool", bar: "Bar" } as Record<S, S>,
    hoursFrom: { site: "von der Website der Bar", maps: "von Google Maps", summer26: "im Sommer 2026" } as Record<S, S>,
    askHours: "Keine Öffnungszeiten veröffentlicht, vorher anrufen",
    ground: "Nicht auf einem Dach",
    /** chips and the facts box */
    winter: { open: "Ganzjährig geöffnet", closed: "Im Winter geschlossen", ask: "Im Winter vorher anrufen" } as Record<S, S>,
    /** the short form in the table */
    winter1: { open: "Geöffnet", closed: "Geschlossen", ask: "Vorher anrufen" } as Record<S, S>,
    season: (m: S) => `Saison: ${m}`,
    checked: (d: S) => `Stand: ${d}. Die Öffnungszeiten ändern sich mit der Saison, also vorher anrufen.`,
    photosH: (n: S) => `${n} auf Instagram`,
    load: "Instagram-Posts ansehen",
    own: "Beitrag der Bar",
    guest: "Beitrag eines Gastes",
    frame: (by: S) => `Instagram-Beitrag von @${by}`,
    faqH: (n: S) => `${n}: Fragen`,
    sourcesH: "Quellen",
    sourcesNote: "Wir waren nicht selbst hier. Diese Seite ist aus den unten genannten Quellen zusammengestellt, in eigenen Worten.",
    kindSrc: {
      own: "eigene Seite der Bar oder des Hotels", official: "offizielle Quelle", map: "Karte", site: "Website", instagram: "Instagram-Beitrag",
      review: "Bewertung", guide: "Reiseführer", listing: "Verzeichniseintrag", news: "Zeitungsartikel",
    } as Record<S, S>,
    areas: { nicosia: "Nikosia", limassol: "Limassol", larnaca: "Larnaka", "ayia-napa": "Ayia Napa und Protaras", paphos: "Paphos" } as Record<S, S>,
    /** buttons of the filter and chips */
    tags: { winter: "Im Winter geöffnet", dinner: "Abendessen", sea: "Meerblick", pool: "Mit Pool", music: "DJs oder Livemusik", shisha: "Shisha" } as Record<S, S>,
    map: "In Google Maps öffnen",
    moreH: "Weitere Bars mit Aussicht",
    allCta: "Alle Bars mit Aussicht",
    weatherLink: (n: S) => `Wetter in ${n} nach Monaten`,
  },
} satisfies RoofDict;
