// German. Same keys and signatures as en.ts. Neutral, impersonal style throughout (no "Sie"/"du": "man", passive, nouns).
// Place names are used as given ("in Paphos"). Sea point names can carry an article ("Bucht von Morfou"), so sentences
// put them after a colon or in parentheses instead of after a preposition.
import type { Dict, P, S, Feel } from "./en";

const MN = ["Januar", "Februar", "März", "April", "Mai", "Juni", "Juli", "August", "September", "Oktober", "November", "Dezember"];
const inM = (m: number) => `im ${MN[m]}`;
const span = (a: number, b: number) => `von ${MN[a]} bis ${MN[b]}`;
const list = (xs: string[]) => (xs.length < 2 ? xs.join("") : `${xs.slice(0, -1).join(", ")} und ${xs[xs.length - 1]}`);
const cap = (s: string) => s.charAt(0).toUpperCase() + s.slice(1);
const FEEL: Record<Feel, string> = { hot: "heiß", vwarm: "sommerlich warm", warm: "warm", mild: "mild", cool: "kühl", cold: "kalt" };

export const de = {
  site: "Wetter auf Zypern",
  country: "Zypern",
  home: "Zypern",
  weather: "Wetter",
  months: ["Jan", "Feb", "Mär", "Apr", "Mai", "Jun", "Jul", "Aug", "Sep", "Okt", "Nov", "Dez"],
  monthName: MN,
  mon: MN,
  inM,
  span,
  list,

  metrics: { tx: "Tag", tn: "Nacht", sea: "Meer", rd: "Regentage", pr: "Niederschlag", rh: "Luftfeuchtigkeit", uv: "UV-Index" },
  units: { tx: "°C", tn: "°C", sea: "°C", rd: "Tage", pr: "mm", rh: "%", uv: "" },
  kind: ["", "Dorf", "Kleinstadt", "Stadt"],
  alt: (a: number) => `${a} m über dem Meeresspiegel`,
  coast: "an der Küste",
  inland: (km: number) => `${km} km vom Meer entfernt`,
  m: "m",
  stat: { tx: "tagsüber", tn: "nachts", sea: "Meer", rd: "Regentage", dl: "Stunden Tageslicht", uv: "UV-Index" },
  seaAt: (n: S) => `Meer bei ${n}`,
  best: "Beste Monate", beach: "Strand", hike: "Wandern", sights: "Besichtigungen", none: "keine",
  homeTitle: "Wetter auf Zypern nach Monaten",
  homeH1: "Wetter auf Zypern: aktuell und nach Monaten",
  homeLead: "Typische Tages- und Nachttemperaturen, Wassertemperatur und Regen für jede Stadt und jedes Dorf auf Zypern.",
  monthTitle: (m: number) => `Wetter auf Zypern ${inM(m)}`,
  placeTitle: (n: S) => `Wetter in ${n}: aktuell und nach Monaten`,
  mapLabel: (m: number) => `Karte von Zypern, typisches Wetter ${inM(m)}`,
  search: "Stadt oder Dorf suchen",
  monthWord: "Monat",
  places: (n: number) => `${n} Städte und Dörfer`,
  cols: ["Ort", "Tag °C", "Nacht °C", "Meer °C", "Regentage", "Niederschlag, mm", "Tage ≥35 °C"],
  yearCols: ["Monat", "Tag °C", "Nacht °C", "Meer °C", "Regentage", "Niederschlag, mm", "Tageslicht, h", "UV-Index"],
  islandRow: ["Monat", "Küste, Tag °C", "Küste, Nacht °C", "Meer °C", "Nikosia, Tag °C", "Troodos, Tag °C", "Regentage an der Küste", "UV-Index, Küste"],
  byMonth: "Monat für Monat", allMonths: "Alle Monate", allPlaces: "Alle Städte und Dörfer", nearby: "In der Nähe",
  troodos: "Troodos",
  source: (period: S, seaPeriod: S) => `Luft: Tageswerte der Jahre ${period} aus der ECMWF-Reanalyse und dem ECMWF-Vorhersagearchiv über Open-Meteo, im 0,2°-Raster (etwa 20 km), umgerechnet auf die Höhe jedes Ortes (−0,65 °C pro 100 m). Nachttemperatur und Niederschlag sind an den langjährigen Mittelwerten von 8 Stationen des zyprischen Wetterdienstes kalibriert (Paphos, Polis, Limassol, Larnaka, Paralimni, Athalassa, Saittas, Prodromos). Meer: Open-Meteo Marine, ${seaPeriod}, 13 Punkte entlang der Küste. Orte: OpenStreetMap-Mitwirkende. Es handelt sich um typische Monatswerte, nicht um eine Vorhersage.`,

  uvSource: (p: S) => `UV-Index: CAMS (Copernicus) über Open-Meteo, ${p}, typischer Höchstwert am Mittag.`,
  ui: {
    skip: "Zum Inhalt springen",
    sections: "Bereiche",
    language: "Sprache",
    breadcrumbs: "Brotkrümelnavigation",
    about: "Über die Website",
    links: { best: "Beste Reisezeit", sea: "Wassertemperatur", method: "Wie die Daten entstehen", privacy: "Datenschutz" },
  },

  story: {
    /** a: advice level 0 none, 1 sunscreen, 2 full protection. */
    uv: (uv: S, level: S, a: 0 | 1 | 2) => `Mittags liegt der UV-Index bei etwa ${uv} (${level})${["", ", Sonnencreme ist sinnvoll", ", Sonnencreme, Hut und Sonnenbrille sind nötig"][a]}.`,
    intro: (n: S, m: number, feel: Feel, tx: S, tn: S) =>
      `${cap(inM(m))} ist es in ${n} tagsüber ${FEEL[feel]} mit etwa ${tx} °C, nachts sind es ${tn} °C.`,
    hot: (days: S) => `An etwa ${days} Tagen im Monat steigt die Temperatur über 35 °C – die Mittagsstunden verbringt man besser im Schatten.`,
    frost: (nights: S) => `In etwa ${nights} Nächten ist mit Frost zu rechnen.`,
    coldNights: "Die Nächte sind kalt, eine warme Jacke gehört ins Gepäck.",
    noRain: "Regen fällt fast nie.",
    rareRain: (rd: S) => `Regen ist selten: ${rd} Regentage in einem typischen Monat.`,
    rain: (rd: S, pr: S) => `An etwa ${rd} Tagen ist mit Regen zu rechnen, insgesamt ${pr} mm.`,
    sea: (o: { near: boolean; point: S; km: S; t: S; q: 0 | 1 | 2 | 3 }) =>
      `${o.near ? "Das Meer hat" : `Am nächsten Küstenabschnitt (${o.point}, ${o.km} km entfernt) hat das Meer`} ${o.t} °C – ${["badewannenwarm", "angenehm zum Schwimmen", "erfrischend, etwas für Abgehärtete", "für die meisten zu kalt zum Baden"][o.q]}.`,
  },
  islandStory: (o: { m: number; tx: S; tn: S; sea: S; rd?: S; nic: S; mt: S }) =>
    `${cap(inM(o.m))} sind es an der Küste Zyperns tagsüber typischerweise ${o.tx} °C und nachts ${o.tn} °C. Das Meer hat etwa ${o.sea} °C, ${o.rd ? `im Schnitt gibt es ${o.rd} Regentage` : "Regen fällt fast nie"}. In Nikosia werden es tagsüber ${o.nic} °C, im Troodos-Gebirge ${o.mt} °C.`,

  homePage: {
    seoTitle: "Wetter auf Zypern: aktuell, nach Monaten, Wassertemperatur",
    seoDesc: (n: number) => `Wetter auf Zypern aktuell und Monat für Monat: Tages- und Nachttemperatur, Wassertemperatur und Regen für ${n} Orte, dazu die besten Monate für den Strand.`,
    tableH: "Wetter auf Zypern nach Monaten",
    tableCap: "Typisches Wetter auf Zypern nach Monaten: Tages- und Nachttemperatur an der Küste, Wassertemperatur, Nikosia, Troodos-Gebirge und Regentage",
    briefH: "Das Klima Zyperns im Überblick",
    brief: (o: { julTx: S; janTx: S; dry: S; swim: S; julNic: S; julMt: S; n: number }) => [
      `Das Klima Zyperns gehört zu den wärmsten im Mittelmeerraum: lange, trockene Sommer und milde, regenreichere Winter. An der Küste sind es im Juli tagsüber etwa ${o.julTx} °C, im Januar ${o.janTx} °C. ${cap(o.dry)} regnet es kaum, und ${o.swim} ist das Meer wärmer als 22 °C.`,
      `Das Wetter hängt stark vom Ort ab. Nikosia im Landesinneren ist im Sommer mehrere Grad heißer als die Küste, mit ${o.julNic} °C im Juli. Im Troodos-Gebirge (bis 1952 m) ist es mit ${o.julMt} °C im Juli kühler, und im Winter fällt dort Schnee. Deshalb hat jeder der ${o.n} Orte hier eine eigene Seite mit dem aktuellen Wetter, einer Vorhersage und dem typischen Wetter Monat für Monat, angepasst an Höhe und Entfernung zum Meer.`,
    ],
    guides: { best: "Beste Reisezeit für Zypern", sea: "Wassertemperatur nach Monaten und Stränden", method: "Wie unsere Daten entstehen" },
    faqTitle: "Wetter auf Zypern: häufige Fragen",
  },

  monthPage: {
    seoTitle: (m: number) => `Wetter auf Zypern ${inM(m)}: Wassertemperatur, Regen`,
    seoDesc: (o: { m: number; tx: S; tn: S; sea: S; rd: S }) => `Wetter auf Zypern ${inM(o.m)}: an der Küste tagsüber ${o.tx} °C, nachts ${o.tn} °C, Meer ${o.sea} °C, ${o.rd} Regentage. Die wärmsten Orte und Strände.`,
    swim: (m: number) => `Wo das Meer ${inM(m)} am wärmsten ist`,
    warmest: (m: number) => `Die wärmsten Orte ${inM(m)}`,
    table: (m: number) => `Urlaubsorte und Städte ${inM(m)}`,
    tableCap: (title: S) => `${title}: Tages- und Nachttemperatur, Meer, Regen und heiße Tage`,
    seaLink: "Wassertemperatur in allen Monaten",
    faqTitle: (m: number) => `Zypern ${inM(m)}: häufige Fragen`,
  },

  placePage: {
    seoTitles: (n: S) => [`Wetter in ${n}: aktuell und nach Monaten · Zypern`, `Wetter in ${n}: aktuell und nach Monaten`, `Wetter in ${n} nach Monaten`],
    desc: (o: { n: S; warm: number; warmTx: S; cool: number; coolTx: S; sea?: S }) =>
      `Wetter in ${o.n}: aktuell, 7 Tage und Monat für Monat. Tagsüber ${o.warmTx} °C im ${MN[o.warm]}, ${o.coolTx} °C im ${MN[o.cool]}${o.sea ? `, Meer bis ${o.sea} °C` : ""}. Beste Reisemonate.`,
    byMonth: (n: S) => `${n} nach Monaten`,
    inMonth: (n: S, m: number) => `${n} ${inM(m)}`,
    chartH: "Temperatur, Meer und Regen im Jahresverlauf",
    chartLegend: ["Tag", "Nacht", "Meer", "Regentage"],
    bestLink: "Beste Reisezeit für Zypern",
    seaLine: (label: S, jul: S, jan: S) => `${label}: ${jul} °C im Juli, ${jan} °C im Januar`,
    nearbyNote: "Tagsüber im Juli / Januar",
    tableH: (n: S) => `Klima in ${n} nach Monaten`,
    tableCap: (n: S) => `${n}: typische Tages- und Nachttemperatur, Wassertemperatur, Regen und Tageslicht nach Monaten`,
    faqTitle: (n: S) => `Wetter in ${n}: häufige Fragen`,
  },

  now: {
    now: (n: S) => `Jetzt in ${n}`, updated: (t: S) => `Aktualisiert um ${t} Uhr (zyprische Zeit)`, feels: "Gefühlt", today: "Heute",
    wind: "Wind", gusts: "Böen", kmh: "km/h", hum: "Luftfeuchtigkeit", rain: "Regen heute", mm: "mm", uv: "UV-Index", sea: "Meer", seaAt: (n: S) => `Meer bei ${n}`, waves: "Wellen",
    sun: "Tageslicht", hourly: "Nächste 24 Stunden", week: "7 Tage", nowH: "Jetzt",
    dirs: ["N", "NO", "O", "SO", "S", "SW", "W", "NW"],
    uvw: ["niedrig", "mäßig", "hoch", "sehr hoch", "extrem"], max: "max.",
    normal: (d: number, m: number, n: S) => Math.abs(d) < 1.5 ? `Etwa normal für ${MN[m]}: Die übliche Höchsttemperatur liegt bei ${n}°.` : `${Math.round(Math.abs(d))}° ${d > 0 ? "wärmer" : "kühler"} als sonst ${inM(m)} (${n}°).`,
    rainNext: (h: S, tomorrow: boolean) => `Regen wahrscheinlich ${tomorrow ? "morgen " : ""}ab etwa ${h} Uhr.`, rainNow: "Es regnet gerade.", dry: "In den nächsten 24 Stunden ist kein Regen zu erwarten.",
    error: "Die aktuelle Vorhersage konnte nicht geladen werden.", retry: "Erneut versuchen", loading: "Aktuelle Vorhersage wird geladen …",
    source: "Vorhersage: Open-Meteo.com (ECMWF und nationale Wetterdienste), CC BY 4.0. Aktualisierung alle 15 Minuten.",
    strip: "Das Wetter jetzt",
    official: { h: "Offizielle Vorhersagen des zyprischen Wetterdienstes", forecast: "Wettervorhersage für Zypern", sea: "Seewetterbericht", issued: ", Ausgabe:", note: "Die Berichte sind auf Englisch, alle Zeiten in zyprischer Ortszeit. Die neueste Ausgabe ist hervorgehoben.", all: "Alle Vorhersagen" },
    wmo: {
      0: "Klar", 1: "Überwiegend klar", 2: "Teilweise bewölkt", 3: "Bedeckt", 45: "Nebel", 48: "Gefrierender Nebel",
      51: "Leichter Nieselregen", 53: "Nieselregen", 55: "Starker Nieselregen", 56: "Gefrierender Nieselregen", 57: "Gefrierender Nieselregen",
      61: "Leichter Regen", 63: "Regen", 65: "Starker Regen", 66: "Gefrierender Regen", 67: "Gefrierender Regen",
      71: "Leichter Schneefall", 73: "Schneefall", 75: "Starker Schneefall", 77: "Schneegriesel",
      80: "Leichte Schauer", 81: "Schauer", 82: "Starke Schauer", 85: "Schneeschauer", 86: "Starke Schneeschauer",
      95: "Gewitter", 96: "Gewitter mit Hagel", 99: "Gewitter mit Hagel",
    } as Record<number, string>,
  },

  faq: {
    place: {
      uvQ: (p: P) => `Wie stark ist die Sonne in ${p.n}?`,
      /** m: month the sun is strongest; high: month phrase when the UV index is 6 or more (may be missing). */
      uvA: (o: { m: number; uv: S; level: S; high?: S }) =>
        `Am stärksten ist die Sonne ${inM(o.m)}: Mittags erreicht der UV-Index etwa ${o.uv} (${o.level}).` + (o.high ? ` Bei 6 oder mehr liegt er ${o.high}, dann sind Sonnencreme, Hut und Sonnenbrille nötig.` : " Starker Sonnenschutz ist selten nötig."),
      bestQ: (p: P) => `Wann ist die beste Reisezeit für ${p.n}?`,
      bestA: (o: { beach?: S; hike?: S; sights?: S; warm: number; tx: S; cold: number; tn: S }) => {
        const parts = [o.beach && `für den Strand ${o.beach}`, o.hike && `für Spaziergänge und Wanderungen ${o.hike}`, o.sights && `für Besichtigungen ${o.sights}`].filter(Boolean);
        return parts.length
          ? `Nach dem typischen Wetter ist die beste Zeit ${parts.join("; ")}. Wärmster Monat ist der ${MN[o.warm]} mit ${o.tx} °C tagsüber.`
          : `Der wärmste Monat ist der ${MN[o.warm]} (${o.tx} °C tagsüber), der kälteste der ${MN[o.cold]} (${o.tn} °C nachts).`;
      },
      hotQ: (p: P) => `Wie heiß wird es im Sommer in ${p.n}?`,
      hotA: (o: { m: number; tx: S; tn: S; hot?: S }) =>
        `Der ${MN[o.m]} ist der heißeste Monat, mit durchschnittlich ${o.tx} °C tagsüber und ${o.tn} °C nachts.` + (o.hot ? ` An etwa ${o.hot} Tagen in diesem Monat steigt die Temperatur über 35 °C.` : " Über 35 °C wird es selten."),
      seaQ: (p: P, near: boolean) => `Wann ist das Meer bei ${p.n} warm genug zum Baden?`,
      seaA: (o: { p: P; near: boolean; point: S; km: S; swim?: S; warm: number; max: S; min: S }) =>
        `${o.near ? `Bei ${o.p.n} ist das Meer` : `Am nächsten Küstenabschnitt (${o.point}, ${o.km} km von ${o.p.n} entfernt) ist das Meer`} ${o.swim ? `${o.swim} wärmer als 22 °C` : "nie wärmer als 22 °C"}. Am wärmsten ist es im ${MN[o.warm]} mit etwa ${o.max} °C, im Winter kühlt es auf ${o.min} °C ab.`,
      rainQ: (p: P) => `Wann regnet es in ${p.n}?`,
      rainA: (o: { m: number; rd: S; pr: S; dry?: S }) =>
        `Der ${MN[o.m]} ist der regenreichste Monat, mit Regen an etwa ${o.rd} Tagen und insgesamt ${o.pr} mm.` + (o.dry ? ` ${cap(o.dry)} regnet es kaum.` : ""),
      winterQ: (p: P) => `Wie kalt ist es im Winter in ${p.n}?`,
      winterA: (o: { m: number; tx: S; tn: S; frost?: S; snow: boolean }) =>
        `Der kälteste Monat ist der ${MN[o.m]} mit etwa ${o.tx} °C tagsüber und ${o.tn} °C nachts.` + (o.frost ? ` Pro Winter gibt es etwa ${o.frost} Frostnächte${o.snow ? ", und in den Bergen fällt Schnee" : ""}.` : " Frost gibt es praktisch nie."),
    },
    month: {
      uvQ: (m: number) => `Wie stark ist die Sonne ${inM(m)} auf Zypern?`,
      /** level: UV level word; a: advice 0 none, 1 sunscreen, 2 full protection. */
      uvA: (o: { m: number; uv: S; level: S; a: 0 | 1 | 2 }) =>
        `Mittags erreicht der UV-Index an der Küste ${inM(o.m)} etwa ${o.uv} (${o.level}). ${["Sonnenschutz ist kaum nötig.", "Wer den ganzen Tag draußen verbringt, sollte Sonnencreme benutzen.", "Sonnencreme, Hut und Sonnenbrille sind nötig, um die Mittagszeit sucht man besser den Schatten."][o.a]}`,
      swimQ: (m: number) => `Kann man ${inM(m)} auf Zypern baden?`,
      swimA: (o: { m: number; v: 0 | 1 | 2; sea: S; warm: { name: string; t: S }; cool: { name: string; t: S } }) =>
        `${["Ja", "Ja, wenn man erfrischendes Wasser nicht scheut", "Den meisten ist es zu kalt"][o.v]}: Das Meer hat ${inM(o.m)} etwa ${o.sea} °C. Am wärmsten: ${o.warm.name} (${o.warm.t} °C), am kühlsten: ${o.cool.name} (${o.cool.t} °C).`,
      rainQ: (m: number) => `Regnet es ${inM(m)} auf Zypern?`,
      rainA: (o: { m: number; rd?: S }) => o.rd
        ? `An der Küste gibt es ${inM(o.m)} im Schnitt ${o.rd} Regentage; im Troodos-Gebirge regnet es mehr als an der Küste.`
        : `Kaum: An der Küste gibt es ${inM(o.m)} im Schnitt weniger als einen Regentag.`,
      warmQ: (m: number) => `Wo ist es ${inM(m)} auf Zypern am wärmsten?`,
      warmA: (o: { town: { name: string; t: S }; tx: S; nic: S; mt: S }) =>
        `Unter den Städten ist es in ${o.town.name} tagsüber am wärmsten, mit etwa ${o.town.t} °C. An der Küste sind es typischerweise ${o.tx} °C, in Nikosia ${o.nic} °C und im Troodos-Gebirge ${o.mt} °C.`,
      packQ: (m: number) => `Was sollte man für Zypern ${inM(m)} einpacken?`,
      packA: (o: { tx: S; tn: S; wear: 0 | 1 | 2 | 3 }) =>
        `An der Küste sind es tagsüber etwa ${o.tx} °C und nachts ${o.tn} °C. Ins Gepäck gehören daher ${["leichte Sommerkleidung, ein Hut und Sonnencreme; auch die Abende bleiben heiß", "Sommerkleidung für den Tag und etwas Leichtes zum Überziehen für den Abend", "ein T-Shirt für den Tag und ein Pullover oder eine leichte Jacke für die Nacht", "eine warme Jacke und geschlossene Schuhe, vor allem für die Nacht und die Berge"][o.wear]}.`,
    },
    home: {
      uvQ: "Wie hoch ist der UV-Index auf Zypern?",
      /** max/min: months with the highest and lowest midday UV on the coast; high: month phrase when it is 6 or more. */
      uvA: (o: { max: number; maxUv: S; min: number; minUv: S; high: S }) =>
        `An der Küste ist der UV-Index mittags ${inM(o.max)} am höchsten, mit etwa ${o.maxUv}, und ${inM(o.min)} am niedrigsten, mit etwa ${o.minUv}. Bei 6 oder mehr liegt er ${o.high}, dann sind Sonnencreme, Hut und Sonnenbrille nötig.`,
      bestQ: "Wann ist die beste Reisezeit für Zypern?",
      bestA: (o: { beach: S; mild: S }) => `Für einen Strandurlaub reist man am besten ${o.beach}: Das Meer ist wärmer als 22 °C und die Hitze erträglich. Für Wanderungen und Besichtigungen eignet sich die Zeit ${o.mild}, wenn es an der Küste tagsüber 17–29 °C hat und wenig regnet.`,
      seaQ: "Wann ist das Meer auf Zypern am wärmsten?",
      seaA: (o: { m: number; sea: S; swim: S }) => `Am wärmsten ist das Meer ${inM(o.m)} mit etwa ${o.sea} °C, wärmer als 22 °C bleibt es ${o.swim}.`,
      hotQ: "Welcher Monat ist auf Zypern am heißesten?",
      hotA: (o: { m: number; tx: S; tn: S; nic: S }) => `Der ${MN[o.m]}: An der Küste sind es etwa ${o.tx} °C tagsüber und ${o.tn} °C nachts, in Nikosia tagsüber ${o.nic} °C.`,
      snowQ: "Schneit es auf Zypern?",
      snowA: (o: { tx: S; tn: S; frost: S }) => `An der Küste praktisch nie. Im Winter schneit es im Troodos-Gebirge: Dort sind es im Januar tagsüber etwa ${o.tx} °C und nachts ${o.tn} °C, mit rund ${o.frost} Frostnächten pro Winter.`,
    },
    sea: {
      warmQ: "Wann ist das Meer auf Zypern am wärmsten?",
      warmA: (o: { max: number; maxT: S; min: number; minT: S }) => `${cap(inM(o.max))}, mit durchschnittlich etwa ${o.maxT} °C. Am kühlsten ist das Meer ${inM(o.min)}, mit etwa ${o.minT} °C.`,
      startQ: "Wann beginnt die Badesaison auf Zypern?",
      startA: (o: { m: number; t: S; swim: S }) => `Für die meisten ${inM(o.m)}, wenn das Meer ${o.t} °C erreicht. Wärmer als 22 °C bleibt es ${o.swim}.`,
      whereQ: "Wo ist das Meer auf Zypern am wärmsten?",
      whereA: (o: { a: S; b: S; c: S }) => `Im Jahresmittel ist das Wasser hier am wärmsten: ${o.a} und ${o.b}. Am kühlsten: ${o.c}. Die Küsten unterscheiden sich um 1–2 °C, am stärksten im Frühsommer.`,
      winterQ: "Kann man im Winter auf Zypern baden?",
      winterA: (o: { lo: S; hi: S }) => `Im Winter hat das Meer etwa ${o.lo}–${o.hi} °C – das ist etwas für Abgehärtete. Manche Einheimische schwimmen das ganze Jahr, den meisten Urlaubern ist es aber zu kalt.`,
    },
    best: {
      monthQ: "In welchem Monat reist man am besten nach Zypern?",
      monthA: (o: { best: S; beach: S; hot: S }) => `Die besten Monate sind ${o.best}: warm, aber nicht heiß, das Meer ist warm und es regnet wenig. Die Badesaison dauert ${o.beach}, doch im ${o.hot} wird es sehr heiß.`,
      hotQ: (m: number) => `Ist es ${inM(m)} auf Zypern zu heiß?`,
      hotA: (o: { tx: S; tn: S; sea: S; nic: S; mt: S }) => `An der Küste sind es tagsüber etwa ${o.tx} °C und nachts ${o.tn} °C: heiß, doch das ${o.sea} °C warme Meer bringt Abkühlung. Im Landesinneren ist es härter, mit ${o.nic} °C in Nikosia. Am kühlsten ist das Troodos-Gebirge mit ${o.mt} °C.`,
      winterQ: "Lohnt sich Zypern im Winter?",
      winterA: (o: { tx: S; tn: S; rd: S }) => `Ja, wenn man keinen Strand braucht: Im Januar sind es an der Küste tagsüber etwa ${o.tx} °C und nachts ${o.tn} °C, an etwa ${o.rd} Tagen im Monat regnet es. Im Troodos-Gebirge liegt dann Schnee.`,
      hikeQ: "Wann ist die beste Zeit zum Wandern auf Zypern?",
      hikeA: (o: { hike: S }) => `Im Troodos-Gebirge wandert man am besten ${o.hike}, wenn es tagsüber 14–25 °C hat und wenig regnet. Im Sommer ist es in den Bergen kühler als an der Küste, mittags aber trotzdem heiß.`,
    },
  },

  seaPage: {
    title: "Wassertemperatur auf Zypern nach Monaten",
    crumb: "Wassertemperatur",
    lead: (o: { max: number; maxT: S; min: number; minT: S; swim: S; n: number }) => `Das Meer rund um Zypern ist im ${MN[o.max]} am wärmsten, mit etwa ${o.maxT} °C, und im ${MN[o.min]} am kühlsten, mit etwa ${o.minT} °C. Wärmer als 22 °C und damit für die meisten angenehm zum Baden ist es ${o.swim}. Die Tabelle zeigt die Wassertemperatur an ${o.n} Stränden und Buchten, Monat für Monat.`,
    desc: (o: { max: number; maxT: S; min: number; minT: S; n: number }) => `Wassertemperatur auf Zypern nach Monaten: ${o.maxT} °C im ${MN[o.max]}, ${o.minT} °C im ${MN[o.min]}. Wann man baden kann und wo das Wasser am wärmsten ist, an ${o.n} Stränden.`,
    tableH: "Wassertemperatur nach Strand und Monat, °C",
    note: "Von West nach Ost. Monatsmittel; im flachen Wasser direkt am Ufer kann es im Sommer wärmer sein.",
    tableCap: "Durchschnittliche Wassertemperatur an Stränden und Buchten Zyperns nach Monaten, °C, von West nach Ost",
    placeCol: "Ort", avg: "Mittel",
    swimH: "Wann man baden kann",
    verdict: ["badewannenwarm", "angenehm", "erfrischend", "kalt"],
    june: (o: { warm: { name: string; t: S }; cool: { name: string; t: S } }) => `Im Frühsommer erwärmt sich das Wasser ungleichmäßig. Im Juni am wärmsten: ${o.warm.name} (${o.warm.t} °C), am kühlsten: ${o.cool.name} (${o.cool.t} °C). Bis August verschwindet der Unterschied fast ganz.`,
    resortsH: "Meer und Wetter in den Urlaubsorten",
    resortsNote: "Meer im Juli / Oktober",
    faqTitle: "Wassertemperatur auf Zypern: häufige Fragen",
  },

  bestPage: {
    title: "Beste Reisezeit für Zypern",
    seoTitle: "Beste Reisezeit für Zypern: Wetter nach Monaten",
    crumb: "Beste Reisezeit",
    lead: (o: { beach: S; hot: S; hotTx: S; hotNic: S; comfy: S; sights: S; wet: number }) => `Warm genug für einen Strandurlaub ist das Meer ${o.beach}. Am heißesten ist es im ${o.hot}, mit ${o.hotTx} °C an der Küste und ${o.hotNic} °C in Nikosia, angenehmer ist es daher im ${o.comfy}. Für Spaziergänge und Besichtigungen reist man am besten ${o.sights}; der ${MN[o.wet]} ist der regenreichste Monat.`,
    desc: "Beste Reisezeit für Zypern: die Monate für Strand, Besichtigungen und Wandern, mit Temperatur, Meer und Regen nach Monaten. Frühling, Sommer, Herbst und Winter.",
    tableH: "Zypern Monat für Monat: Wetter und wofür es sich eignet",
    note: "Küste = Mittel der Küstenorte; Wandern = Troodos-Gebirge.",
    tableCap: "Wetter an der Küste Zyperns nach Monaten und wofür sich jeder Monat eignet: Strand, Besichtigungen, Wandern",
    cols: ["Monat", "Tag °C", "Nacht °C", "Meer °C", "Regentage", "Strand", "Besichtigungen", "Wandern"],
    hotMark: "✓ heiß",
    seasons: ["Frühling", "Sommer", "Herbst", "Winter"],
    seasonText: {
      spring: (o: { tx: S; tn: S; sea: S; rd: S }) => `An der Küste sind es tagsüber ${o.tx} °C und nachts ${o.tn} °C, das Meer hat ${o.sea} °C, und es gibt ${o.rd} Regentage im Monat.`,
      summer: (o: { tx: S; sea: S; nicMax: S; mt: S }) => `Heiß: tagsüber ${o.tx} °C an der Küste und bis zu ${o.nicMax} °C in Nikosia. Es regnet kaum, das Meer hat ${o.sea} °C. Am kühlsten ist es im Troodos-Gebirge mit ${o.mt} °C tagsüber.`,
      autumn: (o: { tx: S; sea: S; rdSep: S; rdNov: S }) => `Das Meer ist noch warm (${o.sea} °C), während die Hitze an der Küste auf ${o.tx} °C tagsüber nachlässt. Der Regen nimmt im Lauf der Saison zu, von ${o.rdSep} Regentagen im September auf ${o.rdNov} im November.`,
      winter: (o: { tx: S; tn: S; rd: S; mt: S }) => `Mild: tagsüber ${o.tx} °C und nachts ${o.tn} °C an der Küste, an ${o.rd} Tagen im Monat regnet es. Im Troodos-Gebirge sind es tagsüber ${o.mt} °C, und es fällt Schnee.`,
    },
    seaLink: "Wassertemperatur nach Monaten und Stränden",
    faqTitle: "Reisezeit für Zypern: häufige Fragen",
  },

  method: {
    /** Link to the CSV with every place's monthly numbers. */
    dataLink: "Daten herunterladen (CSV)",
    /** HTML fragment, placed before the Limits section. */
    uvBody: (p: S) => `<h2>UV-Index</h2>
<p>Der typische UV-Index am Mittag ist für jeden Monat der Durchschnitt der täglichen Höchstwerte aus den Jahren ${p}, aus den Vorhersagen des Copernicus-Atmosphärenüberwachungsdienstes (CAMS) über Open-Meteo, die Bewölkung und Ozon berücksichtigen. Für Orte in den Bergen kommen etwa 7 % pro 1000 Höhenmeter hinzu. Im Sommer erreicht der UV-Index auf der ganzen Insel etwa 10, das ist sehr hoch.</p>`,
    title: "Wie unsere Wetterdaten für Zypern entstehen",
    seoTitle: "Wetterdaten für Zypern: Quellen, Methode, Genauigkeit",
    crumb: "Methodik",
    desc: (period: S) => `Quellen und Methode: ECMWF-Reanalyse ${period}, an 8 Stationen des zyprischen Wetterdienstes kalibriert; Meer: Open-Meteo Marine. Genauigkeit und Grenzen.`,
    body: (o: { n: number; period: S; seaPeriod: S; points: number }) => `
<h2>Typisches Wetter nach Monaten</h2>
<p>Für jeden der ${o.n} Orte berechnen wir das typische („klimatologische“) Wetter jedes Monats: Tages- und Nachttemperatur, Regentage, Niederschlagsmenge, Luftfeuchtigkeit und die Zahl sehr heißer Tage.</p>
<ul>
<li><strong>Ausgangsdaten.</strong> Tageswerte der Jahre ${o.period} aus der ECMWF-Reanalyse und dem ECMWF-Vorhersagearchiv über Open-Meteo, im 0,2°-Raster (etwa 20 km).</li>
<li><strong>Höhenkorrektur.</strong> Die Temperatur wird mit −0,65 °C pro 100 m auf die Höhe jedes Ortes umgerechnet. Deshalb sind Troodos und die Bergdörfer deutlich kühler als die Küste.</li>
<li><strong>Kalibrierung an Stationen.</strong> Nachttemperatur, Niederschlagsmenge und Regentage sind an die langjährigen Mittelwerte von 8 Stationen des zyprischen Wetterdienstes angepasst: Paphos, Polis, Limassol, Larnaka, Paralimni, Athalassa, Saittas und Prodromos. Die Tagestemperatur wird nur in der Nähe der Stationen korrigiert, im Umkreis von etwa 15 km.</li>
</ul>
<h2>Wie genau die Daten sind</h2>
<p>Wir haben die Methode an Stationen getestet, die nicht in die Kalibrierung eingeflossen sind. Der Fehler der Nachttemperatur sank von 1,9 auf 0,9 °C, der Fehler der Niederschlagsmenge von 29 % auf 15 %. Die Tagestemperatur ohne Korrektur weicht im Mittel um 1,1 °C ab, in Gebirgstälern wie Saittas um bis zu 2,5 °C.</p>
<h2>Wassertemperatur</h2>
<p>Die typische Wassertemperatur nach Monaten stammt von Open-Meteo Marine (Modell von Météo-France, Raster von etwa 8 km) für ${o.seaPeriod}, an ${o.points} Punkten entlang der Küste. Jeder Ort nutzt den nächstgelegenen Punkt. Direkt am Ufer, im flachen Wasser, kann das Meer im Sommer 1–2 °C wärmer und nach Stürmen kühler sein.</p>
<h2>Aktuelles Wetter und Vorhersage</h2>
<p>Die Karte „Jetzt“ wird im Browser von Open-Meteo geladen: aktuelle Bedingungen sowie die nächsten 24 Stunden und 7 Tage aus den Modellen des ECMWF und nationaler Wetterdienste, angepasst an die Höhe des Ortes. Darunter stehen Links zu den offiziellen Vorhersagen des zyprischen Wetterdienstes.</p>
<h2>Grenzen</h2>
<p>Es handelt sich um typische Werte für einen Monat, nicht um eine Vorhersage für bestimmte Tage. Der kurze Zeitraum (ab 2021) bildet das heutige, wärmere Klima besser ab, dafür fällt ein einzelnes ungewöhnliches Jahr im Mittel stärker ins Gewicht. Für alles, was die Sicherheit betrifft, gelten die offiziellen Vorhersagen und Warnungen des zyprischen Wetterdienstes.</p>
<h2>Quellen</h2>
<ul>
<li><a href="https://open-meteo.com/" rel="noopener">Open-Meteo</a>: ECMWF-Daten und das Meeresmodell, CC BY 4.0.</li>
<li><a href="https://www.moa.gov.cy/moa/dm/dm.nsf/home_en/home_en?OpenForm" rel="noopener">Wetterdienst Zyperns (Department of Meteorology)</a>: langjährige Stationsmittel und offizielle Vorhersagen.</li>
<li><a href="https://www.openstreetmap.org/copyright" rel="noopener">OpenStreetMap</a>: Liste und Koordinaten der Städte und Dörfer.</li>
<li><a href="https://www.naturalearthdata.com/" rel="noopener">Natural Earth</a>: der Umriss der Insel.</li>
</ul>`,
  },

  privacy: {
    title: "Datenschutz",
    desc: "Was locals.cy erfasst: keine Konten, keine Werbung, eine Besuchszählung ohne Cookies und Google Analytics nur nach Zustimmung.",
    body: (issues: S) => `
<p><strong>Gültig ab 26. Dezember 2026.</strong></p>
<h2>Was wir nicht erfassen</h2>
<p>Die Website hat keine Werbung, keine Formulare und keine Benutzerkonten, und wir fragen nie nach Namen oder Kontaktdaten. Ohne Zustimmung setzt die Website keine eigenen Cookies.</p>
<h2>Was beim Besuch passiert</h2>
<ul>
<li><strong>Hosting.</strong> Die Website läuft auf Cloudflare Pages. Cloudflare kann zur Sicherheit die IP-Adressen der Besucher protokollieren; siehe die <a href="https://www.cloudflare.com/privacypolicy/" rel="noopener">Datenschutzerklärung von Cloudflare</a>.</li>
<li><strong>Besuchszähler.</strong> <a href="https://www.cloudflare.com/web-analytics/" rel="noopener">Cloudflare Web Analytics</a> zählt die Seitenaufrufe. Ein kleines Skript von Cloudflare meldet, welche Seite geöffnet wurde, von welcher Website der Besuch kam, das Land, Gerätetyp, Browser und Betriebssystem sowie die Ladezeit der Seite. Laut Cloudflare kommen dabei weder Cookies noch Browserspeicher zum Einsatz, und einzelne Besucher werden nicht identifiziert. Blockiert ein Werbeblocker das Skript, funktioniert die Website wie gewohnt.</li>
<li><strong>Google Analytics, nur nach Zustimmung.</strong> Nach einem Klick auf „Akzeptieren“ im Cookie-Hinweis wird auch Google Analytics geladen. Es speichert Cookies auf dem Gerät (_ga, bis zu 6 Monate) und meldet an Google, welche Seiten geöffnet und welche Links, Schaltflächen und Filter benutzt werden, wie der Besuch zustande kam, den ungefähren Standort sowie Gerät und Browser. Der Browser erhält eine zufällige Nummer, damit ein zweiter Besuch nicht als neuer Besucher zählt. Werbefunktionen sind ausgeschaltet. Google kann die Daten außerhalb der EU verarbeiten und bewahrt detaillierte Einträge bis zu 14 Monate nach dem letzten Besuch auf; siehe <a href="https://policies.google.com/technologies/partner-sites" rel="noopener">wie Google diese Daten verwendet</a>. Nach einer Ablehnung wird nichts von Google Analytics geladen. Die Entscheidung lässt sich über den Link „Cookie-Einstellungen“ unten auf jeder Seite ändern: Wer dort ablehnt, löscht damit auch die Cookies.</li>
<li><strong>Wettervorhersage.</strong> Die Karten „Jetzt“ rufen die Vorhersage direkt im Browser bei <a href="https://open-meteo.com/en/terms" rel="noopener">Open-Meteo</a> ab, daher sieht Open-Meteo die IP-Adresse. Wir übermitteln nur die Koordinaten des aufgerufenen Ortes.</li>
<li><strong>Speicher im Browser.</strong> Damit die Vorhersage nicht doppelt geladen wird, bewahrt der Browser sie bis zu 10 Minuten im sessionStorage auf. Die Daten bleiben auf dem Gerät und werden beim Schließen des Tabs gelöscht. Die Antwort auf den Cookie-Hinweis bleibt 6 Monate im localStorage, damit wir nicht auf jeder Seite fragen.</li>
<li><strong>Schriften</strong> werden von unserer eigenen Website geladen, nicht von Servern Dritter.</li>
</ul>
<h2>Links zu anderen Websites</h2>
<p>Links zum zyprischen Wetterdienst und zu anderen Quellen führen zu Websites mit eigenen Datenschutzregeln.</p>
<h2>Kontakt</h2>
<p>Fragen und Korrekturen: <a href="${issues}" rel="noopener">github.com/justc3po/cyprus/issues</a>.</p>`,
  },

  og: {
    place: { kicker: "Zypern · Wetter", sub: "Wetter aktuell und nach Monaten, °C tagsüber" },
    month: { kicker: "Wetter auf Zypern", sub: "Typisches Wetter an der Küste", day: "tagsüber", night: "nachts", sea: "Meer", rain: "Regentage" },
    home: { kicker: (n: number) => `${n} Städte und Dörfer`, title: "Wetter auf Zypern", sub: "Aktuell und nach Monaten · Meer · Regen" },
    sea: { kicker: "Zypern · Meer", title: "Wassertemperatur", sub: "Nach Monaten und Stränden, °C" },
    best: { kicker: "Zypern · Wetter", title: "Beste Reisezeit", sub: "Strand, Besichtigungen und Wandern nach Monaten" },
  },

  notFound: { title: "Seite nicht gefunden", text: "Diese Seite gibt es nicht." },

  names: {
    places: { nicosia: "Nikosia", larnaca: "Larnaka", morphou: "Morfou" } as Record<string, string>,
    sea: { latchi: "Latchi und Polis", larnaca: "Larnaka", morphou: "Bucht von Morfou" } as Record<string, string>,
  },
} satisfies Dict;
