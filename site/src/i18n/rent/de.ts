// Car rental section, German. Same keys and signatures as ./en.ts. Tone and terms follow ../de.ts: neutral and
// impersonal (no "Sie"/"du": "man", passive, infinitives), "auf Zypern", "Nikosia", "Larnaka", "Troodos-Gebirge".
// SEO terms: "Mietwagen" for the car, "Autovermietung"/"Vermieter" for the company. Prices in prose as "ab 12,59 €".
// `place` in the ui functions can be a town ("Larnaka"), the country ("Zypern") or an airport ("Flughafen Larnaka"),
// so `at()` picks the preposition: "in Larnaka", "auf Zypern", "am Flughafen Larnaka".
import type { RentDict, St, S, QA, Mt, Dp } from "./en";

const MN = ["Januar", "Februar", "März", "April", "Mai", "Juni", "Juli", "August", "September", "Oktober", "November", "Dezember"];
const inM = (m: number) => `im ${MN[m]}`;
const at = (p: S) => (p === "Zypern" ? "auf Zypern" : p.startsWith("Flughafen ") ? `am ${p}` : `in ${p}`);

export const rentDe = {
  nav: "Mietwagen",
  look: {
    navHub: "Mietwagen",
    short: { "no-deposit": "Ohne Kaution", "no-credit-card": "Ohne Kreditkarte", automatic: "Automatik" } as Record<string, S>,
    k: { towns: "Orte", steps: "So funktioniert's", numbers: "In Zahlen", prices: "Preise", month: "Nach Monaten", supply: "Verfügbarkeit", terms: "Bedingungen", docs: "Dokumente", weather: "Wetter", faq: "Fragen", rules: "Regeln" },
    carsMonthH: (place: S) => `Wie viele Mietwagen ${at(place)} je Monat verfügbar sind`,
    carsMonthNote: "Autos in der Suche bei 7 Tagen Miete ab dem 15. jedes Monats. Weniger Autos weit im Voraus heißt: Die Vermieter haben diese Termine noch nicht freigegeben.",
    about: "Ein Zypern-Ratgeber: Wetter nach Ort und Monat und Mietwagen mit aktuellen Preisen lokaler Vermieter über Localrent.",
  },
  crumb: "Mietwagen",
  /** HTML fragment added to the privacy page. */
  privacy: `<h2>Mietwagensuche</h2>
<p>Die Mietwagenseiten binden die Suche von <a href="https://www.localrent.com/" rel="noopener">Localrent</a> ein, die von den Servern von Localrent geladen wird. Bei der Nutzung sieht Localrent die IP-Adresse und kann Daten im Browser speichern; Buchungen kommen mit Localrent zu dessen eigenen Bedingungen und Datenschutzbestimmungen zustande. Die übrigen Seiten dieser Website laden die Suche nicht. Auch die Fahrzeugfotos auf diesen Seiten werden von Localrent geladen.</p>`,

  /* ---------- shared blocks ---------- */
  ui: {
    /** H1 of a town page */
    cityH1: (n: S) => `Mietwagen in ${n}`,
    widgetH: "Suchen und buchen",
    widgetNote: "Aktuelle Preise und Verfügbarkeit von Localrent, wo lokale zyprische Autovermietungen ihre Fahrzeuge anbieten. Bei der Buchung werden 15–20 % online bezahlt, der Rest bei der Abholung.",
    fleetH: (place: S) => `Die günstigsten Mietwagen ${at(place)}`,
    fleetNote: (date: S, days: number) => `Beispiele aus einer Suche für ${days} Tage ab dem ${date}. Die Suche oben zeigt immer die heutigen Preise.`,
    perDay: "pro Tag", from: "ab",
    seats: (n: number) => `${n} Sitze`, auto: "Automatik", manual: "Schaltgetriebe",
    deposit: (v: S) => `Kaution ${v} €`, noDeposit: "Ohne Kaution", noCard: "Ohne Kreditkarte", freeCancel: "Kostenlose Stornierung", delivery: "Kostenlose Zustellung",
    toSearch: "Termine prüfen",
    statsH: (place: S) => `Mietwagen ${at(place)} in Zahlen`,
    stats: { cars: "Autos in der Suche", from: "günstigster Tagespreis", noDeposit: "ohne Kaution", noCard: "ohne Kreditkarte", automatic: "mit Automatik", freeCancel: "kostenlos stornierbar" },
    classesH: "Preise nach Fahrzeugklasse",
    classes: { compact: "Kleinwagen", family: "Mittelklasse", suv: "SUV", premium: "Premium", minivan: "Van", cabriolet: "Cabrio" },
    classCols: ["Klasse", "Autos", "Ab, € pro Tag"],
    classCap: (place: S) => `${place}: Zahl der Mietwagen und günstigster Tagespreis nach Fahrzeugklasse`,
    monthsH: (place: S) => `Mietwagenpreise ${at(place)} nach Monaten`,
    monthsNote: "Günstigster Tagespreis und Zahl der Autos bei 7 Tagen Miete ab dem 15. jedes Monats. Ein Strich bedeutet, dass noch zu wenige Vermieter Preise so weit im Voraus veröffentlicht haben.",
    monthCols: ["Monat", "Autos", "Ab, € pro Tag"],
    monthCap: (place: S) => `${place}: günstigster Mietwagenpreis pro Tag und Zahl der Autos nach Monaten`,
    weatherH: (place: S) => `Wetter in ${place}`,
    weatherLink: (place: S) => `Wetter in ${place} nach Monaten`,
    bestLink: "Beste Reisezeit für Zypern",
    citiesH: "Mietwagen nach Ort",
    airportsH: "Flughäfen",
    moreH: "Beliebte Suchen",
    guidesH: "Vor der Fahrt",
    termsH: "Mietbedingungen auf Zypern",
    docsH: "Was man bei der Abholung braucht",
    stepsH: "So funktioniert die Buchung",
    rulesH: "Autofahren auf Zypern: das Wichtigste",
    faqTitle: (place: S) => `Mietwagen ${at(place)}: häufige Fragen`,
    source: (date: S) => `Fahrzeugdaten: Localrent-Suche vom ${date}. Die Preise ändern sich täglich; die Suche auf dieser Seite zeigt die aktuellen.`,
    rentNear: (place: S) => `Mietwagen in der Nähe von ${place}`,
    rentFrom: (town: S, from: S) => `${town}: Autos ab ${from} € pro Tag`,
    /** The sample under every numbers block. `count` only for the whole island (largest single town search). */
    sample: (o: { date: S; pickup: S; days: number; offers: S; where: S; count?: S }) => `Localrent-Suche vom ${o.date} für ${o.days} Tage Miete ab dem ${o.pickup}: ${o.offers} Angebote ${at(o.where)}. Die Prozentwerte sind Anteile an diesen Angeboten.${o.count ? ` Die Zahl der Autos ist die der größten einzelnen Ortssuche (${o.count}), weil dieselben Autos in mehreren Orten angeboten werden.` : ""}`,
    methodLink: "So entstehen diese Zahlen",
    dataLink: "Zahlen herunterladen (CSV)",
    compareH: "Orte auf Zypern im Vergleich",
    compareNote: "Jeder Ort ist eine eigene Suche. Die Vermieter liefern auf der ganzen Insel aus, daher kann dasselbe Auto in mehreren Orten auftauchen.",
    compareSort: { cars: "Sortiert nach Zahl der Autos.", noDeposit: "Sortiert nach dem Anteil der Autos ohne Kaution.", noCard: "Sortiert nach dem Anteil der Autos ohne Kreditkarte.", automatic: "Sortiert nach dem Anteil der Autos mit Automatik." } as Record<string, S>,
    compareCols: ["Ort", "Autos", "Ab, € pro Tag", "Typisch, € pro Tag", "Kaution, Hälfte der Autos", "Ohne Kaution", "Ohne Kreditkarte", "Automatik", "Kostenlose Stornierung"],
    compareCap: (date: S) => `Mietwagen auf Zypern nach Ort: Autos in der Suche, günstigster und typischer Tagespreis (Median), die Kaution, die die Hälfte der Autos nicht überschreitet, und Anteil der Autos mit der jeweiligen Bedingung. Localrent-Suche vom ${date}.`,
    deepH: (place: S) => `Was ein Mietwagen ${at(place)} wirklich kostet`,
    /** One paragraph an answer engine can quote. Leave out every clause whose value is null. */
    deep: (o: Dp) => [
      `Der günstigste Mietwagen ${at(o.place)} kostet ${o.from} pro Tag, das typische Angebot (Median) aber ${o.median} pro Tag${o.p25 && o.p75 ? `; die Hälfte aller Angebote liegt zwischen ${o.p25} und ${o.p75}` : ""}.`,
      o.under30 && `${o.under30} der Angebote kosten höchstens ${o.thirty} pro Tag.`,
      o.depositHalf && `Bei der Hälfte der Autos beträgt die Kaution höchstens ${o.depositHalf}${o.noDeposit ? `; ${o.noDeposit} kommen ganz ohne Kaution aus` : ""}.`,
      o.yearHalf && `Die Hälfte der Autos ist Baujahr ${o.yearHalf} oder jünger.`,
      o.automatic && o.manual && `Ein typischer Automatikwagen kostet ${o.automatic} pro Tag, ein typischer Schaltwagen ${o.manual}.`,
      o.august && `Für eine Woche Mitte August liegt der typische Preis bei ${o.august} pro Tag${o.ratio ? ` (×${o.ratio})` : ""}.`,
      o.full && `Bei ${o.full} der Angebote ist eine Vollkaskoversicherung im Preis enthalten.`,
      o.other && o.otherName && (o.airport ? `In ${o.otherName} selbst liegt der typische Preis bei ${o.other}.` : `Am ${o.otherName} liegt der typische Preis bei ${o.other}.`),
    ].filter(Boolean).join(" "),
    deepCards: { median: "typischer Tagespreis", middle: "mittlere Hälfte der Angebote", deposit: "Kaution, Hälfte der Autos", year: "Hälfte der Autos: Baujahr", august: "typisch im August", manual: "Schaltwagen, typisch" },
    deepNote: "Typisch = Median: Die Hälfte der Angebote kostet weniger, die andere Hälfte mehr. Dieselbe Suche wie oben.",
    atMost: (v: S) => `bis ${v}`,
    orNewer: (y: S) => `${y} oder jünger`,
  },
  /** Country-wide rental terms (Localrent terms for Cyprus). */
  terms: [
    "Auf Zypern herrscht Linksverkehr; Mietwagen haben das Lenkrad rechts.",
    "Die Mindestmietdauer beträgt 24 Stunden; ein angefangener Tag wird als voller Tag berechnet.",
    "Tankregelung: Das Auto wird mit demselben Tankstand zurückgegeben wie bei der Abholung.",
    "Die Standardversicherung deckt keine Schäden an Rädern, Unterboden, Windschutzscheibe und Innenraum.",
    "Nach einem Unfall sofort die Autovermietung anrufen und einen Polizeibericht aufnehmen lassen, sonst erlischt der Versicherungsschutz.",
    "Mietwagen dürfen nur auf asphaltierten Straßen fahren. Unbefestigte Straßen sind verboten, darunter die Akamas-Halbinsel, die Avakas-Schlucht, die Lara-Bucht, die Blaue Lagune, die Adonis-Bäder und die Pisten im Nationalpark Kap Greko.",
    "Mit dem Mietwagen nach Nordzypern zu fahren ist nicht erlaubt.",
    "Bußgelder, Parkgebühren und Kraftstoff zahlt der Fahrer.",
  ],
  docs: [
    "Ein gültiger nationaler Führerschein mit Angaben in lateinischer Schrift, gültig bis zum Ende der Miete. Kopien und digitale Führerscheine werden nicht akzeptiert.",
    "Ein Internationaler Führerschein, wenn der nationale Führerschein nur im Ausstellungsland gilt.",
    "Eine physische Kreditkarte auf den Namen des Hauptfahrers, falls das gebuchte Auto eine verlangt; manche Vermieter akzeptieren eine Debitkarte oder eine Kaution in bar, wie im Angebot angegeben.",
    "Mindestalter und nötige Fahrpraxis gelten je Auto und stehen in jedem Angebot.",
  ],
  steps: [
    "Termine und Abholort wählen: Flughafen, Mietstation oder Zustellung ans Hotel.",
    "Autos nach Gesamtpreis, Kaution und Versicherung vergleichen und danach, ob eine Kreditkarte nötig ist.",
    "Online buchen und 15–20 % des Preises bezahlen; den Rest erhält die Autovermietung bei der Abholung.",
    "Kostenlose Stornierung bis 7 Tage vor der Abholung (30 Tage bei Luxusautos und Cabrios) oder mit der Option „kostenlose Stornierung“ bis 24 Stunden vorher.",
  ],
  rules: [
    "Links fahren. Kreisverkehre werden im Uhrzeigersinn befahren, und wer schon im Kreisverkehr ist, hat Vorfahrt.",
    "Tempolimits: 100 km/h auf Autobahnen (mindestens 65), 80 km/h auf anderen Straßen, 50 km/h innerorts, sofern Schilder nichts anderes anzeigen. Blitzer sind häufig.",
    "Gurtpflicht vorne und hinten; kleine Kinder brauchen einen Kindersitz. Telefonieren am Steuer ist nur mit Freisprecheinrichtung erlaubt.",
    "Die Promillegrenzen sind streng, und Verkehrskontrollen gibt es häufig.",
    "Verkehrsschilder sind auf Griechisch und Englisch. Mietwagen haben rote Kennzeichen.",
    "Viele Tankstellen stellen nachts und sonntags auf Automaten für Karte und Bargeld um.",
  ],

  /* ---------- pages ---------- */
  hub: {
    seoTitle: "Mietwagen auf Zypern: Preise nach Ort und Monat",
    h1: "Mietwagen auf Zypern",
    desc: (o: St) => `Mietwagen auf Zypern ab ${o.from} € pro Tag: ${o.count} Autos lokaler Vermieter, Abholung am Flughafen Larnaka und Paphos, ohne Kaution, mit Automatik, Preise nach Monat.`,
    lead: (o: St) => `${o.count} Autos lokaler Autovermietungen auf ganz Zypern, ab ${o.from} € pro Tag. Abholung am Flughafen Larnaka oder Paphos, an einer Mietstation oder mit Zustellung ans Hotel.`,
    body: `
<h2>Warum ein Mietwagen auf Zypern</h2>
<p>Busse verbinden die größeren Städte, doch Strände, Bergdörfer und Ausgrabungsstätten erreicht man mit dem eigenen Auto viel leichter. Autobahnen verbinden Paphos, Limassol, Larnaka, Nikosia und Ayia Napa, sodass der ganze Süden der Insel innerhalb von zwei Autostunden liegt; das Troodos-Gebirge ist von Limassol weniger als eine Stunde entfernt.</p>
<h2>Wo man das Auto abholt</h2>
<p>Die meisten Urlauber holen den Wagen am Flughafen ab: Larnaka (LCA) liegt günstig für den Osten und Nikosia, Paphos (PFO) für den Westen. In Larnaka ist die Auswahl an Autos größer. Limassol hat keinen eigenen Flughafen und liegt zwischen beiden, daher passen beide gleich gut. In Urlaubsorten wie Ayia Napa, Protaras und Coral Bay bringen viele Vermieter das Auto direkt zum Hotel.</p>
<h2>Worauf man vor der Buchung achten sollte</h2>
<p>Entscheidend ist der Gesamtpreis, nicht der Tagespreis; dazu kommen Kaution, Versicherungsumfang und die Frage, ob der Vermieter eine Kreditkarte verlangt. Die Autos hier sind Rechtslenker: Wer Linksverkehr nicht gewohnt ist, hat es mit einem Automatikwagen in den ersten Tagen deutlich leichter.</p>`,
    faq: (o: St) => [
      { q: "Was kostet ein Mietwagen auf Zypern?", a: `Die günstigsten Autos gibt es bei einer Woche Miete ab etwa ${o.from} € pro Tag.${o.low && o.high ? ` Am niedrigsten sind die Preise ${inM(o.low.m)} (ab ${o.low.from} €), am höchsten ${inM(o.high.m)} (ab ${o.high.from} €).` : ""} Für Juli und August bucht man am besten früh.` },
      { q: "Kann man auf Zypern ein Auto ohne Kreditkarte mieten?", a: `Ja: ${o.noCard} der Autos in der Suche brauchen keine Kreditkarte, und ${o.noDeposit} kommen ganz ohne Kaution aus. Im Angebot steht, wie die Kaution bezahlt werden kann.` },
      { q: "Auf welcher Straßenseite fährt man auf Zypern?", a: "Links, wie in Großbritannien, und Mietwagen sind Rechtslenker. Wer das nicht gewohnt ist, nimmt am besten einen Automatikwagen und muss dann nicht mit der linken Hand schalten." },
      { q: "Darf man mit dem Mietwagen nach Nordzypern fahren?", a: "Nicht mit einem über Localrent gebuchten Auto: Die Mietbedingungen erlauben die Fahrt in den Norden nicht. Man kann in Nikosia zu Fuß hinübergehen oder im Norden ein separates Auto mieten." },
      { q: "Was braucht man, um auf Zypern ein Auto zu mieten?", a: "Einen gültigen Führerschein in lateinischer Schrift, einen Internationalen Führerschein, falls der eigene nur im Heimatland gilt, und die im Angebot verlangte Zahlungskarte. Mindestalter und Fahrpraxis stehen bei jedem Auto." },
    ],
  },

  /** Town pages. Each body is unique: what the town is like to drive in and where to go from it. */
  city: {
    larnaca: {
      seoTitle: "Mietwagen in Larnaka: Flughafen und Stadt, Preise",
      desc: (o: St) => `Mietwagen in Larnaka ab ${o.from} € pro Tag: ${o.count} Autos, Abholung am Flughafen oder in der Stadt, ohne Kaution, mit Automatik, Preise nach Monat.`,
      lead: (o: St) => `Larnaka hat die größte Auswahl an Mietwagen auf Zypern: ${o.count} Autos ab ${o.from} € pro Tag. Die meisten werden am Flughafen abgeholt, 5 km vom Stadtzentrum.`,
      body: `
<h2>Autofahren in und um Larnaka</h2>
<p>Larnaka ist kompakt, und man kommt mit dem Auto leicht zurecht: Der Flughafen liegt 5 km südwestlich der Uferpromenade, die Autobahn A3 führt nördlich an der Stadt vorbei. Im Zentrum sind die Straßen rund um die Finikoudes-Promenade und die Lazaruskirche eng, und abends sind die Parkplätze schnell belegt; dann nimmt man besser die städtischen Parkplätze entlang der Uferpromenade.</p>
<h2>Ausflüge ab Larnaka</h2>
<p>Ayia Napa und Protaras liegen etwa 45 Minuten östlich an der A3, Nikosia etwa 40 Minuten nördlich an der A2, Limassol etwa 50 Minuten westlich. Näher liegen der Salzsee und die Hala-Sultan-Tekke an der Straße zum Flughafen, wo von November bis März Flamingos überwintern, das Spitzendorf Lefkara in den Hügeln und die Strände von Mazotos und Kiti im Südwesten.</p>`,
      faq: (o: St) => [
        { q: "Was kostet ein Mietwagen in Larnaka?", a: `Ab etwa ${o.from} € pro Tag bei einer Woche Miete; in unserer Suche waren ${o.count} Autos verfügbar.${o.high ? ` Am teuersten ist es ${inM(o.high.m)} (ab ${o.high.from} € pro Tag).` : ""}` },
        { q: "Holt man das Auto besser am Flughafen Larnaka oder in der Stadt ab?", a: "Am Flughafen gibt es mehr Autos, und das Taxi in die Stadt entfällt; viele Vermieter bringen das Auto in Larnaka auch kostenlos zum Hotel. In der Suche lässt sich der Gesamtpreis für beide Abholorte vergleichen." },
        { q: "Wie lange fährt man von Larnaka nach Ayia Napa, Limassol oder Paphos?", a: "Etwa 45 Minuten nach Ayia Napa, 40 Minuten nach Nikosia, 50 Minuten nach Limassol und etwa 1 Stunde 40 Minuten nach Paphos, alles über Autobahnen." },
      ],
    },
    paphos: {
      seoTitle: "Mietwagen in Paphos: Flughafen, Coral Bay, Preise",
      desc: (o: St) => `Mietwagen in Paphos ab ${o.from} € pro Tag: ${o.count} Autos, Abholung am Flughafen oder in der Stadt, Zustellung nach Coral Bay, ohne Kaution, mit Automatik.`,
      lead: (o: St) => `${o.count} Mietwagen in Paphos ab ${o.from} € pro Tag, mit Abholung am Flughafen Paphos, 15 km von der Stadt, oder Zustellung ans Hotel in Kato Paphos, Coral Bay oder Peyia.`,
      body: `
<h2>Autofahren in und um Paphos</h2>
<p>Paphos zieht sich weit an der Küste entlang: Der Hafen und Kato Paphos mit den Mosaiken und den Königsgräbern liegen am Meer, die Altstadt oben am Hang, und die Hotels reihen sich nach Norden bis Coral Bay. Mit dem Auto spart man viele Taxifahrten. Die Autobahn A6 beginnt östlich der Stadt und erreicht Limassol in etwa 45 Minuten.</p>
<h2>Ausflüge ab Paphos</h2>
<p>Der Felsen der Aphrodite liegt 25 km östlich an der alten Küstenstraße, Coral Bay 12 km nördlich, Polis und Latchi etwa 45 Minuten nördlich über die Hügel. Die Akamas-Halbinsel, die Avakas-Schlucht und die Lara-Bucht sind nur über Schotterpisten erreichbar, die Mietwagen nicht befahren dürfen: Man parkt am Ende des Asphalts oder bucht eine Jeep-Tour. Die Weinberge in den Hügeln um Paphos und das Troodos-Gebirge sind in einer Stunde erreichbar.</p>`,
      faq: (o: St) => [
        { q: "Was kostet ein Mietwagen in Paphos?", a: `Ab etwa ${o.from} € pro Tag bei einer Woche Miete, mit ${o.count} Autos in unserer Suche.${o.low ? ` Der günstigste Monat ist der ${MN[o.low.m]} (ab ${o.low.from} € pro Tag).` : ""}` },
        { q: "Darf man mit dem Mietwagen auf die Akamas-Halbinsel oder zur Blauen Lagune fahren?", a: "Nur bis zum Ende der asphaltierten Straße. Die Mietbedingungen verbieten unbefestigte Straßen, darunter Akamas, die Avakas-Schlucht, die Lara-Bucht und die Blaue Lagune; Schäden dort sind nicht versichert." },
        { q: "Wie weit ist der Flughafen Paphos von Paphos und Coral Bay entfernt?", a: "Etwa 15 km von der Stadt Paphos und 25 km von Coral Bay: 20 bis 30 Minuten mit dem Auto." },
      ],
    },
    limassol: {
      seoTitle: "Mietwagen in Limassol: Preise, Zustellung, Tipps",
      desc: (o: St) => `Mietwagen in Limassol ab ${o.from} € pro Tag: ${o.count} Autos mit Zustellung ans Hotel oder Abholung in einer Mietstation, zwischen den Flughäfen Larnaka und Paphos.`,
      lead: (o: St) => `${o.count} Mietwagen in Limassol ab ${o.from} € pro Tag. Die Stadt hat keinen Flughafen, daher bringen die meisten Vermieter das Auto zum Hotel oder zur Marina.`,
      body: `
<h2>Autofahren in und um Limassol</h2>
<p>Limassol ist die verkehrsreichste Stadt der Insel, und auf der Uferstraße und im Zentrum geht es im Berufsverkehr nur langsam voran. Die Hotels ziehen sich 15 km an der Küste entlang, daher ist ein Auto praktisch für die Altstadt, die Burg und die Marina. Der Flughafen Larnaka ist über die A1 und A5 etwa 50 Minuten entfernt, der Flughafen Paphos über die A6 etwa 45 Minuten.</p>
<h2>Ausflüge ab Limassol</h2>
<p>Das antike Kourion und der Strand unterhalb davon liegen 20 Minuten westlich, das Troodos-Gebirge weniger als eine Stunde nördlich: Platres, Kakopetria und die bemalten Kirchen sind ein schöner Tagesausflug, und im Sommer ist es dort spürbar kühler. Die Weindörfer um Omodos und die Commandaria-Region liegen auf dem Weg. Nach Nikosia sind es über die A1 etwa 50 Minuten.</p>`,
      faq: (o: St) => [
        { q: "Was kostet ein Mietwagen in Limassol?", a: `Ab etwa ${o.from} € pro Tag bei einer Woche Miete; unsere Suche fand ${o.count} Autos.` },
        { q: "Welcher Flughafen liegt näher an Limassol, Larnaka oder Paphos?", a: "Beide sind ähnlich weit: etwa 45 Minuten bis Paphos und 50 Minuten bis Larnaka. Larnaka hat mehr Flüge und mehr Mietwagen; man kann sich das Auto auch zum Hotel in Limassol bringen lassen." },
        { q: "Kommt man mit einem Kleinwagen von Limassol ins Troodos-Gebirge?", a: "Ja. Die Straßen nach Platres, zum Troodos-Platz und nach Kakopetria sind asphaltiert und kurvig; jedes Auto schafft das, ein stärkerer Motor hilft aber an den Steigungen." },
      ],
    },
    "ayia-napa": {
      seoTitle: "Mietwagen in Ayia Napa: Preise, Zustellung ans Hotel",
      desc: (o: St) => `Mietwagen in Ayia Napa ab ${o.from} € pro Tag: ${o.count} Autos mit Zustellung ans Hotel oder Abholung am 45 Minuten entfernten Flughafen Larnaka.`,
      lead: (o: St) => `${o.count} Mietwagen in Ayia Napa ab ${o.from} € pro Tag, meist mit Zustellung ans Hotel. Der Flughafen Larnaka ist über die A3 etwa 45 Minuten entfernt.`,
      body: `
<h2>Autofahren in und um Ayia Napa</h2>
<p>Ayia Napa ist klein, und abends drängen sich im Zentrum rund um den Klosterplatz die Fußgänger; das Auto bleibt dann besser am Hotel. Für die Strände lohnt es sich: Nissi, Makronissos, Konnos und die Buchten Richtung Protaras verteilen sich entlang der Küste.</p>
<h2>Ausflüge ab Ayia Napa</h2>
<p>Kap Greko liegt 15 Minuten östlich, mit Meereshöhlen und Aussichtspunkten, die über asphaltierte Straßen erreichbar sind; seine Schotterpisten sind für Mietwagen tabu. Protaras und die Fig Tree Bay sind 20 Minuten entfernt, Larnaka 45 Minuten, Nikosia etwa eine Stunde. Wer abends ausgeht, sollte bedenken, dass die Polizei häufig auf Alkohol am Steuer kontrolliert.</p>`,
      faq: (o: St) => [
        { q: "Was kostet ein Mietwagen in Ayia Napa?", a: `Ab etwa ${o.from} € pro Tag bei einer Woche Miete, mit ${o.count} Autos in unserer Suche. Viele Vermieter bringen das Auto kostenlos zum Hotel in Ayia Napa.` },
        { q: "Kann man mit dem Mietwagen rund um Kap Greko fahren?", a: "Auf den asphaltierten Straßen zu den Aussichtspunkten und Meereshöhlen ja. Die Schotterpisten im Nationalpark Kap Greko sind laut Mietbedingungen verboten." },
        { q: "Holt man das Auto besser am Flughafen Larnaka ab oder lässt es nach Ayia Napa bringen?", a: "Wer das Auto ab dem ersten Tag braucht, holt es am 45 Minuten entfernten Flughafen ab. Wer es nur für ein paar Tage möchte, lässt es zum Hotel bringen und spart so den Transferpreis für diese Tage." },
      ],
    },
    protaras: {
      seoTitle: "Mietwagen in Protaras: Preise, Zustellung ans Hotel",
      desc: (o: St) => `Mietwagen in Protaras ab ${o.from} € pro Tag: ${o.count} Autos mit Zustellung an Hotels in Protaras und Paralimni oder Abholung am Flughafen Larnaka.`,
      lead: (o: St) => `${o.count} Mietwagen in Protaras ab ${o.from} € pro Tag, mit Zustellung an Hotels in Protaras, Pernera und Kapparis oder Abholung am etwa 50 Minuten entfernten Flughafen Larnaka.`,
      body: `
<h2>Autofahren in und um Protaras</h2>
<p>Protaras ist ein ruhiger Familienferienort, der sich nördlich von Kap Greko an der Küste entlangzieht; gleich landeinwärts liegt Paralimni. Hotels und Strände reihen sich an einer langen Straße auf, daher kommt man leicht voran, nur bei der Fig Tree Bay wird das Parken im Sommer knapp.</p>
<h2>Ausflüge ab Protaras</h2>
<p>Die Konnos-Bucht und die Aussichtspunkte von Kap Greko liegen 10 Minuten südlich, Ayia Napa 20 Minuten. Nördlich von Protaras sieht man jenseits der Demarkationslinie das abgesperrte Viertel Varosha in Famagusta; ein im Süden gemietetes Auto darf nicht in den Norden fahren, daher geht es dorthin nur zu Fuß oder mit einer Tour. Larnaka ist etwa 50 Minuten entfernt, Nikosia etwa eine Stunde.</p>`,
      faq: (o: St) => [
        { q: "Was kostet ein Mietwagen in Protaras?", a: `Ab etwa ${o.from} € pro Tag bei einer Woche Miete; unsere Suche fand ${o.count} Autos.` },
        { q: "Kann man von Protaras nach Famagusta fahren?", a: "Nicht mit einem Auto, das im Süden über Localrent gemietet wurde: Die Mietbedingungen erlauben keine Fahrt nach Nordzypern." },
        { q: "Lohnt sich ein Auto in Protaras?", a: "Für den Strand neben dem Hotel nicht. Für Kap Greko, Ayia Napa, Larnaka oder die Berge schon, und oft reichen ein paar Tage Miete mit Zustellung ans Hotel." },
      ],
    },
    nicosia: {
      seoTitle: "Mietwagen in Nikosia: Preise, Parken, Tipps",
      desc: (o: St) => `Mietwagen in Nikosia ab ${o.from} € pro Tag: ${o.count} Autos in Mietstationen oder mit Zustellung, 40 Minuten vom Flughafen Larnaka. Parken, Altstadt, Ausflüge.`,
      lead: (o: St) => `${o.count} Mietwagen in Nikosia ab ${o.from} € pro Tag. Die Hauptstadt liegt im Landesinneren, über die A2 40 Minuten vom Flughafen Larnaka entfernt.`,
      body: `
<h2>Autofahren in Nikosia</h2>
<p>Die Altstadt innerhalb der venezianischen Stadtmauer erkundet man am besten zu Fuß: Das Auto bleibt auf einem der Parkplätze entlang der Mauer. Die Ledra-Straße führt zum Fußgängerübergang in den nördlichen Teil der Stadt. Außerhalb der Mauern ist Nikosia eine weitläufige moderne Stadt mit Ringstraßen und dichtem Berufsverkehr. Im Sommer ist es hier heißer als irgendwo sonst auf der Insel, daher sollte man bei der Abholung prüfen, ob die Klimaanlage funktioniert.</p>
<h2>Ausflüge ab Nikosia</h2>
<p>Alle Autobahnen beginnen hier: Larnaka ist 40 Minuten entfernt, Limassol 50 Minuten, Ayia Napa etwa eine Stunde. Das Troodos-Gebirge mit Kakopetria und den bemalten Kirchen des Solea-Tals liegt etwa eine Stunde westlich, das Kloster Machairas etwa 45 Minuten südwestlich.</p>`,
      faq: (o: St) => [
        { q: "Was kostet ein Mietwagen in Nikosia?", a: `Ab etwa ${o.from} € pro Tag bei einer Woche Miete, mit ${o.count} Autos in unserer Suche.` },
        { q: "Wo parkt man in der Altstadt von Nikosia?", a: "Auf den Parkplätzen entlang der venezianischen Stadtmauer; die Straßen innerhalb der Mauern sind eng, viele sind Fußgängerzonen." },
        { q: "Darf man mit dem Mietwagen nach Nord-Nikosia fahren?", a: "Nein: Die Mietbedingungen von Localrent erlauben nicht, das Auto nach Nordzypern mitzunehmen. Stattdessen geht man an der Ledra-Straße zu Fuß hinüber." },
      ],
    },
  } as Record<string, { seoTitle: S; desc: (o: St) => S; lead: (o: St) => S; body: S; faq: (o: St) => QA[] }>,

  airport: {
    "larnaca-airport": {
      name: "Flughafen Larnaka",
      seoTitle: "Mietwagen am Flughafen Larnaka (LCA): Preise",
      desc: (o: St) => `Mietwagen am Flughafen Larnaka (LCA) ab ${o.from} € pro Tag: ${o.count} Autos lokaler Vermieter, Übergabe in der Ankunftshalle, ohne Kaution, mit Automatik.`,
      lead: (o: St) => `${o.count} Autos am internationalen Flughafen Larnaka (LCA) ab ${o.from} € pro Tag. Die meisten lokalen Vermieter empfangen ihre Kunden in der Ankunftshalle oder in ihrem Büro neben den Terminal-Parkplätzen.`,
      body: `
<h2>Abholung am Flughafen Larnaka</h2>
<p>Larnaka ist der wichtigste Flughafen der Insel, 5 km von der Stadt Larnaka entfernt. Lokale Vermieter warten entweder mit einem Namensschild in der Ankunftshalle oder haben ein Büro bei den Terminal-Parkplätzen; was zutrifft, steht im Buchungsvoucher. Führerschein, Reisepass und die im Angebot genannte Zahlungskarte sollte man bereithalten und das Auto vor der Abfahrt gemeinsam mit dem Mitarbeiter auf Kratzer prüfen.</p>
<h2>Vom Flughafen aus</h2>
<p>Die Zufahrtsstraße mündet in die Autobahn A3: Ayia Napa und Protaras liegen etwa 45 bis 50 Minuten östlich, Limassol 50 Minuten westlich, Nikosia über die A2 40 Minuten nördlich, Paphos etwa 1 Stunde 40 Minuten entfernt. In die Stadt Larnaka sind es 10 Minuten.</p>`,
      faq: (o: St) => [
        { q: "Was kostet ein Mietwagen am Flughafen Larnaka?", a: `Ab etwa ${o.from} € pro Tag bei einer Woche Miete; in unserer Suche waren am Flughafen ${o.count} Autos verfügbar.` },
        { q: "Wo trifft man den Vermieter am Flughafen Larnaka?", a: "Entweder in der Ankunftshalle, wo ein Mitarbeiter mit Namensschild wartet, oder im Büro des Vermieters bei den Terminal-Parkplätzen. Der Voucher, den man nach der Buchung erhält, sagt, was zutrifft, und nennt die Telefonnummer." },
        { q: "Kann man das Auto stattdessen am Flughafen Paphos zurückgeben?", a: "Manche Vermieter erlauben Einwegmieten zwischen den Flughäfen gegen Gebühr; wer in der Suche einen anderen Rückgabeort einstellt, sieht, welche Autos das zulassen." },
      ],
    },
    "paphos-airport": {
      name: "Flughafen Paphos",
      seoTitle: "Mietwagen am Flughafen Paphos (PFO): Preise",
      desc: (o: St) => `Mietwagen am Flughafen Paphos (PFO) ab ${o.from} € pro Tag: ${o.count} Autos lokaler Vermieter, Abholung in der Ankunftshalle, ohne Kaution, mit Automatik.`,
      lead: (o: St) => `${o.count} Autos am internationalen Flughafen Paphos (PFO) ab ${o.from} € pro Tag, mit Abholung in der Ankunftshalle, 15 km von der Stadt Paphos.`,
      body: `
<h2>Abholung am Flughafen Paphos</h2>
<p>Der Flughafen Paphos ist klein; die Mitarbeiter der Vermieter warten in der Ankunftshalle oder an ihren Schaltern beim Ausgang, was zutrifft, steht im Voucher. Charterflüge landen oft spät, daher gibt man bei der Buchung die Flugnummer an, damit der Mitarbeiter bei einer Verspätung wartet.</p>
<h2>Vom Flughafen aus</h2>
<p>In die Stadt Paphos sind es etwa 20 Minuten, nach Coral Bay und Peyia 30 Minuten, nach Polis und Latchi etwa eine Stunde. Limassol liegt 45 Minuten östlich an der A6, Larnaka etwa 1 Stunde 40 Minuten entfernt, das Troodos-Gebirge rund 1 Stunde 15 Minuten.</p>`,
      faq: (o: St) => [
        { q: "Was kostet ein Mietwagen am Flughafen Paphos?", a: `Ab etwa ${o.from} € pro Tag bei einer Woche Miete; in unserer Suche waren am Flughafen ${o.count} Autos verfügbar.` },
        { q: "Was passiert, wenn der Flug nach Paphos Verspätung hat?", a: "Die Flugnummer gehört in die Buchung. Die Mitarbeiter verfolgen die Ankünfte, und im Voucher steht die Telefonnummer des Vermieters, falls man sehr spät landet." },
        { q: "Wie weit ist der Flughafen Paphos von Coral Bay und Polis entfernt?", a: "Etwa 30 Minuten bis Coral Bay und eine Stunde bis Polis und Latchi." },
      ],
    },
  } as Record<string, { name: S; seoTitle: S; desc: (o: St) => S; lead: (o: St) => S; body: S; faq: (o: St) => QA[] }>,

  landing: {
    "no-deposit": {
      name: "Mietwagen ohne Kaution",
      seoTitle: "Mietwagen ohne Kaution auf Zypern: Preise",
      desc: (o: St) => `Mietwagen ohne Kaution auf Zypern: ${o.noDeposit} der ${o.count} Autos kommen ganz ohne Kaution aus. Preise, worauf man achtet und was die Versicherung deckt.`,
      lead: (o: St) => `${o.noDeposit} der Mietwagen auf Zypern kommen ganz ohne Kaution aus. Die Suche unten zeigt nur diese Autos.`,
      body: `
<h2>So funktioniert die Miete ohne Kaution</h2>
<p>Normalerweise blockiert die Autovermietung bei der Abholung eine Kaution auf der Karte und gibt sie frei, wenn das Auto unbeschädigt zurückkommt. Bei einem Angebot ohne Kaution wird nichts blockiert – praktisch, wenn man mit Debitkarte oder niedrigem Kartenlimit reist. Der Vermieter deckt sein Risiko über die im Preis enthaltene Versicherung ab, daher sind diese Autos pro Tag meist etwas teurer.</p>
<h2>Worauf man achten sollte</h2>
<p>Wichtig ist, was die Versicherung abdeckt: Auf Zypern schließt die Standardversicherung Räder, Unterboden, Windschutzscheibe und Innenraum aus, und unbefestigte Straßen sind ganz verboten. Das Auto mit demselben Tankstand zurückgeben und bei Abholung und Rückgabe Fotos machen.</p>`,
      faq: (o: St) => [
        { q: "Kann man auf Zypern ein Auto ohne Kaution mieten?", a: `Ja: ${o.noDeposit} der ${o.count} Autos in unserer Suche kommen ganz ohne Kaution aus.` },
        { q: "Warum haben manche Angebote eine Kaution von null und andere nicht?", a: "Vermieter, die auf die Kaution verzichten, rechnen das Risiko in Versicherung und Preis ein. Andere verlangen eine Kaution, die auf einer Kreditkarte blockiert und nach der Miete wieder freigegeben wird." },
      ],
    },
    "no-credit-card": {
      name: "Mietwagen ohne Kreditkarte",
      seoTitle: "Mietwagen auf Zypern ohne Kreditkarte",
      desc: (o: St) => `Mietwagen auf Zypern ohne Kreditkarte: ${o.noCard} der ${o.count} Autos akzeptieren Debitkarte oder Kaution in bar. Preise und was man mitbringen muss.`,
      lead: (o: St) => `${o.noCard} der Mietwagen auf Zypern lassen sich ohne Kreditkarte abholen. Die Suche unten zeigt nur diese Autos.`,
      body: `
<h2>Mieten ohne Kreditkarte</h2>
<p>Viele internationale Mietwagenketten bestehen auf einer geprägten Kreditkarte auf den Namen des Hauptfahrers. Lokale zyprische Vermieter sind oft flexibler: Im Angebot steht, ob sie eine Debitkarte akzeptieren oder die Kaution in bar nehmen. Wie auch immer bezahlt wird, Karte oder Bargeld müssen dem Hauptfahrer gehören, und die Karte muss physisch vorliegen.</p>
<h2>Was man mitbringen muss</h2>
<p>Den Führerschein in lateinischer Schrift, Reisepass oder Personalausweis sowie die Karte oder das Bargeld für die Kaution, wie im Angebot angegeben. Steht im Angebot „ohne Kaution“, zahlt man bei der Abholung nur den restlichen Mietpreis.</p>`,
      faq: (o: St) => [
        { q: "Kann man auf Zypern mit Debitkarte ein Auto mieten?", a: `Oft ja: ${o.noCard} der ${o.count} Autos in unserer Suche brauchen keine Kreditkarte. Im Angebot steht, ob eine Debitkarte oder eine Kaution in bar akzeptiert wird.` },
        { q: "Muss die Karte auf den eigenen Namen laufen?", a: "Ja, auf den Namen des Hauptfahrers, und sie muss physisch sein: Digitale Karten im Smartphone werden nicht akzeptiert." },
      ],
    },
    automatic: {
      name: "Mietwagen mit Automatik",
      seoTitle: "Mietwagen mit Automatik auf Zypern: Preise",
      desc: (o: St) => `Mietwagen mit Automatik auf Zypern: ${o.automatic} der ${o.count} Autos haben Automatikgetriebe, vom Kleinwagen bis zum SUV. Ideal bei Linksverkehr.`,
      lead: (o: St) => `${o.automatic} der Mietwagen auf Zypern haben Automatikgetriebe. Die Suche unten zeigt nur Automatikwagen.`,
      body: `
<h2>Warum Automatik auf Zypern</h2>
<p>Auf Zypern herrscht Linksverkehr, und Mietwagen sind Rechtslenker. Wer an Rechtsverkehr gewöhnt ist, dem nimmt ein Automatikgetriebe das Schwierigste ab, das Schalten mit der linken Hand, und man kann sich ganz auf das Linksfahren und die Kreisverkehre im Uhrzeigersinn konzentrieren. Auch auf den Bergstraßen im Troodos und in den Hügeln um Paphos muss man oft am Hang anfahren.</p>
<h2>Tipps zur Buchung</h2>
<p>Automatikwagen sind auf Zypern in der Mehrheit, doch die günstigsten Kleinwagen sind im Sommer zuerst weg. Das Getriebe im Angebot prüfen: Die Suche unten zeigt bereits nur Automatikwagen.</p>`,
      faq: (o: St) => [
        { q: "Sind Mietwagen mit Automatik auf Zypern verbreitet?", a: `Ja: ${o.automatic} der ${o.count} Autos in unserer Suche haben Automatikgetriebe.` },
        { q: "Ist Linksverkehr schwierig?", a: "Die erste Stunde erfordert Konzentration, besonders in Kreisverkehren, die im Uhrzeigersinn befahren werden. Ein Automatikwagen und eine kurze erste Fahrt außerhalb der Stadt machen es leichter." },
      ],
    },
  } as Record<string, { name: S; seoTitle: S; desc: (o: St) => S; lead: (o: St) => S; body: S; faq: (o: St) => QA[] }>,

  guide: {
    "driving-in-cyprus": {
      name: "Autofahren auf Zypern",
      seoTitle: "Autofahren auf Zypern: Regeln, Straßen und Tipps",
      desc: "Autofahren auf Zypern: Linksverkehr, Tempolimits, Kreisverkehre, Parken, Tanken, für Mietwagen verbotene Straßen und was nach einem Unfall zu tun ist.",
      lead: "Auf Zypern fährt es sich leicht, sobald man sich an den Linksverkehr gewöhnt hat. Hier sind die Regeln, die Straßen und die Mietbedingungen, auf die es ankommt.",
      body: `
<h2>Linksverkehr</h2>
<p>Auf Zypern wird links gefahren, und die Autos sind Rechtslenker. Kreisverkehre werden im Uhrzeigersinn befahren; wer sich bereits im Kreisverkehr befindet, hat Vorfahrt. Auf Autobahnen ist die linke Spur die Fahrspur, die rechte dient zum Überholen.</p>
<h2>Tempolimits und Kontrollen</h2>
<p>Es gelten 100 km/h auf Autobahnen, mit einer Mindestgeschwindigkeit von 65 km/h, 80 km/h auf anderen Straßen und 50 km/h innerorts, sofern Schilder nichts anderes anzeigen. Feste und mobile Blitzer sind häufig, ebenso Polizeikontrollen auf Alkohol, Gurt und Handynutzung.</p>
<h2>Straßen</h2>
<p>Autobahnen verbinden Paphos, Limassol, Nikosia, Larnaka und Ayia Napa. Die Bergstraßen im Troodos sind asphaltiert, aber schmal und kurvig. Mietwagen dürfen nur asphaltierte Straßen nutzen: Die Akamas-Halbinsel, die Avakas-Schlucht, die Lara-Bucht, die Blaue Lagune, die Adonis-Bäder und die Pisten im Nationalpark Kap Greko sind tabu, und Schäden dort deckt die Versicherung nicht.</p>
<h2>Parken und Tanken</h2>
<p>In den Stadtzentren nutzt man die städtischen Parkplätze; gelbe Linien am Bordstein bedeuten Parkverbot. Viele Tankstellen arbeiten nachts und sonntags mit Automaten für Karte und Bargeld.</p>
<h2>Nach einem Unfall</h2>
<p>Sofort die Autovermietung anrufen und einen Polizeibericht aufnehmen lassen: Ohne ihn greift die Versicherung nicht. Das Auto vor dem Eintreffen der Polizei nicht bewegen, es sei denn, es blockiert den Verkehr auf gefährliche Weise.</p>`,
      faq: [
        { q: "Ist Autofahren auf Zypern schwierig?", a: "Nicht, sobald man sich an den Linksverkehr gewöhnt hat. Die Autobahnen sind gut, die Schilder auf Griechisch und Englisch, und ein Automatikwagen erleichtert die ersten Tage." },
        { q: "Welche Tempolimits gelten auf Zypern?", a: "100 km/h auf Autobahnen (mindestens 65 km/h), 80 km/h auf anderen Straßen und 50 km/h innerorts, sofern Schilder nichts anderes anzeigen." },
        { q: "Darf man mit dem Mietwagen auf Zypern unbefestigte Straßen befahren?", a: "Nein. Die Mietbedingungen erlauben nur asphaltierte Straßen und nennen ausdrücklich die Akamas-Halbinsel, die Avakas-Schlucht, die Lara-Bucht, die Blaue Lagune, die Adonis-Bäder und die Pisten am Kap Greko." },
      ],
    },
    "north-cyprus": {
      name: "Mietwagen und Nordzypern",
      seoTitle: "Mit dem Mietwagen nach Nordzypern – ist das erlaubt?",
      desc: "Mit dem Mietwagen aus der Republik Zypern nach Nordzypern? Was die Mietbedingungen sagen, wo man zu Fuß hinübergeht und wie man den Norden besucht.",
      lead: "In der Republik Zypern über Localrent gemietete Autos dürfen nicht nach Nordzypern fahren. So lässt sich der Norden trotzdem besuchen.",
      body: `
<h2>Was die Mietbedingungen sagen</h2>
<p>Die Mietbedingungen von Localrent für Zypern erlauben keine Fahrt mit dem Auto nach Nordzypern, und die Versicherung deckt sie nicht ab. Wer trotzdem hinüberfährt, haftet im Schadensfall für den vollen Wert des Autos.</p>
<h2>So besucht man den Norden</h2>
<p>In Nikosia parkt man außerhalb der Mauern und geht am Übergang Ledra-Straße zu Fuß in den nördlichen Teil der Altstadt; Reisepass oder Personalausweis nicht vergessen. Nach Kyrenia, Bellapais oder Famagusta kommt man mit einer Tagestour oder mit dem Taxi von der Nordseite des Übergangs. Wer mehrere Tage im Norden verbringen will, mietet dort ein separates Auto.</p>
<h2>Zurück im Süden</h2>
<p>Der Mietwagen wird dort abgeholt, wo er geparkt wurde. Für im Norden gekaufte Waren gelten beim Zurückbringen über die Linie Mengenbeschränkungen.</p>`,
      faq: [
        { q: "Darf man mit dem Mietwagen von Larnaka oder Paphos nach Nordzypern fahren?", a: "Nicht mit einem über Localrent gebuchten Auto: Die Mietbedingungen verbieten es, und die Versicherung würde das Auto dort nicht abdecken." },
        { q: "Wie kommt man ohne Auto nach Kyrenia oder Famagusta?", a: "In Nikosia an der Ledra-Straße zu Fuß hinübergehen und auf der Nordseite ein Taxi oder einen Bus nehmen, oder eine Tagestour buchen, die mit dem Reisebus über die Linie fährt." },
      ],
    },
  } as Record<string, { name: S; seoTitle: S; desc: S; lead: S; body: S; faq: QA[] }>,

  /** Methodology: how the car numbers are made. Facts only from scripts/rental/README.md and src/lib/rental.ts. */
  method: {
    name: "So entstehen die Mietwagenzahlen",
    seoTitle: "Mietwagen auf Zypern: wie Autos und Preise gezählt werden",
    desc: (m: Mt) => `So entstehen die Mietwagenzahlen für Zypern: Localrent-Suche vom ${m.date} in ${m.n} Orten und an 2 Flughäfen, was die Anteile bedeuten, was fehlt.`,
    lead: (m: Mt) => `Alle Mietwagenzahlen auf diesen Seiten stammen aus einer Localrent-Suche vom ${m.date}: ${m.n} Orte und 2 Flughäfen, ${m.days} Tage Miete ab dem ${m.pickup}. So wird gezählt.`,
    /** HTML fragment. Keep the tags and links; translate the text. */
    body: (m: Mt) => `
<h2>Woher die Zahlen stammen</h2>
<p>Localrent listet Autos lokaler zyprischer Autovermietungen. Die Suchergebnisse werden über den offiziellen Datenconnector von Localrent abgerufen, für die aktuellen Zahlen am ${m.date}.</p>
<ul>
<li><strong>Orte.</strong> Für jeden der ${m.n} Orte (${m.towns}) läuft eine Suche über ${m.days} Tage mit Abholung am ${m.pickup}, etwa sechs Wochen nach dem Stichtag. Die Flughäfen Larnaka (LCA) und Paphos (PFO) werden separat abgefragt, mit Abholung am Flughafen.</li>
<li><strong>Zählung.</strong> Gezählt wird jedes Angebot, das die Suche liefert, und mit den Filtern der Suche selbst, wie viele davon keine Kaution und keine Kreditkarte verlangen, ein Automatikgetriebe haben, kostenlose Stornierung oder Zustellung im Ort bieten und wie viele auf jede Fahrzeugklasse entfallen.</li>
<li><strong>Günstigste Autos.</strong> Die Fahrzeugkarten zeigen die günstigsten Angebote in jedem Ort, eine Karte pro Modell.</li>
<li><strong>Typische Preise, Kautionen und Fahrzeugalter.</strong> Die Suche kann Angebote unter einem Preis, unter einer Kaution oder ab einem Baujahr zählen. Gezählt wird in festen Stufen (15, 20, 25 … 150 € pro Tag; Kautionen von 0 bis 2.000 €; Baujahre ab 2015), und der Preis wird auf den Euro genau eingegrenzt, sodass Median und mittlere Hälfte der Angebote für jeden Ort und Flughafen exakt sind. Für die ganze Insel werden sie aus den Zählungen aller Orte zusammen abgelesen, zwischen den beiden nächstgelegenen Stufen. Dasselbe geschieht für eine Woche ab dem 15. August und getrennt für Automatik- und Schaltwagen.</li>
<li><strong>Preise nach Monaten.</strong> Zwölf weitere Suchen pro Ort, jeweils ${m.days} Tage Miete ab dem 15. des Monats. Ein Monat zeigt einen Strich, wenn weniger als ein Viertel der für den Ort üblichen Zahl an Angeboten zurückkam: Termine weit im Voraus geben nur wenige Vermieter frei, und deren günstigster Preis ist nicht typisch.</li>
</ul>
<h2>Zahlen für ganz Zypern</h2>
<p>Die Anteile für ganz Zypern zählen alle Angebote der Orte zusammen (${m.offers} Angebote). Die Zahl der Autos für die Insel ist die der größten einzelnen Ortssuche (${m.count}), nicht die Summe: Viele Vermieter liefern auf der ganzen Insel aus, daher taucht dasselbe Auto in mehreren Orten auf.</p>
<h2>Was die Anteile bedeuten</h2>
<ul>
<li><strong>Ohne Kaution:</strong> Der Vermieter blockiert bei der Abholung keine Kaution. 15–20 % des Preises werden bei der Buchung trotzdem online bezahlt.</li>
<li><strong>Ohne Kreditkarte:</strong> Der Vermieter verlangt keine Kreditkarte; im Angebot steht, wie eine etwaige Kaution bezahlt werden kann.</li>
<li><strong>Kostenlose Stornierung:</strong> Das Angebot ist in der Suche als kostenlos stornierbar gekennzeichnet; die Frist steht im Angebot.</li>
<li><strong>Automatik:</strong> ein Automatikgetriebe.</li>
</ul>
<h2>Was nicht enthalten ist</h2>
<p>Autovermietungen werden hier weder bewertet noch rezensiert, und Bewertungen werden nicht veröffentlicht. Kautionen werden nicht gemittelt: Einige sehr hohe würden den Durchschnitt verzerren, deshalb steht hier, welchen Betrag die Hälfte der Autos nicht überschreitet. Altersgrenzen und Selbstbeteiligung unterscheiden sich von Auto zu Auto; jedes Angebot zeigt seine eigenen. Die Preise ändern sich täglich; die Suche auf jeder Seite zeigt die heutigen.</p>
<h2>Wer diese Website finanziert</h2>
<p>Localrent zahlt dieser Website eine Provision für Buchungen über die Suche auf diesen Seiten. Die Provision ändert nichts an den Zahlen, die direkt aus der Suche stammen.</p>
<h2>Daten</h2>
<p>Die Zahlen der Orte gibt es auch als Tabelle: <a href="${m.csv}">cyprus-car-rental.csv</a> (UTF-8, eine Zeile pro Ort und Flughafen, mit typischen Preisen, Kautionen und Fahrzeugalter).</p>`,
    faq: (m: Mt) => [
      { q: "Wie aktuell sind die Mietwagenzahlen?", a: `Sie stammen aus einer Localrent-Suche vom ${m.date}. Die Preise ändern sich täglich; die Suche auf jeder Seite zeigt die heutigen Preise und Autos.` },
      { q: "Warum zeigt Zypern weniger Autos als alle Orte zusammen?", a: `Jeder Ort ist eine eigene Suche, und viele Vermieter liefern auf der ganzen Insel aus, daher taucht dasselbe Auto in mehreren Orten auf. Für Zypern steht die größte Ortssuche (${m.count} Autos); die Anteile zählen alle ${m.offers} Angebote der Orte zusammen.` },
      { q: "Werden Autovermietungen hier bewertet oder rezensiert?", a: "Nein. Veröffentlicht werden nur Zahlen aus der Suche und die Mietbedingungen. Jedes Angebot zeigt die eigenen Regeln des Vermieters zu Kaution, Versicherung und Stornierung." },
    ],
  },
} satisfies RentDict;
