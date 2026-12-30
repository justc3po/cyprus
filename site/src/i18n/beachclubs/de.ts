// Beach clubs, German. Same keys and signatures as en.ts.
// As in ../beaches/de.ts and ../wineries/de.ts: neutral and impersonal (no "Sie"/"du"), "auf Zypern", "Paphos",
// "Larnaka", "die Lady's Mile"; prices as 3,50 €. A beach club is «Beachclub», a beach bar «Strandbar», a sunbed
// «Liege», a minimum spend «Mindestverzehr». Club, hotel and street names and Instagram handles stay in Latin script.
import type { ClubsDict, QA, S } from "./en";

const one = (s: S) => Number(s.replace(/\D/g, "")) === 1;

export const clubsDe = {
  nav: "Beachclubs",
  /** /beach-clubs/: every club by area, one table, how the pages are made, general questions */
  index: {
    h1: "Beachclubs auf Zypern",
    seoTitle: "Beachclubs auf Zypern: Liegenpreise, Pools und DJs",
    desc: "Beachclubs und Strandbars auf Zypern mit eigenen Liegen, nach Regionen: was eine Liege kostet, Pools, Musik, Essen, Buchung und was im Winter geöffnet hat.",
    lead: "Eine Seite pro Beachclub oder Strandbar mit eigenen Liegen, die auch Besucher von außen aufnimmt, von der Nissi Bay bis Latchi. Was eine Liege kostet und was der Preis enthält, ob es einen Pool oder einen DJ gibt, wie man bucht und wann die Saison endet, jeder Preis mit Datum.",
    areasH: "Regionen",
    marksH: "Auszeichnung",
    listH: "Beachclubs",
    count: (n: S) => `Beachclubs: ${n}`,
    tableH: "Alle Beachclubs im Vergleich",
    /** n: number of clubs in the table */
    tableNote: (n: S) => `Beachclubs und Strandbars: ${n}. Liegen: der letzte Preis, den wir gefunden haben, was man dafür bekommt und aus welchem Jahr er stammt; ein Strich bedeutet, dass wir keinen Preis gefunden haben. Ein Klick auf einen Namen öffnet die Seite.`,
    cols: { club: "Beachclub", place: "Lage", kind: "Art", beds: "Liegen", extras: "Was es gibt", booking: "Buchung", season: "Saison" },
    howH: "Wie diese Seiten entstehen",
    how: [
      "Wir haben diese Clubs nicht im Auftrag des Portals besucht und bewerten sie nicht. Jede Seite trägt zusammen, was der Club über sich selbst veröffentlicht, was in der lokalen Presse steht und was Gäste mit Datum berichten; alle Quellen sind unten auf der Seite aufgeführt.",
      "Aufgenommen wird, wer eigene Liegen hat, auch Besucher empfängt, die keine Hotelgäste sind, und in der Saison 2026 nachweislich in Betrieb war. Hotels, die einen Tag am Pool verkaufen, stehen im Bereich Day Pass im Hotel.",
      "Die Preise ändern sich jede Saison und sind unter der Woche und am Wochenende oft verschieden. Bei etwa einem Drittel der Clubs haben wir gar keinen Preis gefunden; dort sagen wir das, statt zu raten. Vor dem Besuch am besten anrufen oder schreiben, besonders im Juli und August.",
      "Die Fotos bleiben auf Instagram. Die Beiträge erscheinen auf der Seite erst nach einem Klick auf „Instagram-Posts ansehen“; bis dahin lädt die Seite nichts von Instagram.",
    ],
    faqH: "Beachclubs auf Zypern: Fragen",
    faq: [
      { q: "Was kostet ein Tag im Beachclub auf Zypern?", a: "Die Spanne ist groß. 2026 kosteten eine Liege oder zwei Liegen in einfachen Strandbars 3,50 bis 10 €, in einem Club mit vollem Service wie Antasia in Paphos 20 bis 30 € pro Person, im Riva Beachouse in Ayia Napa 50 bis 70 € für zwei und im Nammos in Limassol 50 € pro Person. Essen und Getränke kommen fast überall dazu." },
      { q: "Muss man eine Liege vorher buchen?", a: "In den Clubs von Ayia Napa und Limassol ist es im Juli und August ratsam, am Wochenende den ganzen Sommer über. Mehrere nehmen Buchungen online an und verlangen eine Anzahlung oder den vollen Preis. In kleinere Strandbars geht man meist einfach hin." },
      { q: "Gibt es auf Zypern kostenlose Liegen?", a: "In manchen Strandbars sind die Liegen für Gäste, die Essen oder Getränke bestellen, kostenlos, zum Beispiel in den beiden in Argaka bei Polis. An öffentlichen Stränden kann man immer kostenlos sein eigenes Handtuch ausbreiten, und für die Liegen der Gemeinden gelten amtliche Höchstpreise." },
      { q: "Welche Beachclubs haben im Winter geöffnet?", a: "Die meisten schließen zwischen November und März oder April. Mehrere in Larnaka und Limassol bleiben das ganze Jahr als Restaurant geöffnet, an warmen Tagen manchmal mit ein paar Liegen. Die Tabelle zeigt, was jeder Club zu seiner Saison angibt." },
      { q: "Kann man Kinder mitbringen?", a: "Meistens ja, und mehrere Clubs haben einen Spielbereich oder flaches Wasser vor der Tür. Einige reservieren einen Pool oder einen Barbereich für Erwachsene, und an Partytagen mit DJs ist es laut; deshalb am besten auf der Seite des Clubs und bei seinen Veranstaltungen für den Tag nachsehen." },
    ] as QA[],
  },
  /** home page tile and block */
  portal: {
    /** n: number of clubs */
    d: (n: S) => `Beachclubs und Strandbars: ${n}, mit Liegenpreisen, Pools, Musik und Saison.`,
    k: "Beachclubs",
    h: "Ein Platz am Meer",
    s: (n: S) => (one(n) ? "Beachclub mit eigener Seite" : "Beachclubs mit eigener Seite"),
    p: (v: { n: S; areas: S }) => `${v.n} ${one(v.n) ? "Beachclub oder Strandbar" : "Beachclubs und Strandbars"} in ${v.areas} ${one(v.areas) ? "Region" : "Regionen"}: was eine Liege kostet und was der Preis enthält, wo es einen Pool oder einen DJ gibt, wie man bucht und wer im Winter geöffnet bleibt.`,
    cta: "Alle Beachclubs",
    alt: "Strohschirme, Liegen und Palmen am Meer bei Paphos",
  },
  ui: {
    factsH: "Auf einen Blick",
    since: "Seit",
    place: "Strand",
    address: "Adresse",
    kind: "Art",
    hotel: "Hotel",
    beds: "Liegen",
    booking: "Buchung",
    hours: "Öffnungszeiten",
    season: "Saison",
    minAge: "Alter",
    /** n: minimum age */
    minAgeV: (n: S) => `Ab ${n} Jahren`,
    map: "In Google Maps öffnen",
    website: "Website",
    phone: "Telefon",
    checked: (d: S) => `Stand: ${d}. Öffnungszeiten und Preise ändern sich: vor dem Besuch am besten auf der Website oder dem Instagram-Konto des Clubs nachsehen oder dort anrufen.`,
    checkedNoIg: (d: S) => `Stand: ${d}. Öffnungszeiten und Preise ändern sich: vor dem Besuch am besten im Club anrufen.`,
    photosH: (n: S) => `${n} auf Instagram`,
    own: "Beitrag des Clubs",
    guest: "Beitrag eines Besuchers",
    load: "Instagram-Posts ansehen",
    frame: (by: S) => `Instagram-Beitrag von @${by}`,
    faqH: (n: S) => `${n}: Fragen`,
    sourcesH: "Quellen",
    sourcesNote: "Wir waren nicht selbst hier. Diese Seite ist aus den unten genannten Quellen zusammengestellt, in eigenen Worten.",
    kindSrc: {
      own: "Website oder Seiten des Clubs", official: "offizielle Quelle", map: "Karte", site: "Website", instagram: "Instagram-Beitrag",
      review: "Bewertung", guide: "Reiseführer", listing: "Verzeichniseintrag", news: "Zeitungsartikel",
    } as Record<S, S>,
    /** short labels for the table and the cards */
    kinds: { "beach-club": "Beachclub", "beach-bar": "Strandbar" } as Record<S, S>,
    feature: { cabanas: "Cabanas", pool: "Pool", dj: "DJs", events: "Veranstaltungen", watersports: "Wassersport", kids: "Für Kinder", parking: "Parkplatz" } as Record<S, S>,
    /** what a published price buys; p: the price ("€30" or "€50 – €70") */
    per: {
      bed: (p: S) => `${p} pro Liege`, two: (p: S) => `${p} für zwei`, set: (p: S) => `${p} pro Set`,
      person: (p: S) => `${p} pro Person`, group: (p: S) => `${p} für 2–4 Personen`,
    },
    bedFree: "Kostenlos für Gäste, die bestellen",
    /** chip on a card; p: the price with its unit */
    bedChip: (p: S) => `Liegen: ${p}`,
    bookings: { required: "Erforderlich", advised: "Empfohlen", "walk-in": "Ohne Anmeldung", unknown: "Vorher fragen" } as Record<S, S>,
    allYear: "Ganzjährig geöffnet",
    seasonal: "Im Winter geschlossen",
    weatherLink: (n: S) => `Wetter in ${n} nach Monaten`,
    rentLink: (n: S) => `Mietwagen in ${n}`,
    /** link from a club's page to our page about the beach it stands on; n: beach name */
    beachLink: (n: S) => `Der Strand: ${n}`,
    /** link to our restaurant page of the same place; n: its name */
    foodPageLink: (n: S) => `${n} als Restaurant`,
    /** link from our restaurant page to the club page of the same place; n: its name */
    clubPageLink: (n: S) => `${n}: Liegen und Beachclub`,
  },
} satisfies ClubsDict;
