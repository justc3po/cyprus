// Wineries, German. Same keys and signatures as en.ts.
// As in ../spa/de.ts and ../hikes/de.ts: neutral and impersonal (no "Sie"/"du"), "auf Zypern", "Paphos", "Larnaka",
// "Nikosia", "Troodos-Gebirge", "Weindörfer von Limassol"; numbers as 1.200 m, prices as 15 €. A winery is «Weingut»,
// a tasting «Verkostung», a grape variety «Rebsorte». Winery names, village names, grape names (Xynisteri,
// Maratheftiko…), "Commandaria", Instagram handles and street names stay in Latin script.
import type { QA, S, WineriesDict } from "./en";

const one = (s: S) => Number(s.replace(/\D/g, "")) === 1;

export const wineriesDe = {
  nav: "Weingüter",
  /** /wineries/: wine areas, every winery in one table, how the pages are made, general questions */
  index: {
    h1: "Weingüter auf Zypern",
    seoTitle: "Weingüter auf Zypern: Verkostungen, Führungen, Weindörfer",
    desc: "Weingüter auf Zypern mit Besuchsangebot, nach Weinregionen: Verkostungen und Führungen, Buchung, Zeiten und Preise mit Datum, Rebsorten, Anfahrt.",
    lead: "Eine Seite pro Weingut, das Besucher empfängt, nach Weinregionen geordnet: die Weindörfer oberhalb von Limassol, die Hügel von Pitsilia im Troodos-Gebirge, das Hochland von Paphos und die Hügel um Larnaka. Was ein Besuch umfasst, ob man buchen muss, Öffnungszeiten und Verkostungspreise, wie sie veröffentlicht sind, und die heimischen Rebsorten, mit denen jedes Weingut arbeitet.",
    areasH: "Weinregionen",
    listH: "Weingüter",
    count: (n: S) => `Weingüter: ${n}`,
    tableH: "Alle Weingüter im Vergleich",
    /** n: number of wineries in the table */
    tableNote: (n: S) => `${n} ${one(n) ? "Weingut" : "Weingüter"}. Preis: das Niveau einer Standardverkostung, wo das Weingut es veröffentlicht (€ unter 10 €, €€ 10–25 €, €€€ über 25 €). Ein Klick auf ein Weingut öffnet seine Seite.`,
    cols: { winery: "Weingut", village: "Dorf", visits: "Besuch", booking: "Buchung", price: "Verkostung", season: "Saison" },
    howH: "Wie diese Seiten entstehen",
    how: [
      "Wir haben diese Weingüter nicht im Auftrag des Portals besucht und bewerten ihre Weine nicht. Jede Seite trägt zusammen, was das Weingut über sich selbst veröffentlicht, was in den offiziellen Weinstraßen, in Verzeichnissen und in der Weinpresse steht; alle Quellen sind unten auf der Seite aufgeführt.",
      "Öffnungszeiten und Preise ändern sich, und viele kleine Weingüter öffnen nur nach Vereinbarung. Jede Zeit und jeder Preis auf diesen Seiten trägt das Datum der Quelle; vor der Fahrt am besten beim Weingut anrufen oder ihm schreiben.",
      "Der Google-Maps-Button öffnet den Standort des Weinguts selbst, wo eine Karte oder das Weingut ihn angibt, und sonst eine Suche nach Name und Dorf.",
      "Die Fotos bleiben auf Instagram. Die Beiträge erscheinen auf der Seite erst nach einem Klick auf „Instagram-Posts ansehen“; bis dahin lädt die Seite nichts von Instagram.",
    ],
    faqH: "Weingüter auf Zypern: Fragen",
    faq: [
      { q: "Muss man einen Besuch auf einem Weingut buchen?", a: "Viele Weingüter auf Zypern sind kleine Familienbetriebe: Manche haben feste Zeiten für Verkostungen, andere öffnen nur nach Vereinbarung. Die Tabelle zeigt, was jedes Weingut angibt; am besten vorher schreiben oder anrufen, besonders als Gruppe, am Wochenende und an Feiertagen." },
      { q: "Welche Rebsorten sind auf Zypern heimisch?", a: "Xynisteri ist die wichtigste weiße Rebsorte der Insel und Mavro ihre traditionelle rote. Maratheftiko, Giannoudi, Promara und Spourtiko sind weitere heimische Sorten, die kleine Weingüter wiederbelebt haben; jede Weingutseite nennt die Rebsorten, die ihre Quellen erwähnen." },
      { q: "Was ist Commandaria?", a: "Commandaria ist ein Süßwein aus sonnengetrockneten Xynisteri- und Mavro-Trauben, der in einer geschützten Gruppe von Dörfern an den Südhängen des Troodos-Gebirges nördlich von Limassol entsteht. Er gilt oft als einer der ältesten Weine mit eigenem Namen, die noch heute gemacht werden." },
      { q: "Was sind die Weinstraßen auf Zypern?", a: "Cyprus Tourism hat mehrere Weinstraßen durch die Weindörfer ausgeschildert, mit Straßenschildern und einer Liste der Weingüter an jeder Route. Die Regionen auf dieser Seite folgen derselben Weinlandschaft." },
      { q: "Kann man nach einer Verkostung noch Auto fahren?", a: "Den Tag so planen, dass der Fahrer nichts trinkt: einen Fahrer bestimmen oder für einen Tag mit Verkostungen ein Taxi oder eine Tour buchen. Die Bergstraßen zu den Weindörfern sind eng und kurvenreich." },
    ] as QA[],
  },
  /** home page tile and block */
  portal: {
    /** n: number of wineries */
    d: (n: S) => `${n} ${one(n) ? "Weingut" : "Weingüter"} mit Besuchsangebot: Verkostungen, Führungen, Buchung und heimische Rebsorten.`,
    k: "Weingüter",
    h: "Verkostungen in den Weindörfern",
    s: (n: S) => (one(n) ? "Weingut mit eigener Seite" : "Weingüter mit eigener Seite"),
    p: (v: { n: S; areas: S }) => `${v.n} ${one(v.n) ? "Weingut" : "Weingüter"} in ${v.areas} ${one(v.areas) ? "Weinregion" : "Weinregionen"}, die Besucher empfangen: was eine Verkostung oder Führung umfasst, ob man buchen muss, Öffnungszeiten und Preise mit Datum und die heimischen Rebsorten, die dort wachsen.`,
    cta: "Alle Weingüter",
    alt: "Reihen junger Reben unter einem grünen Hang beim Weingut Zenon auf Zypern",
  },
  ui: {
    factsH: "Auf einen Blick",
    since: "Seit",
    village: "Dorf",
    address: "Adresse",
    visits: "Besuch",
    booking: "Buchung",
    hours: "Öffnungszeiten",
    price: "Verkostung",
    season: "Saison",
    grapes: "Rebsorten",
    map: "In Google Maps öffnen",
    website: "Website",
    phone: "Telefon",
    checked: (d: S) => `Stand: ${d}. Öffnungszeiten und Preise ändern sich: vor dem Besuch am besten auf der Website oder dem Instagram-Konto des Weinguts nachsehen oder dort anrufen.`,
    checkedNoIg: (d: S) => `Stand: ${d}. Öffnungszeiten und Preise ändern sich: vor dem Besuch am besten beim Weingut anrufen.`,
    photosH: (n: S) => `${n} auf Instagram`,
    own: "Beitrag des Weinguts",
    guest: "Beitrag eines Besuchers",
    load: "Instagram-Posts ansehen",
    frame: (by: S) => `Instagram-Beitrag von @${by}`,
    faqH: (n: S) => `${n}: Fragen`,
    sourcesH: "Quellen",
    sourcesNote: "Wir waren nicht selbst hier. Diese Seite ist aus den unten genannten Quellen zusammengestellt, in eigenen Worten.",
    kindSrc: {
      own: "Website oder Seiten des Weinguts", official: "offizielle Quelle", map: "Karte", site: "Website", instagram: "Instagram-Beitrag",
      review: "Bewertung", guide: "Reiseführer", listing: "Verzeichniseintrag", news: "Zeitungsartikel",
    } as Record<S, S>,
    /** short labels for the table and the cards */
    visit: { tastings: "Verkostungen", tours: "Führungen", shop: "Weinverkauf", food: "Essen", events: "Veranstaltungen", stay: "Zimmer" } as Record<S, S>,
    bookings: { required: "Erforderlich", advised: "Empfohlen", "walk-in": "Ohne Anmeldung", unknown: "Vorher fragen" } as Record<S, S>,
    /** chip on a card for the booking rule ("unknown" shows no chip) */
    bookingChip: { required: "Buchung erforderlich", advised: "Buchung empfohlen", "walk-in": "Ohne Anmeldung willkommen" } as Record<S, S>,
    allYear: "Ganzjährig geöffnet",
    seasonal: "Im Winter geschlossen",
    weatherLink: (n: S) => `Wetter in ${n} nach Monaten`,
    rentLink: (n: S) => `Mietwagen in ${n}`,
    foodLink: (n: S) => `Restaurants in ${n}`,
  },
} satisfies WineriesDict;
