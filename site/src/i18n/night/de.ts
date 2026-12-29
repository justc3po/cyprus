// Clubs and parties, German: keys and signatures as in en.ts. Neutral and impersonal (no "Sie"/"du"), "auf Zypern", "Larnaka", "Nikosia"; «Line-up», «Open-Air», «Afterparty», «Bootsparty», «Schaumparty», «Dresscode»; hours in running text carry «Uhr».
import type { NightDict, S, QA } from "./en";

export const nightDe = {
  nav: "Clubs und Partys",
  /** /nightclubs/: every place with filters, short tips, a table, general questions */
  index: {
    h1: "Nachtclubs und Partylocations auf Zypern",
    seoTitle: "Nachtclubs auf Zypern: Ayia Napa, Limassol und mehr",
    desc: (n: S) => `${n} Nachtclubs, DJ-Bars und Open-Air-Locations auf Zypern: welche Musik läuft, an welchen Abenden, was der Eintritt kostet und wer im Winter offen hat.`,
    lead: (n: S) => `Der Clubplatz von Ayia Napa im Sommer, Techno in einer Bar in Limassol, eine Strandparty bei Sonnenuntergang. Hier stehen ${n} Clubs und Partylocations. Bei jedem Ort steht dabei, welche Musik läuft, an welchen Abenden geöffnet ist, wie man hineinkommt und ob er im Winter offen hat.`,
    pickH: "Welcher Ort wofür",
    /** `to`: slugs of the places the line links to, or "<kind>:<path>" for another page of ours */
    picks: [
      { t: "Der Platz von Ayia Napa im Sommer", p: "Rund um den Platz stehen Clubs und Tanzbars dicht an dicht, von April bis Oktober: der Castle Club mit mehreren Floors, Black n White für Hip-Hop und RnB, das Open-Air-Lokal Encore und Pirates Inn. Die meisten kommen erst nach Mitternacht richtig in Fahrt.", to: ["castle-club", "black-n-white-ayia-napa", "encore-ayia-napa", "pirates-inn-ayia-napa"] },
      { t: "House und Techno in der Stadt, das ganze Jahr", p: "Kleine Bars mit DJs in der Altstadt von Limassol und ein Techno-Club in Nikosia. Sie haben auch im Winter geöffnet, an vielen Wochenenden mit Gast-DJs aus dem Ausland.", to: ["mason-limassol", "dusty-munky", "sousami-limassol", "maze-limassol", "sllip-nicosia"] },
      { t: "Große Namen und Festivals", p: "Die alte Kellerei ETKO in Limassol veranstaltet im Winter DJ-Nächte in ihrem Hangar und im Frühjahr und Herbst Open-Air-Festivals.", to: ["etko-limassol"] },
      { t: "Tanzen am Tag, am Strand", p: "Sonntagspartys im Guaba in Limassol, Schaumpartys am Nachmittag in der Nissi Bay, Sunset-House im Tulum bei Protaras und Open-Air-Techno-Tage am Sandy Beach in Lempa.", to: ["guaba-limassol", "nissi-bay-beach-bar", "tulum-beach-bar", "sandy-beach-lempa"] },
      { t: "Raves unter freiem Himmel", p: "Sacred Garden bei Pyrgos veranstaltet das ganze Jahr über Raves mit Psytrance und Techno, manche mit Camping. Unser Ratgeber zum Partyjahr nennt die Reihen, die von Ort zu Ort ziehen.", to: ["sacred-garden"] },
    ] as { t: S; p: S; to: S[] }[],
    filterH: "Orte anzeigen",
    count: (n: S) => `Orte: ${n}`,
    all: "Alle",
    areaLabel: "Region",
    tagLabel: "Musik und Saison",
    none: "Orte dieser Art gibt es hier noch nicht.",
    tableH: "Die Orte im Vergleich",
    tableNote: "Abende und Öffnungszeiten stammen von den Websites der Lokale, von Google Maps oder aus Verzeichnissen, geprüft im Dezember 2026. Clubs ändern ihre Abende mit der Saison und dem Event, also vor dem Besuch auf Instagram nachsehen. Ein Klick auf einen Namen öffnet die Seite.",
    cols: { name: "Lokal", town: "Ort", kind: "Art", season: "Saison", hours: "Abende und Zeiten", music: "Musik" },
    faqH: "Nachtclubs auf Zypern: Fragen",
    faq: [
      { q: "Wann ist auf Zypern Partysaison?", a: "Ayia Napa und die Strandclubs haben von April oder Mai bis Oktober geöffnet. Im Winter ziehen die Partys in die Clubs von Limassol und Nikosia, und die Saison der großen DJ-Nächte bei ETKO geht von November bis Februar." },
      { q: "Wo kann man im Winter ausgehen?", a: "In Limassol und Nikosia: Mason, Dusty Munky, Sousami, Maze, TZAR, S//IP und der Hangar bei ETKO. In Ayia Napa öffnen Black n White und Encore am Wochenende. Im Filter \u201eIm Winter geöffnet\u201c anklicken." },
      { q: "Was kostet der Eintritt?", a: "Bars mit DJs sind oft kostenlos. Für Abende mit Gast-DJs verkauften die Seiten, die wir gelesen haben, 2026 Tickets für etwa 10 bis 30 \u20ac, für Festivals mehr. Auf jeder Seite stehen die gefundenen Preise mit Jahr." },
      { q: "Wie alt muss man sein?", a: "Die meisten Events sind ab 18, The Castle Club ist ab 20. Einen Lichtbildausweis mitnehmen." },
      { q: "Sind hier auch Clubs im Norden Zyperns aufgeführt?", a: "Nein. Die Liste umfasst die Gebiete unter Kontrolle der Republik Zypern." },
    ] as QA[],
    howH: "Wie diese Seiten entstehen",
    how: [
      "Wir haben diese Orte nicht im Auftrag des Portals besucht und bewerten sie nicht. Jede Seite trägt zusammen, was auf der Website des Lokals, auf Ticketseiten und in Nachrichten steht und was Google Maps zeigt. Alle Quellen sind unten auf der jeweiligen Seite aufgeführt.",
      "Wir nehmen Nachtclubs auf, Bars mit DJs für elektronische Musik, Open-Air-Locations und Strandclubs, die für ihre Partys bekannt sind. Bars ohne Tanzfläche stehen in unseren anderen Bar-Rubriken. Stripclubs und Cabarets führen wir nicht.",
      "Wir haben jeden Ort im Dezember 2026 überprüft und geschlossene Lokale weggelassen. Die Liste umfasst die Gebiete unter Kontrolle der Republik Zypern.",
      "Die Fotos bleiben auf Instagram. Die Beiträge erscheinen auf einer Seite erst nach einem Klick auf „Instagram-Posts ansehen“; bis dahin lädt die Seite nichts von Instagram.",
    ],
  },
  /** home page tile and block */
  portal: {
    d: (n: S) => `${n} Nachtclubs und Partylocations: Musik, Abende, Eintritt und die Sommersaison.`,
    k: "Clubs und Partys",
    h: "Wo man tanzt",
    s: (_n: S) => "Clubs und Partylocations",
    p: (v: { n: S; year: S }) => `${v.n} Nachtclubs, Bars für elektronische Musik und Open-Air-Locations, ${v.year} davon ganzjährig geöffnet. Bei jedem Ort steht dabei, welche Musik läuft, an welchen Abenden geöffnet ist und wie man hineinkommt.`,
    cta: "Alle Clubs und Partys",
    alt: "Eine hell erleuchtete Bar bei Nacht in Ayia Napa",
  },
  ui: {
    factsH: "Auf einen Blick",
    f: { kind: "Art", music: "Musik", entry: "Eintritt", door: "Alter und Dresscode", hours: "Abende und Zeiten", season: "Saison", phone: "Telefon", address: "Adresse" },
    kind: { club: "Nachtclub", electronic: "Bar für elektronische Musik", openair: "Open-Air-Location", beach: "Strandclub mit Partys", live: "Club mit Livemusik" } as Record<S, S>,
    daily: "täglich",
    hoursFrom: { site: "von der Website des Lokals", maps: "von Google Maps", listing: "aus Verzeichnissen, Dezember 2026" } as Record<S, S>,
    askHours: "Keine Zeiten veröffentlicht, auf Instagram nachsehen",
    /** chips and the facts box */
    season: { year: "Ganzjährig geöffnet", summer: "Nur in der Sommersaison", ask: "Saison: vorher nachfragen" } as Record<S, S>,
    season1: { year: "Ganzjährig", summer: "Sommer", ask: "Vorher nachfragen" } as Record<S, S>,
    yes: "Ja",
    checked: (d: S) => `Stand: ${d}. Abende und Line-ups ändern sich mit der Saison, also vor dem Besuch auf Instagram nachsehen.`,
    photosH: (n: S) => `${n} auf Instagram`,
    load: "Instagram-Posts ansehen",
    own: "Beitrag des Lokals",
    guest: "Beitrag eines Gastes",
    frame: (by: S) => `Instagram-Beitrag von @${by}`,
    faqH: (n: S) => `${n}: Fragen`,
    sourcesH: "Quellen",
    sourcesNote: "Wir waren nicht selbst hier. Diese Seite ist aus den unten genannten Quellen zusammengestellt, in eigenen Worten.",
    kindSrc: {
      own: "eigene Seite des Lokals", official: "offizielle Quelle", map: "Karte", site: "Website", instagram: "Instagram-Beitrag",
      review: "Bewertung", guide: "Reiseführer", listing: "Verzeichniseintrag", news: "Zeitungsartikel",
    } as Record<S, S>,
    areas: { "ayia-napa": "Ayia Napa und Protaras", limassol: "Limassol", nicosia: "Nikosia", larnaca: "Larnaka", paphos: "Paphos" } as Record<S, S>,
    /** buttons of the filter and chips */
    tags: { year: "Im Winter geöffnet" } as Record<S, S>,
    music: { house: "House", techno: "Techno", rnb: "Hip-Hop und RnB", commercial: "Pop und Dance-Hits", greek: "Griechische Musik", live: "Livebands" } as Record<S, S>,
    map: "In Google Maps öffnen",
    moreH: "Weitere Clubs und Partylocations",
    allCta: "Alle Clubs und Partys",
    weatherLink: (n: S) => `Wetter in ${n} nach Monaten`,
  },
} satisfies NightDict;
