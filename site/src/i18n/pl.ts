// Polish. Same keys and signatures as en.ts. Place names are not declined: an apposition keeps them in the nominative
// («w miejscowości Larnaka», «do miasta Pafos»). Counts follow «około» (+ genitive) or a colon where Polish number
// agreement would otherwise depend on the value.
import type { Dict, P, S, Feel } from "./en";

const MN = ["Styczeń", "Luty", "Marzec", "Kwiecień", "Maj", "Czerwiec", "Lipiec", "Sierpień", "Wrzesień", "Październik", "Listopad", "Grudzień"];
/** Nominative, lower case: "najcieplejszy jest lipiec". */
const NOM = MN.map((x) => x.toLowerCase());
/** Locative, after «w»: "w lipcu". */
const LOC = ["styczniu", "lutym", "marcu", "kwietniu", "maju", "czerwcu", "lipcu", "sierpniu", "wrześniu", "październiku", "listopadzie", "grudniu"];
/** Genitive, after «od» / «do»: "od czerwca do września". */
const GEN = ["stycznia", "lutego", "marca", "kwietnia", "maja", "czerwca", "lipca", "sierpnia", "września", "października", "listopada", "grudnia"];
const inM = (m: number) => `${m === 8 ? "we" : "w"} ${LOC[m]}`;
const list = (xs: string[]) => (xs.length < 2 ? xs.join("") : `${xs.slice(0, -1).join(", ")} i ${xs[xs.length - 1]}`);
const cap = (s: string) => s.charAt(0).toUpperCase() + s.slice(1);
const vil = (p: P) => p.kind === 1;
/** After «do», «od», «w pobliżu»: "do miejscowości Platres", "od miasta Larnaka". */
const gen = (p: P) => `${vil(p) ? "miejscowości" : "miasta"} ${p.n}`;
/** After «w»: "w miejscowości Platres", "w mieście Larnaka". */
const loc = (p: P) => `${vil(p) ? "miejscowości" : "mieście"} ${p.n}`;
const FEEL: Record<Feel, string> = { hot: "gorąco", vwarm: "ciepło jak latem", warm: "ciepło", mild: "łagodnie", cool: "chłodno", cold: "zimno" };

export const pl = {
  site: "Pogoda na Cyprze",
  country: "Cypr",
  home: "Cypr",
  weather: "Pogoda",
  months: ["Sty", "Lut", "Mar", "Kwi", "Maj", "Cze", "Lip", "Sie", "Wrz", "Paź", "Lis", "Gru"],
  monthName: MN,
  mon: NOM,
  inM,
  span: (a: number, b: number) => `od ${GEN[a]} do ${GEN[b]}`,
  list,

  metrics: { tx: "Dzień", tn: "Noc", sea: "Morze", rd: "Dni z deszczem", pr: "Opady", rh: "Wilgotność", uv: "Indeks UV" },
  units: { tx: "°C", tn: "°C", sea: "°C", rd: "dni", pr: "mm", rh: "%", uv: "" },
  kind: ["", "Wieś", "Miasto", "Miasto"],
  alt: (a: number) => `${a} m n.p.m.`,
  coast: "na wybrzeżu",
  inland: (km: number) => `${km} km od morza`,
  m: "m",
  stat: { tx: "w dzień", tn: "w nocy", sea: "morze", rd: "dni z deszczem", dl: "godzin dnia", uv: "indeks UV" },
  seaAt: (n: S) => `morze (${n})`,
  best: "Najlepsze miesiące", beach: "Plaża", hike: "Wędrówki", sights: "Zwiedzanie", none: "brak",
  homeTitle: "Pogoda na Cyprze w poszczególnych miesiącach",
  homeH1: "Pogoda na Cyprze: teraz i w poszczególnych miesiącach",
  homeLead: "Typowa temperatura w dzień i w nocy, temperatura wody i opady w każdej miejscowości na Cyprze.",
  monthTitle: (m: number) => `Pogoda na Cyprze ${inM(m)}`,
  placeTitle: (n: S) => `${n}: pogoda teraz i w poszczególnych miesiącach`,
  mapLabel: (m: number) => `Mapa Cypru, typowa pogoda ${inM(m)}`,
  search: "Znajdź miejscowość",
  monthWord: "miesiąc",
  places: (n: number) => `${n} miejscowości`,
  cols: ["Miejscowość", "Dzień °C", "Noc °C", "Morze °C", "Dni z deszczem", "Opady, mm", "Dni ≥35 °C"],
  yearCols: ["Miesiąc", "Dzień °C", "Noc °C", "Morze °C", "Dni z deszczem", "Opady, mm", "Długość dnia, h", "Indeks UV"],
  islandRow: ["Miesiąc", "Wybrzeże, dzień °C", "Wybrzeże, noc °C", "Morze °C", "Nikozja, dzień °C", "Troodos, dzień °C", "Dni z deszczem na wybrzeżu", "Indeks UV, wybrzeże"],
  byMonth: "Miesiąc po miesiącu", allMonths: "Wszystkie miesiące", allPlaces: "Wszystkie miejscowości", nearby: "W pobliżu",
  troodos: "Troodos",
  source: (period: S, seaPeriod: S) => `Powietrze: dane dobowe z lat ${period} z reanalizy i archiwum prognoz ECMWF (przez Open-Meteo), w siatce 0,2° (ok. 20 km), przeliczone na wysokość każdej miejscowości (−0,65 °C na 100 m). Temperatura nocna i opady są skalibrowane do wieloletnich norm 8 stacji cypryjskiej służby meteorologicznej (Pafos, Polis, Limassol, Larnaka, Paralimni, Athalassa, Saittas, Prodromos). Morze: Open-Meteo Marine, lata ${seaPeriod}, 13 punktów wzdłuż wybrzeża. Miejscowości: współtwórcy OpenStreetMap. To typowe wartości dla danego miesiąca, a nie prognoza.`,

  uvSource: (p: S) => `Indeks UV: CAMS (Copernicus) przez Open-Meteo, lata ${p}, typowe maksimum w południe.`,
  ui: {
    skip: "Przejdź do treści",
    sections: "Sekcje",
    language: "Język",
    breadcrumbs: "Ścieżka nawigacyjna",
    about: "O serwisie",
    links: { best: "Kiedy jechać na Cypr", sea: "Temperatura wody", method: "Skąd są dane", privacy: "Prywatność" },
  },

  story: {
    /** a: advice level 0 none, 1 sunscreen, 2 full protection. */
    uv: (uv: S, level: S, a: 0 | 1 | 2) => `W południe indeks UV wynosi około ${uv} (${level})${["", " – przyda się krem z filtrem", " – potrzebne są krem z filtrem, kapelusz i okulary przeciwsłoneczne"][a]}.`,
    intro: (n: S, m: number, feel: Feel, tx: S, tn: S) => `${n} ${inM(m)}: w dzień ${FEEL[feel]}, około ${tx} °C, w nocy ${tn} °C.`,
    hot: (days: S) => `Przez około ${days} dni w miesiącu temperatura przekracza 35 °C, więc w środku dnia lepiej trzymać się cienia.`,
    frost: (nights: S) => `Spodziewaj się przymrozków przez około ${nights} nocy.`,
    coldNights: "Noce są zimne, więc zabierz ciepłą kurtkę.",
    noRain: "Deszcz prawie nigdy nie pada.",
    rareRain: (rd: S) => `Deszcz pada rzadko (dni z deszczem w typowym miesiącu: ${rd}).`,
    rain: (rd: S, pr: S) => `Deszcz pada przez około ${rd} dni w miesiącu, łącznie ${pr} mm.`,
    sea: (o: { near: boolean; point: S; km: S; t: S; q: 0 | 1 | 2 | 3 }) =>
      `${o.near ? "Morze" : `Najbliższe morze (${o.point}, ${o.km} km stąd)`} ma ${o.t} °C i jest ${["bardzo ciepłe", "przyjemne do kąpieli", "orzeźwiające, dla zahartowanych", "dla większości osób za zimne do kąpieli"][o.q]}.`,
  },
  islandStory: (o: { m: number; tx: S; tn: S; sea: S; rd?: S; nic: S; mt: S }) =>
    `${cap(inM(o.m))} na wybrzeżu Cypru jest zwykle ${o.tx} °C w dzień i ${o.tn} °C w nocy. Morze ma około ${o.sea} °C, a ${o.rd ? `deszcz pada średnio przez ${o.rd} dni` : "deszcz prawie nie pada"}. W Nikozji w dzień jest ${o.nic} °C, w górach Troodos ${o.mt} °C.`,

  homePage: {
    seoTitle: "Pogoda na Cyprze teraz i w każdym miesiącu, temperatura wody",
    seoDesc: (n: number) => `Pogoda na Cyprze teraz i miesiąc po miesiącu: temperatura w dzień i w nocy, temperatura wody i opady w ${n} miejscowościach. Najlepsze miesiące na plażę.`,
    tableH: "Pogoda na Cyprze miesiąc po miesiącu",
    tableCap: "Typowa pogoda na Cyprze w poszczególnych miesiącach: temperatura na wybrzeżu w dzień i w nocy, temperatura wody, Nikozja, góry Troodos i dni z deszczem",
    briefH: "Klimat Cypru w skrócie",
    brief: (o: { julTx: S; janTx: S; dry: S; swim: S; julNic: S; julMt: S; n: number }) => [
      `Cypr ma jeden z najcieplejszych klimatów w basenie Morza Śródziemnego: długie, suche lata i łagodne, bardziej deszczowe zimy. Na wybrzeżu w lipcu jest w dzień około ${o.julTx} °C, a w styczniu ${o.janTx} °C. Deszcz prawie nie pada ${o.dry}, a woda ma ponad 22 °C ${o.swim}.`,
      `Pogoda bardzo zależy od miejsca. Leżąca w głębi wyspy Nikozja jest latem o kilka stopni cieplejsza od wybrzeża: w lipcu ${o.julNic} °C. W górach Troodos (do 1952 m) jest chłodniej, w lipcu ${o.julMt} °C, a zimą pada śnieg. Dlatego każda z ${o.n} miejscowości ma tu własną stronę z aktualną pogodą, prognozą i typową pogodą w poszczególnych miesiącach, z uwzględnieniem wysokości i odległości od morza.`,
    ],
    guides: { best: "Kiedy najlepiej jechać na Cypr", sea: "Temperatura wody według miesięcy i plaż", method: "Jak powstają nasze dane" },
    faqTitle: "Pogoda na Cyprze: najczęstsze pytania",
  },

  monthPage: {
    seoTitle: (m: number) => `Pogoda na Cyprze ${inM(m)}: temperatura wody, opady`,
    seoDesc: (o: { m: number; tx: S; tn: S; sea: S; rd: S }) => `Pogoda na Cyprze ${inM(o.m)}: na wybrzeżu ${o.tx} °C w dzień i ${o.tn} °C w nocy, woda ${o.sea} °C, dni z deszczem: ${o.rd}. Najcieplejsze miejsca i najcieplejsza woda.`,
    swim: (m: number) => `Gdzie woda jest najcieplejsza ${inM(m)}`,
    warmest: (m: number) => `Najcieplejsze miejsca ${inM(m)}`,
    table: (m: number) => `Kurorty i miasta ${inM(m)}`,
    tableCap: (title: S) => `${title}: temperatura w dzień i w nocy, morze, opady i upalne dni`,
    seaLink: "Temperatura wody we wszystkich miesiącach",
    faqTitle: (m: number) => `Cypr ${inM(m)}: najczęstsze pytania`,
  },

  placePage: {
    seoTitles: (n: S) => [
      `Pogoda ${n}: teraz i w poszczególnych miesiącach · Cypr`,
      `Pogoda ${n}: teraz i w poszczególnych miesiącach`,
      `Pogoda ${n}: teraz i miesiąc po miesiącu`,
      `Pogoda ${n} w poszczególnych miesiącach`,
      `Pogoda ${n}: teraz i po miesiącach`,
      `${n}: pogoda`,
    ],
    desc: (o: { n: S; warm: number; warmTx: S; cool: number; coolTx: S; sea?: S }) =>
      `${o.n}: pogoda teraz, na 7 dni i w każdym miesiącu – ${o.warmTx} °C w dzień ${inM(o.warm)}, ${o.coolTx} °C ${inM(o.cool)}${o.sea ? `, woda do ${o.sea} °C` : ""}. Najlepsze miesiące na wyjazd.`,
    byMonth: (n: S) => `${n} miesiąc po miesiącu`,
    inMonth: (n: S, m: number) => `${n} ${inM(m)}`,
    chartH: "Temperatura, morze i opady w ciągu roku",
    chartLegend: ["dzień", "noc", "morze", "dni z deszczem"],
    bestLink: "Kiedy najlepiej jechać na Cypr",
    seaLine: (label: S, jul: S, jan: S) => `${label}: ${jul} °C w lipcu, ${jan} °C w styczniu`,
    nearbyNote: "W dzień w lipcu / w styczniu",
    tableH: (n: S) => `${n}: klimat miesiąc po miesiącu`,
    tableCap: (n: S) => `${n}: typowa temperatura w dzień i w nocy, temperatura wody, opady i długość dnia w poszczególnych miesiącach`,
    faqTitle: (n: S) => `${n}: najczęstsze pytania o pogodę`,
  },

  now: {
    now: (n: S) => `${n}: pogoda teraz`, updated: (t: S) => `Aktualizacja: ${t} (czas cypryjski)`, feels: "Odczuwalna", today: "Dziś",
    wind: "Wiatr", gusts: "porywy", kmh: "km/h", hum: "Wilgotność", rain: "Opady dziś", mm: "mm", uv: "Indeks UV", sea: "Morze", seaAt: (n: S) => `Morze (${n})`, waves: "fale",
    sun: "Długość dnia", hourly: "Najbliższe 24 godziny", week: "7 dni", nowH: "Teraz",
    dirs: ["N", "NE", "E", "SE", "S", "SW", "W", "NW"],
    uvw: ["niski", "umiarkowany", "wysoki", "bardzo wysoki", "ekstremalny"], max: "maks.",
    normal: (d: number, m: number, n: S) => Math.abs(d) < 1.5 ? `W normie jak na ${NOM[m]}: zwykle maksimum to ${n}°.` : `O ${Math.round(Math.abs(d))}° ${d > 0 ? "cieplej" : "chłodniej"} niż zwykle ${inM(m)} (${n}°).`,
    rainNext: (h: S, tomorrow: boolean) => `Możliwy deszcz ${tomorrow ? "jutro " : ""}od około ${h}.`, rainNow: "Teraz pada deszcz.", dry: "W ciągu najbliższych 24 godzin nie przewiduje się opadów.",
    error: "Nie udało się wczytać prognozy.", retry: "Spróbuj ponownie", loading: "Wczytywanie prognozy…",
    source: "Prognoza: Open-Meteo.com (ECMWF i krajowe służby meteorologiczne), CC BY 4.0. Aktualizacja co 15 minut.",
    strip: "Pogoda teraz",
    official: { h: "Oficjalne prognozy Departamentu Meteorologii Cypru", forecast: "Prognoza pogody dla Cypru", sea: "Prognoza morska", issued: ", wydanie:", note: "Komunikaty są po angielsku, godziny podano według czasu cypryjskiego. Najnowsze wydanie jest wyróżnione.", all: "Wszystkie prognozy" },
    wmo: {
      0: "Bezchmurnie", 1: "Przeważnie bezchmurnie", 2: "Częściowe zachmurzenie", 3: "Pochmurno", 45: "Mgła", 48: "Marznąca mgła",
      51: "Słaba mżawka", 53: "Mżawka", 55: "Silna mżawka", 56: "Marznąca mżawka", 57: "Marznąca mżawka",
      61: "Słaby deszcz", 63: "Deszcz", 65: "Ulewny deszcz", 66: "Marznący deszcz", 67: "Marznący deszcz",
      71: "Słaby śnieg", 73: "Śnieg", 75: "Intensywny śnieg", 77: "Śnieg ziarnisty",
      80: "Słabe przelotne opady", 81: "Przelotne opady", 82: "Silne przelotne opady", 85: "Przelotne opady śniegu", 86: "Silne przelotne opady śniegu",
      95: "Burza", 96: "Burza z gradem", 99: "Burza z gradem",
    } as Record<number, string>,
  },

  faq: {
    place: {
      uvQ: (p: P) => `Jak mocne jest słońce w ${loc(p)}?`,
      /** m: month the sun is strongest; high: month phrase when the UV index is 6 or more (may be missing). */
      uvA: (o: { m: number; uv: S; level: S; high?: S }) =>
        `Słońce jest najsilniejsze ${inM(o.m)}: w południe indeks UV wynosi około ${o.uv} (${o.level}).` + (o.high ? ` Indeks UV wynosi 6 lub więcej ${o.high} – wtedy potrzebne są krem z filtrem, kapelusz i okulary przeciwsłoneczne.` : " Silna ochrona przed słońcem rzadko jest potrzebna."),
      bestQ: (p: P) => `Kiedy najlepiej pojechać do ${gen(p)}?`,
      bestA: (o: { beach?: S; hike?: S; sights?: S; warm: number; tx: S; cold: number; tn: S }) => {
        const parts = [o.beach && `na plażę – ${o.beach}`, o.hike && `na spacery i wędrówki – ${o.hike}`, o.sights && `na zwiedzanie – ${o.sights}`].filter(Boolean);
        return parts.length
          ? `Biorąc pod uwagę typową pogodę, najlepiej jechać: ${parts.join("; ")}. Najcieplejszy miesiąc to ${NOM[o.warm]} (${o.tx} °C w dzień).`
          : `Najcieplejszy miesiąc to ${NOM[o.warm]} (${o.tx} °C w dzień), a najzimniejszy – ${NOM[o.cold]} (${o.tn} °C w nocy).`;
      },
      hotQ: (p: P) => `Jak gorąco jest latem w ${loc(p)}?`,
      hotA: (o: { m: number; tx: S; tn: S; hot?: S }) =>
        `Najgorętszy jest ${NOM[o.m]}: średnio ${o.tx} °C w dzień i ${o.tn} °C w nocy.` + (o.hot ? ` W tym miesiącu temperatura przekracza 35 °C przez około ${o.hot} dni.` : " Temperatura rzadko przekracza 35 °C."),
      seaQ: (p: P, near: boolean) => near ? `Kiedy można kąpać się w morzu w ${loc(p)}?` : `Kiedy można kąpać się w morzu w pobliżu ${gen(p)}?`,
      seaA: (o: { p: P; near: boolean; point: S; km: S; swim?: S; warm: number; max: S; min: S }) =>
        `${o.near ? `Morze w okolicy ${gen(o.p)}` : `Najbliższe morze (${o.point}, ${o.km} km od ${gen(o.p)})`} ${o.swim ? `ma ponad 22 °C ${o.swim}` : "nigdy nie przekracza 22 °C"}. Najcieplejsze jest ${inM(o.warm)} (około ${o.max} °C), a zimą ochładza się do ${o.min} °C.`,
      rainQ: (p: P) => `Kiedy w ${loc(p)} pada deszcz?`,
      rainA: (o: { m: number; rd: S; pr: S; dry?: S }) =>
        `Najbardziej deszczowy jest ${NOM[o.m]}: deszcz pada wtedy przez około ${o.rd} dni, łącznie ${o.pr} mm.` + (o.dry ? ` Deszcz prawie nie pada ${o.dry}.` : ""),
      winterQ: (p: P) => `Jak zimno jest zimą w ${loc(p)}?`,
      winterA: (o: { m: number; tx: S; tn: S; frost?: S; snow: boolean }) =>
        `Najzimniejszy jest ${NOM[o.m]}: około ${o.tx} °C w dzień i ${o.tn} °C w nocy.` + (o.frost ? ` W ciągu zimy zdarza się około ${o.frost} nocy z przymrozkiem${o.snow ? ", a w górach pada śnieg" : ""}.` : " Przymrozki praktycznie się nie zdarzają."),
    },
    month: {
      uvQ: (m: number) => `Jak mocne jest słońce na Cyprze ${inM(m)}?`,
      /** level: UV level word; a: advice 0 none, 1 sunscreen, 2 full protection. */
      uvA: (o: { m: number; uv: S; level: S; a: 0 | 1 | 2 }) =>
        `W południe indeks UV na wybrzeżu ${inM(o.m)} wynosi około ${o.uv} (${o.level}). ${["Ochrona przed słońcem rzadko jest potrzebna.", "Przy całym dniu spędzonym na zewnątrz przyda się krem z filtrem.", "Potrzebne są krem z filtrem, kapelusz i okulary przeciwsłoneczne, a w południe lepiej szukać cienia."][o.a]}`,
      swimQ: (m: number) => `Czy ${inM(m)} można kąpać się w morzu na Cyprze?`,
      swimA: (o: { m: number; v: 0 | 1 | 2; sea: S; warm: { name: string; t: S }; cool: { name: string; t: S } }) =>
        `${["Tak", "Tak, jeśli lubisz orzeźwiającą wodę", "Dla większości osób woda będzie za zimna"][o.v]}: ${inM(o.m)} morze ma około ${o.sea} °C. Najcieplejszą wodę ma ${o.warm.name} (${o.warm.t} °C), a najchłodniejszą – ${o.cool.name} (${o.cool.t} °C).`,
      rainQ: (m: number) => `Czy na Cyprze pada deszcz ${inM(m)}?`,
      rainA: (o: { m: number; rd?: S }) => o.rd
        ? `Na wybrzeżu deszcz pada ${inM(o.m)} średnio przez ${o.rd} dni; w górach Troodos pada więcej niż na wybrzeżu.`
        : `Prawie nigdy: na wybrzeżu ${inM(o.m)} jest średnio mniej niż jeden dzień z deszczem.`,
      warmQ: (m: number) => `Gdzie na Cyprze jest najcieplej ${inM(m)}?`,
      warmA: (o: { town: { name: string; t: S }; tx: S; nic: S; mt: S }) =>
        `Najcieplejszym miastem w ciągu dnia jest ${o.town.name}: około ${o.town.t} °C. Na wybrzeżu jest zwykle ${o.tx} °C, w Nikozji ${o.nic} °C, a w górach Troodos ${o.mt} °C.`,
      packQ: (m: number) => `Co zabrać na Cypr ${inM(m)}?`,
      packA: (o: { tx: S; tn: S; wear: 0 | 1 | 2 | 3 }) =>
        `Na wybrzeżu jest około ${o.tx} °C w dzień i ${o.tn} °C w nocy, więc warto zabrać ${["lekkie letnie ubrania, nakrycie głowy i krem z filtrem; wieczory też są gorące", "letnie ubrania na dzień i lekki sweter lub bluzę na wieczór", "T-shirt na dzień i sweter lub lekką kurtkę na noc", "ciepłą kurtkę i zakryte buty, zwłaszcza na noc i w góry"][o.wear]}.`,
    },
    home: {
      uvQ: "Jaki jest indeks UV na Cyprze?",
      /** max/min: months with the highest and lowest midday UV on the coast; high: month phrase when it is 6 or more. */
      uvA: (o: { max: number; maxUv: S; min: number; minUv: S; high: S }) =>
        `Na wybrzeżu indeks UV w południe jest najwyższy ${inM(o.max)} – około ${o.maxUv} – a najniższy ${inM(o.min)}, około ${o.minUv}. Indeks wynosi 6 lub więcej ${o.high} – wtedy potrzebne są krem z filtrem, kapelusz i okulary przeciwsłoneczne.`,
      bestQ: "Kiedy najlepiej jechać na Cypr?",
      bestA: (o: { beach: S; mild: S }) => `Na wypoczynek na plaży najlepiej jechać ${o.beach}: woda ma ponad 22 °C, a upał da się wytrzymać. Na spacery i zwiedzanie – ${o.mild}, gdy na wybrzeżu jest w dzień 17–29 °C i niewiele pada.`,
      seaQ: "Kiedy morze na Cyprze jest najcieplejsze?",
      seaA: (o: { m: number; sea: S; swim: S }) => `Morze jest najcieplejsze ${inM(o.m)} (około ${o.sea} °C), a powyżej 22 °C utrzymuje się ${o.swim}.`,
      hotQ: "Jaki jest najgorętszy miesiąc na Cyprze?",
      hotA: (o: { m: number; tx: S; tn: S; nic: S }) => `${MN[o.m]}: na wybrzeżu około ${o.tx} °C w dzień i ${o.tn} °C w nocy, a w Nikozji ${o.nic} °C w dzień.`,
      snowQ: "Czy na Cyprze pada śnieg?",
      snowA: (o: { tx: S; tn: S; frost: S }) => `Na wybrzeżu praktycznie nigdy. Śnieg pada zimą w górach Troodos, gdzie w styczniu jest około ${o.tx} °C w dzień i ${o.tn} °C w nocy, a przymrozki zdarzają się w ciągu zimy przez około ${o.frost} nocy.`,
    },
    sea: {
      warmQ: "Kiedy morze na Cyprze jest najcieplejsze?",
      warmA: (o: { max: number; maxT: S; min: number; minT: S }) => `${cap(inM(o.max))}: średnio około ${o.maxT} °C. Najchłodniejsze jest ${inM(o.min)}, około ${o.minT} °C.`,
      startQ: "Kiedy na Cyprze zaczyna się sezon kąpielowy?",
      startA: (o: { m: number; t: S; swim: S }) => `Dla większości osób ${inM(o.m)}, gdy woda nagrzewa się do ${o.t} °C. Powyżej 22 °C utrzymuje się ${o.swim}.`,
      whereQ: "Gdzie na Cyprze jest najcieplejsze morze?",
      whereA: (o: { a: S; b: S; c: S }) => `Średnio w ciągu roku najcieplejszą wodę mają ${o.a} i ${o.b}, a najchłodniejszą – ${o.c}. Różnice między wybrzeżami wynoszą 1–2 °C i są największe na początku lata.`,
      winterQ: "Czy na Cyprze można kąpać się zimą?",
      winterA: (o: { lo: S; hi: S }) => `Zimą morze ma około ${o.lo}–${o.hi} °C, czyli temperaturę dla zahartowanych. Niektórzy mieszkańcy kąpią się przez cały rok, ale większość turystów uzna wodę za zbyt zimną.`,
    },
    best: {
      monthQ: "W którym miesiącu najlepiej jechać na Cypr?",
      monthA: (o: { best: S; beach: S; hot: S }) => `Najlepsze miesiące to ${o.best}: jest ciepło, ale nie upalnie, morze jest ciepłe i mało pada. Sezon plażowy trwa ${o.beach}, ale ${o.hot} to bardzo upalny czas.`,
      hotQ: (m: number) => `Czy ${inM(m)} na Cyprze nie jest za gorąco?`,
      hotA: (o: { tx: S; tn: S; sea: S; nic: S; mt: S }) => `Na wybrzeżu jest około ${o.tx} °C w dzień i ${o.tn} °C w nocy: gorąco, ale ochłodę daje morze o temperaturze ${o.sea} °C. W głębi wyspy jest trudniej, w Nikozji ${o.nic} °C. Najchłodniej jest w górach Troodos: ${o.mt} °C.`,
      winterQ: "Czy warto jechać na Cypr zimą?",
      winterA: (o: { tx: S; tn: S; rd: S }) => `Tak, jeśli plaża nie jest priorytetem: w styczniu na wybrzeżu jest około ${o.tx} °C w dzień i ${o.tn} °C w nocy, a deszcz pada przez około ${o.rd} dni w miesiącu. W górach Troodos leży wtedy śnieg.`,
      hikeQ: "Kiedy najlepiej wybrać się na wędrówki na Cyprze?",
      hikeA: (o: { hike: S }) => `W góry Troodos najlepiej wybrać się ${o.hike}, gdy w dzień jest 14–25 °C i niewiele pada. Latem w górach jest chłodniej niż na wybrzeżu, ale w południe i tak jest gorąco.`,
    },
  },

  seaPage: {
    title: "Temperatura wody na Cyprze w poszczególnych miesiącach",
    crumb: "Temperatura wody",
    lead: (o: { max: number; maxT: S; min: number; minT: S; swim: S; n: number }) => `Morze wokół Cypru jest najcieplejsze ${inM(o.max)} (około ${o.maxT} °C), a najchłodniejsze ${inM(o.min)} (około ${o.minT} °C). Ponad 22 °C, czyli temperaturę komfortową dla większości osób, woda ma ${o.swim}. Poniżej temperatura wody przy ${o.n} plażach i zatokach w każdym miesiącu.`,
    desc: (o: { max: number; maxT: S; min: number; minT: S; n: number }) => `Temperatura wody na Cyprze w poszczególnych miesiącach: ${o.maxT} °C ${inM(o.max)}, ${o.minT} °C ${inM(o.min)}. Kiedy się kąpać i gdzie woda jest najcieplejsza: dane z ${o.n} plaż.`,
    tableH: "Temperatura wody według plaż i miesięcy, °C",
    note: "Z zachodu na wschód. Średnie miesięczne; latem płytka woda przy samym brzegu bywa cieplejsza.",
    tableCap: "Średnia temperatura wody przy plażach i w zatokach Cypru w poszczególnych miesiącach, °C, z zachodu na wschód",
    placeCol: "Miejsce", avg: "Średnio",
    swimH: "Kiedy się kąpać",
    verdict: ["bardzo ciepła", "komfortowa", "orzeźwiająca", "zimna"],
    june: (o: { warm: { name: string; t: S }; cool: { name: string; t: S } }) => `Na początku lata woda nagrzewa się nierównomiernie: w czerwcu najcieplejszą wodę ma ${o.warm.name} (${o.warm.t} °C), a najchłodniejszą – ${o.cool.name} (${o.cool.t} °C). Do sierpnia różnica prawie znika.`,
    resortsH: "Morze i pogoda w kurortach",
    resortsNote: "Woda w lipcu / w październiku",
    faqTitle: "Temperatura wody na Cyprze: najczęstsze pytania",
  },

  bestPage: {
    title: "Kiedy najlepiej jechać na Cypr",
    seoTitle: "Kiedy najlepiej jechać na Cypr? Pogoda miesiąc po miesiącu",
    crumb: "Kiedy jechać",
    lead: (o: { beach: S; hot: S; hotTx: S; hotNic: S; comfy: S; sights: S; wet: number }) => `Morze jest wystarczająco ciepłe na wypoczynek na plaży ${o.beach}. ${cap(o.hot)} to najgorętszy okres (${o.hotTx} °C na wybrzeżu i ${o.hotNic} °C w Nikozji), dlatego lepszy wybór to ${o.comfy}. Na spacery i zwiedzanie najlepiej jechać ${o.sights}; najbardziej deszczowy jest ${NOM[o.wet]}.`,
    desc: "Kiedy najlepiej jechać na Cypr: miesiące na plażę, zwiedzanie i wędrówki oraz temperatura, woda i opady w każdym miesiącu. Wiosna, lato, jesień i zima.",
    tableH: "Cypr miesiąc po miesiącu: pogoda i co wtedy robić",
    note: "Wybrzeże = średnia z nadmorskich miast; wędrówki = góry Troodos.",
    tableCap: "Pogoda na wybrzeżu Cypru w poszczególnych miesiącach i do czego nadaje się każdy miesiąc: plaża, zwiedzanie, wędrówki",
    cols: ["Miesiąc", "Dzień °C", "Noc °C", "Morze °C", "Dni z deszczem", "Plaża", "Zwiedzanie", "Wędrówki"],
    hotMark: "✓ upał",
    seasons: ["Wiosna", "Lato", "Jesień", "Zima"],
    seasonText: {
      spring: (o: { tx: S; tn: S; sea: S; rd: S }) => `Na wybrzeżu jest ${o.tx} °C w dzień i ${o.tn} °C w nocy, morze ma ${o.sea} °C, a deszcz pada przez ${o.rd} dni w miesiącu.`,
      summer: (o: { tx: S; sea: S; nicMax: S; mt: S }) => `Upalnie: na wybrzeżu ${o.tx} °C w dzień, a w Nikozji do ${o.nicMax} °C. Prawie nie pada, a morze ma ${o.sea} °C. Najchłodniej jest w górach Troodos: ${o.mt} °C w dzień.`,
      autumn: (o: { tx: S; sea: S; rdSep: S; rdNov: S }) => `Morze jest wciąż ciepłe (${o.sea} °C), a upał słabnie: na wybrzeżu ${o.tx} °C w dzień. Z czasem pada coraz częściej, a liczba dni z deszczem rośnie od ${o.rdSep} we wrześniu do ${o.rdNov} w listopadzie.`,
      winter: (o: { tx: S; tn: S; rd: S; mt: S }) => `Łagodnie: na wybrzeżu ${o.tx} °C w dzień i ${o.tn} °C w nocy, a deszcz pada przez ${o.rd} dni w miesiącu. W górach Troodos jest ${o.mt} °C w dzień i pada śnieg.`,
    },
    seaLink: "Temperatura wody według miesięcy i plaż",
    faqTitle: "Kiedy jechać na Cypr: najczęstsze pytania",
  },

  method: {
    /** Link to the CSV with every place's monthly numbers. */
    dataLink: "Pobierz dane (CSV)",
    /** HTML fragment, placed before the Limits section. */
    uvBody: (p: S) => `<h2>Indeks UV</h2>
<p>Typowy indeks UV w południe to dla każdego miesiąca średnia z dziennych maksimów z lat ${p}, z prognoz serwisu monitorowania atmosfery Copernicus (CAMS) przez Open-Meteo, które uwzględniają zachmurzenie i ozon. Miejscowościom w górach dodajemy około 7% na każde 1000 m wysokości. Latem indeks UV na całej wyspie sięga około 10, czyli poziomu bardzo wysokiego.</p>`,
    title: "Jak powstają nasze dane o pogodzie na Cyprze",
    seoTitle: "Jak powstają dane o pogodzie na Cyprze: źródła i dokładność",
    crumb: "Metodologia",
    desc: (period: S) => `Źródła i metoda: reanaliza ECMWF z lat ${period} skalibrowana do 8 stacji meteo na Cyprze, temperatura wody z Open-Meteo Marine. Dokładność i ograniczenia.`,
    body: (o: { n: number; period: S; seaPeriod: S; points: number }) => `
<h2>Typowa pogoda w poszczególnych miesiącach</h2>
<p>Dla każdej z ${o.n} miejscowości obliczamy typową („klimatyczną”) pogodę w każdym miesiącu: temperaturę w dzień i w nocy, liczbę dni z deszczem, sumę opadów, wilgotność i liczbę bardzo upalnych dni.</p>
<ul>
<li><strong>Dane wejściowe.</strong> Wartości dobowe z lat ${o.period} z reanalizy i archiwum prognoz ECMWF (przez Open-Meteo), w siatce 0,2° (ok. 20 km).</li>
<li><strong>Korekta na wysokość.</strong> Temperaturę przeliczamy na wysokość każdej miejscowości (−0,65 °C na 100 m), dlatego Troodos i górskie wsie są znacznie chłodniejsze od wybrzeża.</li>
<li><strong>Kalibracja do stacji.</strong> Temperaturę nocną, sumę opadów i liczbę dni z deszczem dopasowujemy do wieloletnich norm 8 stacji cypryjskiej służby meteorologicznej: Pafos, Polis, Limassol, Larnaka, Paralimni, Athalassa, Saittas i Prodromos. Temperaturę dzienną korygujemy tylko w pobliżu stacji, w promieniu ok. 15 km.</li>
</ul>
<h2>Jak dokładne są dane</h2>
<p>Metodę sprawdziliśmy na stacjach, które nie brały udziału w kalibracji. Błąd temperatury nocnej spadł z 1,9 do 0,9 °C, a błąd sumy opadów z 29% do 15%. Temperatura dzienna bez korekty odbiega od pomiarów średnio o 1,1 °C, a w górskich dolinach, takich jak Saittas, nawet o 2,5 °C.</p>
<h2>Temperatura wody</h2>
<p>Typowa temperatura wody w poszczególnych miesiącach pochodzi z Open-Meteo Marine (model Météo-France, siatka ok. 8 km) z lat ${o.seaPeriod}, dla ${o.points} punktów wzdłuż wybrzeża. Każda miejscowość korzysta z najbliższego punktu. Przy samym brzegu, na płyciźnie, woda latem bywa o 1–2 °C cieplejsza, a po sztormach chłodniejsza.</p>
<h2>Pogoda teraz i prognoza</h2>
<p>Karta „Teraz” wczytuje się w przeglądarce z Open-Meteo: aktualne warunki oraz prognoza na 24 godziny i 7 dni z modeli ECMWF i krajowych służb meteorologicznych, z korektą na wysokość miejscowości. Pod nią znajdują się linki do oficjalnych prognoz Departamentu Meteorologii Cypru.</p>
<h2>Ograniczenia</h2>
<p>To typowe wartości dla miesiąca, a nie prognoza na konkretne dni. Krótki okres (od 2021 roku) lepiej oddaje dzisiejszy, cieplejszy klimat, ale pojedynczy nietypowy rok ma większy wpływ na średnią. W sprawach związanych z bezpieczeństwem korzystaj z oficjalnych prognoz i ostrzeżeń Departamentu Meteorologii Cypru.</p>
<h2>Źródła</h2>
<ul>
<li><a href="https://open-meteo.com/" rel="noopener">Open-Meteo</a>: dane ECMWF i model morski, licencja CC BY 4.0.</li>
<li><a href="https://www.moa.gov.cy/moa/dm/dm.nsf/home_en/home_en?OpenForm" rel="noopener">Departament Meteorologii Cypru</a>: normy wieloletnie ze stacji i oficjalne prognozy.</li>
<li><a href="https://www.openstreetmap.org/copyright" rel="noopener">OpenStreetMap</a>: lista i współrzędne miejscowości.</li>
<li><a href="https://www.naturalearthdata.com/" rel="noopener">Natural Earth</a>: kontur wyspy.</li>
</ul>`,
  },

  privacy: {
    title: "Prywatność",
    desc: "Co zbiera locals.cy: bez kont i reklam, odwiedziny liczone bez plików cookie, a Google Analytics tylko za Twoją zgodą.",
    body: (issues: S) => `
<p><strong>Obowiązuje od 26 grudnia 2026 r.</strong></p>
<h2>Czego nie zbieramy</h2>
<p>Serwis nie ma reklam, formularzy ani kont i nigdy nie pytamy o imię ani dane kontaktowe. Bez Twojej zgody serwis nie zapisuje własnych plików cookie.</p>
<h2>Co się dzieje podczas przeglądania</h2>
<ul>
<li><strong>Hosting.</strong> Serwis działa na Cloudflare Pages. Cloudflare może ze względów bezpieczeństwa zapisywać adresy IP odwiedzających; zob. <a href="https://www.cloudflare.com/privacypolicy/" rel="noopener">oświadczenie Cloudflare o prywatności</a>.</li>
<li><strong>Licznik odwiedzin.</strong> Odsłony stron liczy <a href="https://www.cloudflare.com/web-analytics/" rel="noopener">Cloudflare Web Analytics</a>. Mały skrypt Cloudflare przekazuje, która strona została otwarta, z jakiego serwisu przychodzisz, Twój kraj, typ urządzenia, przeglądarkę i system operacyjny oraz to, jak szybko wczytała się strona. Według Cloudflare nie używa się do tego plików cookie ani pamięci przeglądarki i nie identyfikuje się poszczególnych odwiedzających. Jeśli bloker reklam zatrzyma skrypt, serwis działa jak zwykle.</li>
<li><strong>Google Analytics, tylko za Twoją zgodą.</strong> Jeśli w komunikacie o plikach cookie wybierzesz „Akceptuję”, wczyta się także Google Analytics. Zapisuje on pliki cookie na Twoim urządzeniu (_ga, do 6 miesięcy) i przekazuje Google, które strony otwierasz i z jakich linków, przycisków i filtrów korzystasz, jak trafiasz do serwisu, Twoją przybliżoną lokalizację oraz urządzenie i przeglądarkę. Przeglądarka dostaje losowy numer, aby kolejna wizyta nie liczyła się jako nowy odwiedzający. Funkcje reklamowe są wyłączone. Google może przetwarzać te dane poza UE i przechowuje szczegółowe zapisy do 14 miesięcy od Twojej ostatniej wizyty; zob. <a href="https://policies.google.com/technologies/partner-sites" rel="noopener">jak Google wykorzystuje te dane</a>. Jeśli odmówisz, z Google Analytics nic się nie wczytuje. Decyzję możesz zmienić linkiem „Ustawienia cookie” na dole każdej strony: jeśli tam odmówisz, pliki cookie zostaną usunięte.</li>
<li><strong>Prognoza pogody.</strong> Karty „Teraz” pobierają prognozę z <a href="https://open-meteo.com/en/terms" rel="noopener">Open-Meteo</a> bezpośrednio z Twojej przeglądarki, więc Open-Meteo widzi Twój adres IP. Przekazujemy tylko współrzędne otwartej miejscowości.</li>
<li><strong>Pamięć przeglądarki.</strong> Aby nie wczytywać prognozy dwa razy, przeglądarka przechowuje ją do 10 minut w sessionStorage. Dane zostają na Twoim urządzeniu i są usuwane po zamknięciu karty. Twoja odpowiedź na pytanie o pliki cookie jest przechowywana w localStorage przez 6 miesięcy, abyśmy nie pytali na każdej stronie.</li>
<li><strong>Czcionki</strong> wczytują się z naszego serwisu, a nie z serwerów zewnętrznych.</li>
</ul>
<h2>Linki do innych serwisów</h2>
<p>Linki do Departamentu Meteorologii Cypru i innych źródeł prowadzą do serwisów, które mają własne zasady prywatności.</p>
<h2>Kontakt</h2>
<p>Pytania i poprawki: <a href="${issues}" rel="noopener">github.com/justc3po/cyprus/issues</a>.</p>`,
  },

  og: {
    place: { kicker: "Cypr · pogoda", sub: "Pogoda teraz i miesiąc po miesiącu, °C w dzień" },
    month: { kicker: "Pogoda na Cyprze", sub: "Typowa pogoda na wybrzeżu", day: "w dzień", night: "w nocy", sea: "morze", rain: "dni z deszczem" },
    home: { kicker: (n: number) => `${n} miejscowości`, title: "Pogoda na Cyprze", sub: "Teraz i miesiąc po miesiącu · morze · opady" },
    sea: { kicker: "Cypr · morze", title: "Temperatura wody", sub: "Według miesięcy i plaż, °C" },
    best: { kicker: "Cypr · pogoda", title: "Kiedy jechać na Cypr", sub: "Plaża, zwiedzanie i wędrówki miesiąc po miesiącu" },
  },

  notFound: { title: "Nie znaleziono strony", text: "Ta strona nie istnieje." },

  names: {
    places: { nicosia: "Nikozja", paphos: "Pafos", larnaca: "Larnaka", kyrenia: "Kirenia" } as Record<string, string>,
    sea: { latchi: "Latchi i Polis", paphos: "Pafos", larnaca: "Larnaka", kyrenia: "Kirenia", morphou: "Zatoka Morfu" } as Record<string, string>,
  },
} satisfies Dict;
