// Golf, German. Same keys and signatures as en.ts.
// As in ../waterparks/de.ts and ../beaches/de.ts: neutral and impersonal (no "Sie"/"du"), "auf Zypern", "Paphos",
// "Larnaka", "Chlorakas", "die Lady's Mile"; prices as 36 €, clock times as 11:30 Uhr, lengths as 6.289 Meter. The golf
// words are those of German clubs: «Greenfee» (das), «Startzeit» for a tee time, «Golfcart» for a buggy (Cyprus price
// lists say «Buggy»), «Handicap-Nachweis», «Dresscode», «Leihschläger», «Bag», «Softspikes», «Abschlag», «Flight»,
// «Pitchgabel». A bay on a range is «Abschlagplatz», one hired by the hour «Box». Men and women are «Herren» and
// «Damen», as on a scorecard. Club, hotel, designer and street names and Instagram handles stay in Latin script.
import type { GolfDict, QA, S } from "./en";

export const golfDe = {
  nav: "Golf",
  /** /golf/: the courses, places to play without a handicap, two tables, general questions */
  index: {
    h1: "Golf auf Zypern",
    seoTitle: "Golf auf Zypern: Plätze, Greenfees und Handicap-Regeln",
    desc: "Golf auf Zypern: sechs 18-Loch-Plätze und vier Anlagen zum Spielen ohne Handicap. Greenfees 2027, Handicap-Grenzen, Dresscode, Leihschläger, Buchung.",
    lead: "Sechs 18-Loch-Plätze, die meisten bei Paphos, und vier Anlagen, auf denen man ohne Handicap und ohne eigene Schläger Bälle schlagen kann. Überall steht dabei, was es kostet, wer auf den Platz darf, was man anzieht und wie man bucht.",
    groups: { course: "18-Loch-Plätze", practice: "Ohne Handicap" },
    practiceP: "Eine Driving Range, ein kurzer Par-3-Platz und zwei Indoor-Simulatoren. Einen Nachweis will hier niemand sehen, und man kann gut herausfinden, ob einem Golf Spaß macht, bevor man eine ganze Runde bezahlt.",
    /** the card that leads to /golf/how-to-play/ */
    needH: "Was man zum Spielen braucht",
    needP: "Die Kurzfassung für einen 18-Loch-Platz. Im ausführlichen Ratgeber stehen auch eine Packliste und ein Plan für alle, die noch nie einen Schläger in der Hand hatten.",
    need: [
      "Ein Handicap: auf den strengsten Plätzen höchstens 28 für Herren und 36 für Damen, mit einem Nachweis zum Vorzeigen.",
      "Eine vorab gebuchte Startzeit: online, per E-Mail oder telefonisch.",
      "Ein Oberteil mit Kragen, Stoffshorts oder Stoffhose, Golfschuhe mit Softspikes. Kein Jeansstoff, keine Fußballkleidung.",
      "Schläger: Alle Plätze verleihen sie, für 10 bis 60 € pro Runde.",
      "80 bis 250 € für 18 Löcher auf den großen Plätzen, 50 € in Vikla.",
    ],
    needCta: "Zum ausführlichen Ratgeber",
    tableH: "Golfplätze im Vergleich",
    /** y: the year of the prices */
    tableNote: (y: S) => `Die Preise sind die eigenen Tarife der Clubs für einen Gast und 18 Löcher (${y}), von der günstigsten bis zur teuersten Saison. Ein Strich bedeutet, dass der Club dazu nichts veröffentlicht. Ein Klick auf einen Namen öffnet die Seite.`,
    cols: { club: "Platz", fee: "18 Löcher", hcp: "Handicap-Grenze", cert: "Nachweis", buggy: "Golfcart", clubs: "Leihschläger", place: "Lage", par: "Par und Länge" },
    table2H: "Wo man ohne Handicap spielen kann",
    table2Note: "Keine dieser Anlagen verlangt einen Handicap-Nachweis. Angegeben ist der niedrigste Preis, den wir gefunden haben, und was man dafür bekommt.",
    cols2: { club: "Anlage", what: "Was es ist", from: "Preis ab", clubs: "Schläger", place: "Lage" },
    howH: "Wie diese Seiten entstehen",
    how: [
      "Wir haben auf diesen Plätzen nicht im Auftrag des Portals gespielt und bewerten sie nicht. Jede Seite trägt die Regeln und Preislisten des Clubs, die Golfbroschüre des Tourismusministeriums und datierte Preislisten von Golfreise-Agenturen zusammen. Alle Quellen sind unten auf der Seite aufgeführt.",
      "Wo sich die Quellen widersprechen, zum Beispiel bei der Handicap-Grenze in Secret Valley, nennt die Seite beide Angaben und rät, beim Club nachzufragen.",
      "Die Liste umfasst die Gebiete unter Kontrolle der Republik Zypern. Golfreise-Agenturen verkaufen dieselben Runden günstiger als die Clubs zu ihren eigenen Tarifen, ein Vergleich vor der Buchung lohnt sich also.",
      "Die Fotos bleiben auf Instagram. Die Beiträge erscheinen auf der Seite erst nach einem Klick auf „Instagram-Posts ansehen“; bis dahin lädt die Seite nichts von Instagram.",
    ],
    faqH: "Golf auf Zypern: Fragen",
    faq: [
      { q: "Wie viele Golfplätze gibt es auf Zypern?", a: "Sechs 18-Loch-Plätze in den Gebieten unter Kontrolle der Republik: Aphrodite Hills, Eléa, Minthis und Secret Valley bei Paphos, Limassol Greens in Limassol und das kleinere Vikla in den Hügeln oberhalb von Limassol. Dazu kommt ein Par-3-Platz mit 9 Löchern, der Marios Golf Park in Chlorakas." },
      { q: "Was kostet eine Runde Golf?", a: "2027 zahlen Gäste 80 bis 120 € in Secret Valley, 105 bis 160 € in Minthis, 130 bis 160 € in Eléa, 115 bis 185 € in Limassol Greens und 148 bis 250 € in Aphrodite Hills. Bei den beiden letzten ist ein Sitzplatz im Golfcart dabei. Vikla verlangte 2026 50 €." },
      { q: "Kann man auf Zypern ohne Handicap Golf spielen?", a: "In Vikla ja, jederzeit. In Minthis können Spieler ohne Nachweis Startzeiten ab 11:30 Uhr buchen. Die anderen Plätze haben eine Handicap-Grenze, meist zwischen 28 und 45. Driving Ranges, der Akademieplatz in Aphrodite Hills, der Marios Golf Park und die Simulatoren stehen allen offen." },
      { q: "Wann ist die beste Zeit zum Golfen auf Zypern?", a: "Die Plätze sind das ganze Jahr geöffnet. Am angenehmsten und am teuersten ist es von März bis Mai und von Oktober bis November. Von Dezember bis Mitte Februar ist es mild und günstiger: in Secret Valley zum Beispiel 80 € statt 120 €. Im Juli und August am besten die früheste Startzeit oder den Abendtarif buchen." },
      { q: "Kann man bei Ayia Napa oder Protaras Golf spielen?", a: "Nein, im Osten der Insel gibt es keinen Platz, der Gästen offensteht. Am nächsten liegt ein Indoor-Simulator in Aradippou, gleich neben Larnaka. Die nächsten 18-Loch-Plätze, auf denen Gäste spielen können, sind Vikla und Limassol Greens im Bezirk Limassol." },
      { q: "Dürfen Besucher auf den britischen Militärbasen spielen?", a: "Der Joint Services Golf Club Dhekelia liegt innerhalb der Basis und steht der Allgemeinheit nicht offen. Einen weiteren Platz gibt es im Happy Valley bei Episkopi. Aktuelle Regeln für Besucher haben wir nicht gefunden, also vor der Fahrt beim Club nachfragen." },
    ] as QA[],
  },
  /** /golf/how-to-play/ */
  guide: {
    crumb: "Das braucht man",
    h1: "Was man zum Golfen auf Zypern braucht",
    seoTitle: "Golfen auf Zypern: Handicap, Dresscode und Buchung",
    desc: "Was man zum Golfen auf Zypern braucht: Handicap-Nachweis, Startzeit, Dresscode, Schläger, Golfcart, Preise und Storno. Mit einem Plan für völlige Anfänger.",
    lead: "Für 18 Löcher braucht man ein Handicap, eine gebuchte Startzeit, die richtige Kleidung und Schläger, eigene oder geliehene. Wer noch nie gespielt hat, braucht nichts davon und fängt auf einer Driving Range oder mit einer Golfstunde an. Hier kommt jeder Schritt, mit den Regeln der Clubs auf Zypern.",
    steps: [
      { h: "1. Das Handicap prüfen", p: [
        "Das Handicap ist eine Zahl, die zeigt, wie gut jemand spielt: je niedriger, desto besser. Die Clubs achten darauf, damit es auf der Runde zügig vorangeht. Die übliche Grenze auf Zypern liegt in Aphrodite Hills und Eléa bei 28 für Herren und 36 für Damen, in Minthis bei 36 für alle und in Limassol Greens bei 36 für Herren und 45 für Damen. Vikla hat keine Grenze. Zu Secret Valley widersprechen sich die Quellen, also beim Club nachfragen.",
        "Einen Nachweis mitbringen: eine Bescheinigung vom Heimatclub oder vom Verband, auf Papier oder in dessen App. Minthis verlangt einen aktuellen Nachweis von allen, die vor 11:30 Uhr spielen. In Aphrodite Hills und Eléa ist er empfohlen, aber nicht vorgeschrieben. Eine langsame Gruppe kann das Personal auf dem Platz allerdings auf die vorderen Abschläge schicken oder ohne Erstattung vom Platz bitten.",
      ] },
      { h: "2. Eine Startzeit buchen", p: [
        "Einfach auf den Platz gehen kann man nicht: Man bucht eine feste Uhrzeit für den Start, die Startzeit oder Tee Time. Alle 9 Minuten startet eine Gruppe, der sogenannte Flight, mit höchstens vier Spielern, und wer zu zweit kommt, kann mit einem anderen Paar zusammengelegt werden. Gebucht wird auf der Website des Clubs, per E-Mail oder telefonisch. Im Frühjahr, im Oktober und im November am besten weit im Voraus, sonst reichen ein paar Tage.",
        "Bereithalten sollte man die Namen aller Spieler, ihre Handicaps und die Wünsche für den Verleih: Schläger, Golfcart oder Trolley. Leihschläger und Golfcart am besten zusammen mit der Startzeit reservieren, denn es gibt nur eine begrenzte Zahl davon.",
      ] },
      { h: "3. Passend anziehen", p: [
        "Alle großen Plätze haben einen Dresscode und können Gäste abweisen, die sich nicht daran halten. Getragen wird ein Oberteil mit Kragen und Ärmeln; Damen dürfen ärmellos spielen, wenn ein Kragen da ist. Shorts, Hosen und Röcke sollten aus Stoff und ordentlich geschnitten sein, Shorts etwa knielang. Jeansstoff, Trainingsanzüge, Fußballtrikots, Strandkleidung und Sandalen sind nicht erlaubt.",
        "Dazu gehören Golfschuhe mit Softspikes oder ohne Spikes. Metallspikes sind verboten. Minthis lässt auch saubere Turnschuhe zu, Eléa nicht. Auf der Driving Range oder in der Golfstunde genügen meist normale bequeme Kleidung und Turnschuhe.",
      ] },
      { h: "4. Schläger, Bälle und Golfcart", p: [
        "Jeder Spieler braucht ein eigenes Bag, also eine eigene Golftasche mit Schlägern: Einen Satz zu teilen ist in Aphrodite Hills, Minthis und Limassol Greens nicht erlaubt. Ein Leihset kostet auf den großen Plätzen 40 bis 60 € pro Runde, in Vikla 10 €. Bälle und Tees gibt es im Pro-Shop, und zwar besser mehr, als man zu brauchen glaubt.",
        "Ein Sitzplatz im Golfcart, auf den Preislisten „Buggy“, ist in Aphrodite Hills und Limassol Greens im Preis enthalten, in Aphrodite Hills ist das Golfcart zugleich Pflicht. Anderswo kostet ein Golfcart für zwei etwa 45 bis 50 €, in Vikla 30 €, und man darf auch zu Fuß gehen, mit einem Trolley für 5 bis 20 €. Wer fährt, muss mindestens 18 sein; Minthis verlangt außerdem einen Führerschein.",
      ] },
      { h: "5. Die Kosten kennen", p: [
        "Die Gebühr für eine Runde heißt Greenfee. Sie hängt von der Saison ab: Von März bis Mai und von Mitte September bis November ist es teuer, im Winter und im Sommer günstiger. 2027 verlangen die großen Plätze 80 bis 250 € für 18 Löcher.",
        "Weniger zahlt man für neun Löcher oder für einen späten Start zum sogenannten Twilight-Tarif, oft ab 14 Uhr. Junioren zahlen etwa 30 % bis zwei Drittel des Erwachsenenpreises. Manche Clubs verlangen den vollen Betrag im Voraus: In Minthis ist er 14 Tage vor der Runde fällig.",
      ] },
      { h: "6. Die Stornobedingungen lesen", p: [
        "Sie unterscheiden sich stark. Eléa erstattet bis 4 Tage vor der Runde. In Minthis sind es 14 Tage, oder 48 Stunden, wenn man weniger als zwei Wochen vorher gebucht hat. In Aphrodite Hills und Limassol Greens sind es 30 Tage, bei einer Buchung innerhalb eines Monats vor der Runde 7 Tage und innerhalb einer Woche 24 Stunden. Wer nicht erscheint, muss damit rechnen, alles zu bezahlen.",
        "Ist der Platz wegen des Wetters geschlossen, geben die Clubs meist einen Gutschein für eine andere Runde statt Geld.",
      ] },
      { h: "7. Am Spieltag", p: [
        "45 bis 60 Minuten vorher da sein: im Pro-Shop anmelden, Schläger abholen, auf der Range ein paar Bälle schlagen. Eine Runde dauert etwa viereinhalb Stunden. Wasser, Kopfbedeckung und Sonnencreme gehören auch im Frühjahr dazu.",
        "Unterwegs gilt: Anschluss an die Gruppe davor halten, nach einem Bunkerschlag den Sand harken und auf dem Grün die Pitchmarken ausbessern, also die Dellen vom eigenen Ball. Kinder spielen mit einem Erwachsenen: unter 12 Jahren in Aphrodite Hills und Limassol Greens, unter 15 in Eléa und unter 16 in Minthis.",
      ] },
    ],
    packH: "Was in die Tasche gehört",
    pack: [
      "Handicap-Nachweis, auf Papier oder in der App des Verbands",
      "Buchungsbestätigung",
      "Oberteil mit Kragen, Stoffshorts oder Stoffhose",
      "Golfschuhe mit Softspikes oder ohne Spikes",
      "Schläger im eigenen Bag oder ein reserviertes Leihset",
      "Bälle, Tees, Golfhandschuh und Pitchgabel",
      "Wasser, Kopfbedeckung, Sonnenbrille und Sonnencreme",
      "Führerschein, falls man in Minthis ein Golfcart möchte",
    ],
    firstH: "Noch nie gespielt? Hier anfangen",
    firstP: "Für den ersten Versuch braucht man weder Handicap noch Schläger noch besondere Kleidung. Eine einfache Reihenfolge, die funktioniert:",
    /** the numbered plan for beginners; `to`: slug of the page the step links to */
    first: [
      { t: "Einen Korb Bälle schlagen", p: "Auf der Range von Limassol Greens werden Schläger kostenlos verliehen, man zahlt nur die Bälle. In The Range in Peyia mietet man eine Box stundenweise und teilt sie sich mit bis zu sechs Personen.", to: "limassol-greens" },
      { t: "Eine Golfstunde nehmen", p: "Die Clubs unterrichten auch völlige Anfänger, auf Englisch, in Vikla auch auf Russisch. Vikla verlangt 30 € pro Stunde für einen Erwachsenen, Eléa ab 80 €, Minthis 85 € für 45 Minuten.", to: "vikla-golf" },
      { t: "Einen kurzen Platz spielen", p: "Der Akademieplatz mit sechs Löchern in Aphrodite Hills und die neun kurzen Löcher im Marios Golf Park sind genau dafür gemacht. Ein Handicap ist nicht nötig.", to: "marios-golf-park" },
      { t: "Auf einen 18-Loch-Platz gehen", p: "Vikla nimmt Spieler jeder Spielstärke auf. In Minthis kann man ab 11:30 Uhr ohne Nachweis buchen, muss aber das Tempo halten. Am besten den Trainer fragen, ob man schon so weit ist.", to: "minthis-golf-club" },
    ],
    termsH: "Golfwörter auf der Preisliste",
    terms: [
      { t: "Greenfee", d: "der Preis einer Runde für Gäste" },
      { t: "Startzeit (Tee Time)", d: "die Uhrzeit, zu der die eigene Gruppe startet" },
      { t: "Twilight", d: "ein günstigerer später Start; gespielt wird, bis es dunkel ist" },
      { t: "Buggy (Golfcart)", d: "ein Elektrowagen für zwei Spieler und zwei Bags" },
      { t: "Trolley", d: "ein kleiner Wagen für ein Bag, zum Ziehen oder mit eigenem Antrieb" },
      { t: "Par", d: "wie viele Schläge ein guter Spieler für ein Loch oder den ganzen Platz braucht" },
      { t: "Driving Range", d: "eine Wiese, auf der man lange Schläge übt und die Bälle bezahlt" },
      { t: "Pro-Shop", d: "Laden und Empfang des Clubs, hier meldet man sich an" },
    ],
    faqH: "Vor der ersten Runde: Fragen",
    faq: [
      { q: "Braucht man auf Zypern einen Handicap-Nachweis?", a: "Wer einen hat, sollte ihn mitnehmen. Minthis verlangt ihn vor 11:30 Uhr, Aphrodite Hills und Eléa empfehlen ihn, Limassol Greens setzt die Grenze bei 36 für Herren und 45 für Damen, und Vikla fragt nicht danach." },
      { q: "Kann ein völliger Anfänger auf einem 18-Loch-Platz spielen?", a: "Ohne Bedingungen nur in Vikla. Die anderen Clubs bitten Anfänger, mit einer Golfstunde, einer Driving Range oder einem kurzen Platz zu beginnen, damit hinter ihnen niemand warten muss." },
      { q: "Was passiert, wenn man in Jeans oder T-Shirt kommt?", a: "Es kann sein, dass man nicht auf den Platz gelassen wird. Pro-Shops verkaufen Oberteile und Shorts, günstiger ist es aber, ein Poloshirt und schlichte Shorts einzupacken." },
      { q: "Muss man eigene Schläger mitbringen?", a: "Nein. Alle Plätze verleihen Schlägersätze. Bei der Buchung angeben, ob man Herren-, Damen- oder Juniorenschläger braucht, für Rechtshänder oder für Linkshänder." },
      { q: "Kann man zu Fuß gehen, statt ein Golfcart zu nehmen?", a: "In Eléa, Minthis, Secret Valley und Vikla ja. In Aphrodite Hills ist ein Golfcart Pflicht, der Sitzplatz ist dort schon im Preis enthalten." },
    ] as QA[],
    checked: (d: S) => `Stand der Regeln und Preise: ${d}. Die Clubs ändern sie jede Saison, also die Bedingungen in der eigenen Buchung lesen.`,
    note: "Die Regeln der einzelnen Clubs stehen auf ihren Seiten.",
    cta: "Alle Golfplätze",
  },
  /** home page tile and block */
  portal: {
    /** n: number of places in the section */
    d: (n: S) => `Golf an ${n} Orten, vom Meisterschaftsplatz bis zum Simulator: Preise, Handicap-Grenzen und was man mitbringt.`,
    k: "Golf",
    h: "Fairways über dem Meer",
    s: (_n: S) => "Orte zum Golfspielen",
    p: (v: { n: S; courses: S }) => `${v.courses} Plätze mit 18 Löchern, eine Driving Range, ein Par-3-Platz und zwei Simulatoren: Greenfees für 2027, Handicap-Grenzen, Dresscode und wie man bucht.`,
    cta: "Alle Golfplätze",
    alt: "Sonnenlicht über einem Bunker und Olivenbäumen auf dem Golfplatz von Aphrodite Hills",
  },
  ui: {
    factsH: "Auf einen Blick",
    /** heading of the checklist on a club's page */
    needH: "Was man hier zum Spielen braucht",
    /** row labels of that checklist */
    need: { handicap: "Handicap", book: "Buchung", price: "Preis", wear: "Kleidung", clubs: "Schläger und Golfcart", age: "Kinder", cancel: "Stornierung" } as Record<S, S>,
    guideLink: "Was man zum Golfen auf Zypern braucht: der ausführliche Ratgeber",
    since: "Seit",
    place: "Lage",
    address: "Adresse",
    kind: "Art",
    price: "Preis",
    hours: "Öffnungszeiten",
    par: "Par und Länge",
    designer: "Architekt",
    extras: "Was es gibt",
    map: "In Google Maps öffnen",
    website: "Website",
    booking: "Startzeit buchen",
    phone: "Telefon",
    checked: (d: S) => `Stand: ${d}. Preise und Regeln ändern sich jede Saison: vor dem Besuch am besten auf der Website des Clubs nachsehen oder dort anrufen.`,
    photosH: (n: S) => `${n} auf Instagram`,
    own: "Beitrag des Clubs",
    guest: "Beitrag eines Besuchers",
    load: "Instagram-Posts ansehen",
    frame: (by: S) => `Instagram-Beitrag von @${by}`,
    faqH: (n: S) => `${n}: Fragen`,
    sourcesH: "Quellen",
    sourcesNote: "Wir haben hier nicht selbst gespielt. Diese Seite ist aus den unten genannten Quellen zusammengestellt, in eigenen Worten.",
    kindSrc: {
      own: "Website oder Seiten des Clubs", official: "offizielle Quelle", map: "Karte", site: "Website", instagram: "Instagram-Beitrag",
      review: "Bewertung", guide: "Reiseführer", listing: "Preisliste oder Verzeichniseintrag", news: "Zeitungsartikel",
    } as Record<S, S>,
    feature: {
      range: "Driving Range", lessons: "Golfunterricht", "academy-course": "Kurzer Übungsplatz", simulator: "Simulator", floodlit: "Löcher mit Flutlicht", food: "Essen", "mini-golf": "Minigolf",
    } as Record<S, S>,
    /** m: par, l: length in metres */
    parLen: (m: S, l: S) => `Par ${m}, ${l} m`,
    /** men / women */
    hcp: (m: S, w: S) => `${m} Herren, ${w} Damen`,
    hcpOpen: "Keine Grenze",
    hcpAsk: "Beim Club erfragen",
    cert: { required: "Pflicht", bring: "Empfohlen", no: "Nicht nötig" } as Record<S, S>,
    included: "Inklusive",
    /** chips on the cards; p: price or price range */
    feeChip: (p: S) => `18 Löcher ${p}`,
    hcpChip: (m: S, w: S) => `Handicap bis ${m} / ${w}`,
    noHcpChip: "Ohne Handicap",
    buggyChip: "Golfcart inklusive",
    clubsChip: "Schläger inklusive",
    /** what the lowest price of a practice place buys; p: the price */
    unit: { bay: (p: S) => `${p} pro Box und Stunde`, room: (p: S) => `${p} pro Raum und Stunde`, nine: (p: S) => `${p} für 9 Löcher` } as Record<S, (p: S) => S>,
    moreH: "Mehr Golf auf Zypern",
    weatherLink: (n: S) => `Wetter in ${n} nach Monaten`,
    rentLink: (n: S) => `Mietwagen in ${n}`,
  },
} satisfies GolfDict;
