// Hungarian. Same keys and signatures as en.ts. Place names never take a suffix (Hungarian would need -ban/-ben with
// vowel harmony): they stand in the nominative, with the suffix on a word next to them («Larnaca városában»,
// «Pano Platres faluban», «Paphos környékén», «Paphos időjárása»), or in a "Paphos: …" structure.
import type { Dict, P, S, Feel } from "./en";

const MN = ["Január", "Február", "Március", "Április", "Május", "Június", "Július", "Augusztus", "Szeptember", "Október", "November", "December"];
const LC = MN.map((x) => x.toLowerCase());
/** Inessive: "júliusban". */
const IN = ["januárban", "februárban", "márciusban", "áprilisban", "májusban", "júniusban", "júliusban", "augusztusban", "szeptemberben", "októberben", "novemberben", "decemberben"];
/** Ablative: "júniustól". */
const FROM = ["januártól", "februártól", "márciustól", "áprilistól", "májustól", "júniustól", "júliustól", "augusztustól", "szeptembertől", "októbertől", "novembertől", "decembertől"];
/** Adjective: "júliusi". */
const ADJ = LC.map((x) => `${x}i`);
const inM = (m: number) => IN[m];
const list = (xs: string[]) => (xs.length < 2 ? xs.join("") : `${xs.slice(0, -1).join(", ")} és ${xs[xs.length - 1]}`);
const cap = (s: string) => s.charAt(0).toUpperCase() + s.slice(1);
/** Month with its article: "a július", "az augusztus". */
const the = (m: number) => `${[3, 7, 9].includes(m) ? "az" : "a"} ${LC[m]}`;
const v = (p: P) => p.kind === 1;
/** "Larnaca városában", "Pano Platres faluban" */
const loc = (p: P) => `${p.n} ${v(p) ? "faluban" : "városában"}`;
/** "Larnaca városába", "Pano Platres faluba" */
const ill = (p: P) => `${p.n} ${v(p) ? "faluba" : "városába"}`;
const FEEL: Record<Feel, string> = { hot: "forró", vwarm: "nyáriasan meleg", warm: "meleg", mild: "enyhe", cool: "hűvös", cold: "hideg" };

export const hu = {
  site: "Ciprus időjárása",
  country: "Ciprus",
  home: "Ciprus",
  weather: "Időjárás",
  months: ["Jan", "Febr", "Márc", "Ápr", "Máj", "Jún", "Júl", "Aug", "Szep", "Okt", "Nov", "Dec"],
  monthName: MN,
  mon: LC,
  inM,
  span: (a: number, b: number) => `${FROM[a]} ${LC[b]}ig`,
  list,

  metrics: { tx: "Nappal", tn: "Éjjel", sea: "Tenger", rd: "Esős napok", pr: "Csapadék", rh: "Páratartalom", uv: "UV-index" },
  units: { tx: "°C", tn: "°C", sea: "°C", rd: "nap", pr: "mm", rh: "%", uv: "" },
  kind: ["", "Falu", "Város", "Város"],
  alt: (a: number) => `${a} m tengerszint feletti magasságban`,
  coast: "a tengerparton",
  inland: (km: number) => `${km} km-re a tengertől`,
  m: "m",
  stat: { tx: "nappal", tn: "éjjel", sea: "tenger", rd: "esős nap", dl: "óra világosság", uv: "UV-index" },
  seaAt: (n: S) => `tenger (${n})`,
  best: "Legjobb hónapok", beach: "Strand", hike: "Túrázás", sights: "Városnézés", none: "nincs",
  homeTitle: "Ciprus időjárása havonta",
  homeH1: "Ciprus időjárása: most és havonta",
  homeLead: "Jellemző nappali és éjszakai hőmérséklet, vízhőmérséklet és csapadék Ciprus minden városára és falujára.",
  monthTitle: (m: number) => `Ciprus időjárása ${inM(m)}`,
  placeTitle: (n: S) => `${n} időjárása: most és havonta`,
  mapLabel: (m: number) => `Ciprus térképe, jellemző időjárás ${inM(m)}`,
  search: "Város vagy falu keresése",
  monthWord: "hónap",
  places: (n: number) => `${n} város és falu`,
  cols: ["Hely", "Nappal °C", "Éjjel °C", "Tenger °C", "Esős napok", "Csapadék, mm", "≥35 °C-os napok"],
  yearCols: ["Hónap", "Nappal °C", "Éjjel °C", "Tenger °C", "Esős napok", "Csapadék, mm", "Világos órák", "UV-index"],
  islandRow: ["Hónap", "Part, nappal °C", "Part, éjjel °C", "Tenger °C", "Nicosia, nappal °C", "Troodos, nappal °C", "Esős napok a parton", "UV-index, part"],
  byMonth: "Hónapról hónapra", allMonths: "Minden hónap", allPlaces: "Minden város és falu", nearby: "A közelben",
  troodos: "Troodos",
  source: (period: S, seaPeriod: S) => `Levegő: napi adatok (${period}) az ECMWF reanalíziséből és előrejelzési archívumából az Open-Meteo révén, 0,2°-os rácson (kb. 20 km), az egyes helyek saját magasságára átszámítva (−0,65 °C / 100 m). Az éjszakai hőmérsékletet és a csapadékot a Ciprusi Meteorológiai Szolgálat 8 állomásának sokéves átlagaihoz kalibráltuk (Paphos, Polis, Limassol, Larnaca, Paralimni, Athalassa, Saittas, Prodromos). Tenger: Open-Meteo Marine, ${seaPeriod}, 13 pont a part mentén. Helyek: az OpenStreetMap közreműködői. Ezek a hónapra jellemző értékek, nem előrejelzés.`,

  uvSource: (p: S) => `UV-index: CAMS (Copernicus), Open-Meteo, ${p}, szokásos déli maximum.`,
  ui: {
    skip: "Ugrás a tartalomhoz",
    sections: "Rovatok",
    language: "Nyelv",
    breadcrumbs: "Navigációs útvonal",
    about: "Az oldalról",
    links: { best: "Mikor érdemes utazni", sea: "Vízhőmérséklet", method: "Honnan vannak az adatok", privacy: "Adatvédelem" },
  },

  story: {
    /** a: advice level 0 none, 1 sunscreen, 2 full protection. */
    uv: (uv: S, level: S, a: 0 | 1 | 2) => `Délben az UV-index körülbelül ${uv} (${level})${["", ", érdemes naptejet vinni", ", naptej, kalap és napszemüveg szükséges"][a]}.`,
    intro: (n: S, m: number, feel: Feel, tx: S, tn: S) => `${n} ${IN[m]}: nappal ${FEEL[feel]} az idő, kb. ${tx} °C, éjjel ${tn} °C.`,
    hot: (days: S) => `A hónap nagyjából ${days} napján 35 °C fölé megy a hőmérséklet, ezért a déli órákat érdemes árnyékban tölteni.`,
    frost: (nights: S) => `Kb. ${nights} éjszakán fagyra lehet számítani.`,
    coldNights: "Az éjszakák hidegek, érdemes meleg kabátot vinni.",
    noRain: "Szinte soha nem esik az eső.",
    rareRain: (rd: S) => `Ritkán esik: egy átlagos hónapban ${rd} esős nap van.`,
    rain: (rd: S, pr: S) => `Kb. ${rd} esős napra lehet számítani, összesen ${pr} mm csapadékkal.`,
    sea: (o: { near: boolean; point: S; km: S; t: S; q: 0 | 1 | 2 | 3 }) =>
      `${o.near ? "A tenger" : `A legközelebbi tengerparton (${o.point}, ${o.km} km) a víz`} ${o.t} °C: ${["nagyon meleg, mint a fürdővíz", "kellemes a fürdéshez", "frissítő, az edzettebbeknek való", "a legtöbb embernek túl hideg a fürdéshez"][o.q]}.`,
  },
  islandStory: (o: { m: number; tx: S; tn: S; sea: S; rd?: S; nic: S; mt: S }) =>
    `${cap(inM(o.m))} a ciprusi tengerparton nappal jellemzően ${o.tx} °C, éjjel ${o.tn} °C van. A tenger kb. ${o.sea} °C, és ${o.rd ? `átlagosan ${o.rd} napon esik az eső` : "szinte soha nem esik az eső"}. Nicosiában nappal ${o.nic} °C, a Troodos-hegységben ${o.mt} °C a jellemző.`,

  homePage: {
    seoTitle: "Ciprus időjárás most és havonta, vízhőmérséklet",
    seoDesc: (n: number) => `Ciprus időjárás most és havonta: nappali és éjszakai hőmérséklet, vízhőmérséklet és csapadék ${n} városban és faluban, a legjobb hónapok a strandoláshoz.`,
    tableH: "Ciprus időjárása hónapról hónapra",
    tableCap: "Ciprus jellemző időjárása havonta: nappali és éjszakai hőmérséklet a parton, vízhőmérséklet, Nicosia, a Troodos-hegység és az esős napok száma",
    briefH: "Ciprus éghajlata röviden",
    brief: (o: { julTx: S; janTx: S; dry: S; swim: S; julNic: S; julMt: S; n: number }) => [
      `Cipruson a Földközi-tenger egyik legmelegebb éghajlata uralkodik: hosszú, száraz nyár és enyhe, csapadékosabb tél jellemzi. A parton júliusban nappal kb. ${o.julTx} °C, januárban ${o.janTx} °C van. Alig esik az eső ${o.dry}, a tenger pedig ${o.swim} 22 °C-nál melegebb.`,
      `Az időjárás nagyban függ attól, hol vagyunk a szigeten. A sziget belsejében fekvő Nicosiában nyáron több fokkal melegebb van, mint a parton: júliusban ${o.julNic} °C. A Troodos-hegység (legfeljebb 1952 m) hűvösebb, júliusban ${o.julMt} °C, télen pedig havazik. Ezért az itt szereplő ${o.n} város és falu mindegyikének saját oldala van az aktuális időjárással, előrejelzéssel és a hónapról hónapra jellemző időjárással, a tengerszint feletti magassághoz és a tengertől való távolsághoz igazítva.`,
    ],
    guides: { best: "Mikor érdemes Ciprusra utazni", sea: "Vízhőmérséklet havonta és strandonként", method: "Honnan származnak az adataink" },
    faqTitle: "Ciprus időjárása: gyakori kérdések",
  },

  monthPage: {
    seoTitle: (m: number) => `Ciprus időjárás ${inM(m)}: vízhőmérséklet, eső`,
    seoDesc: (o: { m: number; tx: S; tn: S; sea: S; rd: S }) => `Ciprus időjárás ${inM(o.m)}: a parton nappal ${o.tx} °C, éjjel ${o.tn} °C, a tenger ${o.sea} °C, ${o.rd} esős nap. Hol a legmelegebb a levegő és a víz.`,
    swim: (m: number) => `Hol a legmelegebb a tenger ${inM(m)}`,
    warmest: (m: number) => `A legmelegebb helyek ${inM(m)}`,
    table: (m: number) => `Üdülőhelyek és városok ${inM(m)}`,
    tableCap: (title: S) => `${title}: nappali és éjszakai hőmérséklet, tenger, eső és kánikulai napok`,
    seaLink: "Vízhőmérséklet minden hónapban",
    faqTitle: (m: number) => `Ciprus ${inM(m)}: gyakori kérdések`,
  },

  placePage: {
    seoTitles: (n: S) => [`${n} időjárás: most és havonta · Ciprus`, `${n} időjárás: most és havonta`, `${n} időjárás havonta`],
    desc: (o: { n: S; warm: number; warmTx: S; cool: number; coolTx: S; sea?: S }) =>
      `${o.n} időjárás most, 7 napra és havonta: nappal ${o.warmTx} °C ${IN[o.warm]}, ${o.coolTx} °C ${IN[o.cool]}${o.sea ? `, a tenger akár ${o.sea} °C` : ""}. A legjobb hónapok az utazáshoz.`,
    byMonth: (n: S) => `${n} hónapról hónapra`,
    inMonth: (n: S, m: number) => `${n} ${inM(m)}`,
    chartH: "Hőmérséklet, tenger és eső az év során",
    chartLegend: ["nappal", "éjjel", "tenger", "esős napok"],
    bestLink: "Mikor érdemes Ciprusra utazni",
    seaLine: (label: S, jul: S, jan: S) => `${label}: ${jul} °C júliusban, ${jan} °C januárban`,
    nearbyNote: "Nappal júliusban / januárban",
    tableH: (n: S) => `${n} éghajlata havonta`,
    tableCap: (n: S) => `${n}: jellemző nappali és éjszakai hőmérséklet, vízhőmérséklet, csapadék és a nappalok hossza havonta`,
    faqTitle: (n: S) => `${n} időjárása: gyakori kérdések`,
  },

  now: {
    now: (n: S) => `Most: ${n}`, updated: (t: S) => `Frissítve: ${t}, ciprusi idő szerint`, feels: "Hőérzet", today: "Ma",
    wind: "Szél", gusts: "széllökés", kmh: "km/h", hum: "Páratartalom", rain: "Csapadék ma", mm: "mm", uv: "UV-index", sea: "Tenger", seaAt: (n: S) => `Tenger (${n})`, waves: "hullám",
    sun: "Napkelte–napnyugta", hourly: "A következő 24 óra", week: "7 nap", nowH: "Most",
    dirs: ["É", "ÉK", "K", "DK", "D", "DNy", "Ny", "ÉNy"],
    uvw: ["alacsony", "mérsékelt", "magas", "nagyon magas", "extrém"], max: "max.",
    normal: (d: number, m: number, n: S) => Math.abs(d) < 1.5 ? `Átlagos ${ADJ[m]} idő: a szokásos napi maximum ${n}°.` : `${Math.round(Math.abs(d))} fokkal ${d > 0 ? "melegebb" : "hűvösebb"}, mint egy átlagos ${ADJ[m]} napon (${n}°).`,
    rainNext: (h: S, tomorrow: boolean) => `${tomorrow ? "Holnap" : "Ma"} ${h} körül eső kezdődhet.`, rainNow: "Most esik az eső.", dry: "A következő 24 órában nem várható eső.",
    error: "Nem sikerült betölteni az aktuális előrejelzést.", retry: "Újra", loading: "Az előrejelzés betöltése…",
    source: "Előrejelzés: Open-Meteo.com (ECMWF és nemzeti meteorológiai szolgálatok), CC BY 4.0. 15 percenként frissül.",
    strip: "Az időjárás most",
    official: { h: "Hivatalos előrejelzések – Ciprusi Meteorológiai Szolgálat", forecast: "Ciprusi időjárás-előrejelzés", sea: "Tengeri előrejelzés", issued: ", kiadva:", note: "A jelentések angol nyelvűek, az időpontok ciprusi idő szerint értendők. A legfrissebb kiadás kiemelve.", all: "Minden előrejelzés" },
    wmo: {
      0: "Derült", 1: "Túlnyomóan derült", 2: "Változóan felhős", 3: "Borult", 45: "Köd", 48: "Zúzmarás köd",
      51: "Gyenge szitálás", 53: "Szitálás", 55: "Erős szitálás", 56: "Ónos szitálás", 57: "Ónos szitálás",
      61: "Gyenge eső", 63: "Eső", 65: "Erős eső", 66: "Ónos eső", 67: "Ónos eső",
      71: "Gyenge havazás", 73: "Havazás", 75: "Erős havazás", 77: "Hószemcse",
      80: "Gyenge zápor", 81: "Zápor", 82: "Erős zápor", 85: "Hózápor", 86: "Erős hózápor",
      95: "Zivatar", 96: "Zivatar jégesővel", 99: "Zivatar jégesővel",
    } as Record<number, string>,
  },

  faq: {
    place: {
      uvQ: (p: P) => `Mennyire erős a nap ${loc(p)}?`,
      /** m: month the sun is strongest; high: month phrase when the UV index is 6 or more (may be missing). */
      uvA: (o: { m: number; uv: S; level: S; high?: S }) =>
        `A nap ${inM(o.m)} a legerősebb: délben az UV-index körülbelül ${o.uv} (${o.level}).` + (o.high ? ` Az UV-index ${o.high} 6 vagy annál magasabb, ilyenkor naptej, kalap és napszemüveg szükséges.` : " Erős napvédelemre ritkán van szükség."),
      bestQ: (p: P) => `Mikor érdemes ${ill(p)} utazni?`,
      bestA: (o: { beach?: S; hike?: S; sights?: S; warm: number; tx: S; cold: number; tn: S }) => {
        const parts = [o.beach && `strandoláshoz ${o.beach}`, o.hike && `sétákhoz és túrázáshoz ${o.hike}`, o.sights && `városnézéshez ${o.sights}`].filter(Boolean);
        return parts.length
          ? `A szokásos időjárás alapján a legjobb időszak ${parts.join("; ")}. A legmelegebb hónap ${the(o.warm)} (nappal ${o.tx} °C).`
          : `A legmelegebb hónap ${the(o.warm)} (nappal ${o.tx} °C), a leghidegebb ${the(o.cold)} (éjjel ${o.tn} °C).`;
      },
      hotQ: (p: P) => `Milyen meleg van nyáron ${loc(p)}?`,
      hotA: (o: { m: number; tx: S; tn: S; hot?: S }) =>
        `A legforróbb hónap ${the(o.m)}: nappal átlagosan ${o.tx} °C, éjjel ${o.tn} °C.` + (o.hot ? ` Ebben a hónapban kb. ${o.hot} napon 35 °C fölé emelkedik a hőmérséklet.` : " 35 °C fölé ritkán megy a hőmérséklet."),
      seaQ: (p: P, near: boolean) => `Mikor elég meleg a tenger a fürdéshez ${p.n} környékén?`,
      seaA: (o: { p: P; near: boolean; point: S; km: S; swim?: S; warm: number; max: S; min: S }) =>
        `${o.near ? `${o.p.n} partjainál a víz` : `${o.p.n} legközelebbi tengerpartján (${o.point}, ${o.km} km) a víz`} ${o.swim ? `${o.swim} 22 °C-nál melegebb` : "soha nem melegszik 22 °C fölé"}. A tenger ${IN[o.warm]} a legmelegebb, kb. ${o.max} °C, télen pedig ${o.min} °C-ig hűl le.`,
      rainQ: (p: P) => `Mikor esik az eső ${loc(p)}?`,
      rainA: (o: { m: number; rd: S; pr: S; dry?: S }) =>
        `A legcsapadékosabb hónap ${the(o.m)}: kb. ${o.rd} esős nap és összesen ${o.pr} mm csapadék.` + (o.dry ? ` Alig esik az eső ${o.dry}.` : ""),
      winterQ: (p: P) => `Mennyire hideg a tél ${loc(p)}?`,
      winterA: (o: { m: number; tx: S; tn: S; frost?: S; snow: boolean }) =>
        `A leghidegebb hónap ${the(o.m)}: nappal kb. ${o.tx} °C, éjjel ${o.tn} °C.` + (o.frost ? ` Egy tél során kb. ${o.frost} fagyos éjszakára lehet számítani${o.snow ? ", a hegyekben pedig havazik" : ""}.` : " Fagy gyakorlatilag nincs."),
    },
    month: {
      uvQ: (m: number) => `Mennyire erős a nap Cipruson ${inM(m)}?`,
      /** level: UV level word; a: advice 0 none, 1 sunscreen, 2 full protection. */
      uvA: (o: { m: number; uv: S; level: S; a: 0 | 1 | 2 }) =>
        `Délben az UV-index a tengerparton ${inM(o.m)} körülbelül ${o.uv} (${o.level}). ${["Napvédelemre ritkán van szükség.", "Ha egész nap a szabadban van, hasznos a naptej.", "Naptej, kalap és napszemüveg szükséges, délben pedig érdemes árnyékban maradni."][o.a]}`,
      swimQ: (m: number) => `Lehet fürdeni Cipruson ${inM(m)}?`,
      swimA: (o: { m: number; v: 0 | 1 | 2; sea: S; warm: { name: string; t: S }; cool: { name: string; t: S } }) =>
        `${["Igen", "Igen, ha nem zavar a frissítő víz", "A legtöbben túl hidegnek találják"][o.v]}: a tenger ${inM(o.m)} kb. ${o.sea} °C. A legmelegebb vizű partszakasz ${o.warm.name} (${o.warm.t} °C), a leghűvösebb ${o.cool.name} (${o.cool.t} °C).`,
      rainQ: (m: number) => `Esik az eső Cipruson ${inM(m)}?`,
      rainA: (o: { m: number; rd?: S }) => o.rd
        ? `A parton átlagosan ${o.rd} esős nap van ${inM(o.m)}; a Troodos-hegységben több eső esik, mint a parton.`
        : `Szinte soha: a parton átlagosan kevesebb mint egy esős nap van ${inM(o.m)}.`,
      warmQ: (m: number) => `Hol a legmelegebb Cipruson ${inM(m)}?`,
      warmA: (o: { town: { name: string; t: S }; tx: S; nic: S; mt: S }) =>
        `A városok közül nappal ${o.town.name} a legmelegebb, kb. ${o.town.t} °C. A parton jellemzően ${o.tx} °C, Nicosiában ${o.nic} °C, a Troodos-hegységben ${o.mt} °C van.`,
      packQ: (m: number) => `Mit vigyünk magunkkal Ciprusra ${inM(m)}?`,
      packA: (o: { tx: S; tn: S; wear: 0 | 1 | 2 | 3 }) =>
        `A parton nappal kb. ${o.tx} °C, éjjel ${o.tn} °C van, ezért ${["könnyű nyári ruhát, kalapot és naptejet érdemes vinni; az esték is forrók", "nappalra nyári ruhát, estére egy vékony felsőt érdemes vinni", "nappalra pólót, estére pulóvert vagy könnyű dzsekit érdemes vinni", "meleg kabátot és zárt cipőt érdemes vinni, különösen éjszakára és a hegyekbe"][o.wear]}.`,
    },
    home: {
      uvQ: "Mekkora az UV-index Cipruson?",
      /** max/min: months with the highest and lowest midday UV on the coast; high: month phrase when it is 6 or more. */
      uvA: (o: { max: number; maxUv: S; min: number; minUv: S; high: S }) =>
        `A tengerparton a déli UV-index ${inM(o.max)} a legmagasabb, körülbelül ${o.maxUv}, ${inM(o.min)} pedig a legalacsonyabb, körülbelül ${o.minUv}. ${cap(o.high)} 6 vagy annál magasabb, ilyenkor naptej, kalap és napszemüveg szükséges.`,
      bestQ: "Mikor érdemes Ciprusra utazni?",
      bestA: (o: { beach: S; mild: S }) => `Strandoláshoz ${o.beach} érdemes menni: a tenger 22 °C-nál melegebb, a hőség pedig elviselhető. Sétákhoz és városnézéshez ${o.mild} a legjobb, amikor a parton nappal 17–29 °C van, és kevés az eső.`,
      seaQ: "Mikor a legmelegebb a tenger Cipruson?",
      seaA: (o: { m: number; sea: S; swim: S }) => `A tenger ${inM(o.m)} a legmelegebb, kb. ${o.sea} °C, és ${o.swim} 22 °C felett marad.`,
      hotQ: "Melyik a legforróbb hónap Cipruson?",
      hotA: (o: { m: number; tx: S; tn: S; nic: S }) => `${MN[o.m]}: a parton nappal kb. ${o.tx} °C, éjjel ${o.tn} °C, Nicosiában nappal ${o.nic} °C.`,
      snowQ: "Esik a hó Cipruson?",
      snowA: (o: { tx: S; tn: S; frost: S }) => `A parton gyakorlatilag soha. Télen a Troodos-hegységben esik a hó: ott januárban nappal kb. ${o.tx} °C, éjjel ${o.tn} °C van, és egy tél során kb. ${o.frost} fagyos éjszaka fordul elő.`,
    },
    sea: {
      warmQ: "Mikor a legmelegebb a tenger Cipruson?",
      warmA: (o: { max: number; maxT: S; min: number; minT: S }) => `${cap(inM(o.max))}: átlagosan kb. ${o.maxT} °C. A tenger ${inM(o.min)} a leghűvösebb, kb. ${o.minT} °C.`,
      startQ: "Mikor kezdődik a fürdőszezon Cipruson?",
      startA: (o: { m: number; t: S; swim: S }) => `A legtöbbek számára ${inM(o.m)}, amikor a tenger ${o.t} °C-ra melegszik fel. A víz ${o.swim} marad 22 °C felett.`,
      whereQ: "Hol a legmelegebb a tenger Cipruson?",
      whereA: (o: { a: S; b: S; c: S }) => `Éves átlagban a legmelegebb vizű partszakaszok: ${o.a} és ${o.b}; a leghűvösebb: ${o.c}. A partok között 1–2 °C a különbség, leginkább kora nyáron.`,
      winterQ: "Lehet fürdeni Cipruson télen?",
      winterA: (o: { lo: S; hi: S }) => `Télen a tenger kb. ${o.lo}–${o.hi} °C, ez az edzettebbeknek való. Néhány helyi egész évben fürdik, de a legtöbb látogató túl hidegnek találja.`,
    },
    best: {
      monthQ: "Melyik hónapban érdemes Ciprusra utazni?",
      monthA: (o: { best: S; beach: S; hot: S }) => `A legjobb hónapok: ${o.best}. Ilyenkor meleg van, de nem forróság, a tenger meleg, és kevés az eső. A strandszezon ${o.beach} tart, de ${o.hot} nagyon forró.`,
      hotQ: (m: number) => `Túl meleg van Cipruson ${inM(m)}?`,
      hotA: (o: { tx: S; tn: S; sea: S; nic: S; mt: S }) => `A parton nappal kb. ${o.tx} °C, éjjel ${o.tn} °C van: meleg, de a ${o.sea} °C-os tenger segít. A sziget belsejében nehezebb, Nicosiában ${o.nic} °C. A Troodos-hegységben a leghűvösebb: ${o.mt} °C.`,
      winterQ: "Érdemes télen Ciprusra utazni?",
      winterA: (o: { tx: S; tn: S; rd: S }) => `Igen, ha nem a strand a cél: januárban a parton nappal kb. ${o.tx} °C, éjjel ${o.tn} °C van, és havonta kb. ${o.rd} napon esik az eső. A Troodos-hegységben ilyenkor hó van.`,
      hikeQ: "Mikor a legjobb túrázni Cipruson?",
      hikeA: (o: { hike: S }) => `A Troodos-hegységben ${o.hike} érdemes túrázni, amikor nappal 14–25 °C van, és kevés az eső. Nyáron a hegyekben hűvösebb, mint a parton, de délben így is meleg van.`,
    },
  },

  seaPage: {
    title: "Vízhőmérséklet Cipruson havonta",
    crumb: "Vízhőmérséklet",
    lead: (o: { max: number; maxT: S; min: number; minT: S; swim: S; n: number }) => `A Ciprust körülvevő tenger ${IN[o.max]} a legmelegebb, kb. ${o.maxT} °C, ${IN[o.min]} pedig a leghűvösebb, kb. ${o.minT} °C. A legtöbb fürdőzőnek kellemes, 22 °C feletti víz ${o.swim} jellemző. Alább ${o.n} strand és öböl vízhőmérséklete látható hónapról hónapra.`,
    desc: (o: { max: number; maxT: S; min: number; minT: S; n: number }) => `Vízhőmérséklet Cipruson havonta: ${o.maxT} °C ${IN[o.max]}, ${o.minT} °C ${IN[o.min]}. Mikor lehet fürdeni, és hol a legmelegebb a víz – ${o.n} strand adatai.`,
    tableH: "Vízhőmérséklet strandonként és havonta, °C",
    note: "Nyugatról keletre. Havi átlagok; nyáron a part menti sekély víz melegebb lehet.",
    tableCap: "Átlagos vízhőmérséklet Ciprus strandjain és öbleiben havonta, °C, nyugatról keletre",
    placeCol: "Hely", avg: "Átlag",
    swimH: "Mikor lehet fürdeni",
    verdict: ["nagyon meleg", "kellemes", "frissítő", "hideg"],
    june: (o: { warm: { name: string; t: S }; cool: { name: string; t: S } }) => `Kora nyáron a víz egyenetlenül melegszik fel: júniusban a legmelegebb vizű partszakasz ${o.warm.name} (${o.warm.t} °C), a leghűvösebb ${o.cool.name} (${o.cool.t} °C). Augusztusra a különbség szinte eltűnik.`,
    resortsH: "Tenger és időjárás az üdülőhelyeken",
    resortsNote: "Tenger júliusban / októberben",
    faqTitle: "Vízhőmérséklet Cipruson: gyakori kérdések",
  },

  bestPage: {
    title: "Mikor érdemes Ciprusra utazni?",
    seoTitle: "Mikor érdemes Ciprusra utazni? Időjárás havonta",
    crumb: "Mikor utazzunk",
    lead: (o: { beach: S; hot: S; hotTx: S; hotNic: S; comfy: S; sights: S; wet: number }) => `A tenger ${o.beach} elég meleg a strandoláshoz. ${cap(o.hot)} a legforróbb (a parton ${o.hotTx} °C, Nicosiában ${o.hotNic} °C), ezért ${o.comfy} kellemesebb. Sétákhoz és városnézéshez ${o.sights} érdemes menni; a legcsapadékosabb hónap ${the(o.wet)}.`,
    desc: "Mikor érdemes Ciprusra utazni: a legjobb hónapok strandoláshoz, városnézéshez és túrázáshoz, hőmérséklet, tenger és eső havonta. Tavasz, nyár, ősz és tél.",
    tableH: "Ciprus hónapról hónapra: időjárás és ajánlott programok",
    note: "Part = a tengerparti városok átlaga; túrázás = Troodos-hegység.",
    tableCap: "Ciprusi tengerparti időjárás havonta, és mire alkalmas az adott hónap: strand, városnézés, túrázás",
    cols: ["Hónap", "Nappal °C", "Éjjel °C", "Tenger °C", "Esős napok", "Strand", "Városnézés", "Túrázás"],
    hotMark: "✓ forró",
    seasons: ["Tavasz", "Nyár", "Ősz", "Tél"],
    seasonText: {
      spring: (o: { tx: S; tn: S; sea: S; rd: S }) => `A parton nappal ${o.tx} °C, éjjel ${o.tn} °C, a tenger ${o.sea} °C, és havonta ${o.rd} esős nap van.`,
      summer: (o: { tx: S; sea: S; nicMax: S; mt: S }) => `Forró: a parton nappal ${o.tx} °C, Nicosiában akár ${o.nicMax} °C. Alig esik, a tenger ${o.sea} °C. A leghűvösebb a Troodos-hegység, nappal ${o.mt} °C.`,
      autumn: (o: { tx: S; sea: S; rdSep: S; rdNov: S }) => `A tenger még meleg (${o.sea} °C), a hőség viszont enyhül: a parton nappal ${o.tx} °C. Az évszak során egyre több az eső: szeptemberben ${o.rdSep}, novemberben már ${o.rdNov} esős nap van.`,
      winter: (o: { tx: S; tn: S; rd: S; mt: S }) => `Enyhe: a parton nappal ${o.tx} °C, éjjel ${o.tn} °C, és havonta ${o.rd} napon esik az eső. A Troodos-hegységben nappal ${o.mt} °C van, és havazik.`,
    },
    seaLink: "Vízhőmérséklet havonta és strandonként",
    faqTitle: "Mikor utazzunk Ciprusra: gyakori kérdések",
  },

  method: {
    /** Link to the CSV with every place's monthly numbers. */
    dataLink: "Az adatok letöltése (CSV)",
    /** HTML fragment, placed before the Limits section. */
    uvBody: (p: S) => `<h2>UV-index</h2>
<p>A szokásos déli UV-index minden hónapra a ${p} közötti napi maximumok átlaga, a Copernicus légkörfigyelő szolgálat (CAMS) előrejelzéseiből, az Open-Meteón keresztül; ezek figyelembe veszik a felhőzetet és az ózont. A hegyi településeknél 1000 méterenként mintegy 7%-ot hozzáadunk. Nyáron az UV-index az egész szigeten 10 körül van, ami nagyon magas.</p>`,
    title: "Honnan származnak a ciprusi időjárási adataink",
    seoTitle: "Ciprusi időjárási adataink: források és pontosság",
    crumb: "Módszertan",
    desc: (period: S) => `Források és módszer: ECMWF reanalízis (${period}), 8 ciprusi meteorológiai állomáshoz kalibrálva; vízhőmérséklet: Open-Meteo Marine. Pontosság és korlátok.`,
    body: (o: { n: number; period: S; seaPeriod: S; points: number }) => `
<h2>Jellemző időjárás havonta</h2>
<p>Az itt szereplő ${o.n} város és falu mindegyikére kiszámítjuk minden hónap jellemző („klimatikus”) időjárását: a nappali és éjszakai hőmérsékletet, az esős napok számát, a csapadékösszeget, a páratartalmat és a nagyon forró napok számát.</p>
<ul>
<li><strong>Bemeneti adatok.</strong> Napi értékek (${o.period}) az ECMWF reanalíziséből és előrejelzési archívumából, az Open-Meteo révén, 0,2°-os rácson (kb. 20 km).</li>
<li><strong>Magassági korrekció.</strong> A hőmérsékletet minden hely saját magasságára számítjuk át, 100 méterenként −0,65 °C-kal; ezért a Troodos és a hegyi falvak jóval hűvösebbek, mint a part.</li>
<li><strong>Kalibrálás az állomásokhoz.</strong> Az éjszakai hőmérsékletet, a csapadékösszeget és az esős napok számát a Ciprusi Meteorológiai Szolgálat 8 állomásának sokéves átlagaihoz igazítjuk: Paphos, Polis, Limassol, Larnaca, Paralimni, Athalassa, Saittas és Prodromos. A nappali hőmérsékletet csak az állomások közelében, kb. 15 km-en belül korrigáljuk.</li>
</ul>
<h2>Mennyire pontos</h2>
<p>A módszert a kalibrálásból kihagyott állomásokon teszteltük. Az éjszakai hőmérséklet hibája 1,9-ről 0,9 °C-ra, a csapadékösszegé 29%-ról 15%-ra csökkent. A korrekció nélküli nappali hőmérséklet átlagosan 1,1 °C-kal tér el, a hegyi völgyekben (például a Saittas állomásnál) akár 2,5 °C-kal is.</p>
<h2>Vízhőmérséklet</h2>
<p>A havi jellemző vízhőmérséklet az Open-Meteo Marine adataiból származik (Météo-France modell, kb. 8 km-es rács, ${o.seaPeriod}), a part mentén ${o.points} pontban. Minden hely a hozzá legközelebbi pont adatait használja. Közvetlenül a parton, a sekély vízben a tenger nyáron 1–2 °C-kal melegebb, viharok után pedig hidegebb lehet.</p>
<h2>Aktuális időjárás és előrejelzés</h2>
<p>A „Most” kártya a böngészőben töltődik be az Open-Meteo adataiból: az aktuális időjárás, valamint a következő 24 óra és 7 nap előrejelzése az ECMWF és a nemzeti meteorológiai szolgálatok modelljei alapján, a hely magasságához igazítva. Alatta a Ciprusi Meteorológiai Szolgálat hivatalos előrejelzéseire mutató linkek találhatók.</p>
<h2>Korlátok</h2>
<p>Ezek egy hónapra jellemző értékek, nem konkrét napokra szóló előrejelzések. A rövid időszak (2021-től) jobban tükrözi a mai, melegebb éghajlatot, de egy-egy szokatlan év nagyobb súllyal esik latba az átlagban. Biztonsági kérdésekben a Ciprusi Meteorológiai Szolgálat hivatalos előrejelzései és figyelmeztetései a mérvadók.</p>
<h2>Források</h2>
<ul>
<li><a href="https://open-meteo.com/" rel="noopener">Open-Meteo</a>: ECMWF-adatok és a tengeri modell, CC BY 4.0.</li>
<li><a href="https://www.moa.gov.cy/moa/dm/dm.nsf/home_en/home_en?OpenForm" rel="noopener">Ciprusi Meteorológiai Szolgálat</a>: az állomások sokéves átlagai és a hivatalos előrejelzések.</li>
<li><a href="https://www.openstreetmap.org/copyright" rel="noopener">OpenStreetMap</a>: a városok és falvak listája és koordinátái.</li>
<li><a href="https://www.naturalearthdata.com/" rel="noopener">Natural Earth</a>: a sziget körvonala.</li>
</ul>`,
  },

  privacy: {
    title: "Adatvédelem",
    desc: "Mit gyűjt a locals.cy: nincsenek fiókok és hirdetések, a látogatásokat sütik nélkül számoljuk, Google Analytics csak hozzájárulással.",
    body: (issues: S) => `
<p><strong>Hatályos 2026. december 26-tól.</strong></p>
<h2>Amit nem gyűjtünk</h2>
<p>Az oldalon nincsenek hirdetések, űrlapok vagy felhasználói fiókok, és soha nem kérjük a nevét vagy az elérhetőségét. Hozzájárulása nélkül az oldal nem helyez el saját sütiket.</p>
<h2>Mi történik böngészés közben</h2>
<ul>
<li><strong>Hoszting.</strong> Az oldal a Cloudflare Pages szolgáltatáson fut. A Cloudflare biztonsági okokból naplózhatja a látogatók IP-címét; lásd a <a href="https://www.cloudflare.com/privacypolicy/" rel="noopener">Cloudflare adatvédelmi nyilatkozatát</a>.</li>
<li><strong>Látogatásszámláló.</strong> Az oldalmegtekintéseket a <a href="https://www.cloudflare.com/web-analytics/" rel="noopener">Cloudflare Web Analytics</a> számolja. A Cloudflare egy kis szkriptje jelzi, melyik oldalt nyitották meg, melyik webhelyről érkezett, az Ön országát, az eszköz típusát, a böngészőt és az operációs rendszert, valamint azt, milyen gyorsan töltődött be az oldal. A Cloudflare szerint ehhez nem használnak sütiket vagy böngészőtárhelyet, és az egyes látogatókat nem azonosítják. Ha egy reklámblokkoló leállítja a szkriptet, az oldal ugyanúgy működik.</li>
<li><strong>Google Analytics, csak ha elfogadja.</strong> Ha a sütikről szóló üzenetben az „Elfogadom” gombra kattint, a Google Analytics is betöltődik. Sütiket tárol az eszközén (_ga, legfeljebb 6 hónapig), és közli a Google-lel, mely oldalakat nyitja meg, és mely linkeket, gombokat és szűrőket használ, hogyan talált ide, az Ön hozzávetőleges helyét, valamint az eszközét és a böngészőjét. A böngésző véletlenszerű számot kap, hogy a második látogatás ne számítson új látogatónak. A hirdetési funkciók ki vannak kapcsolva. A Google az EU-n kívül is kezelheti az adatokat, és a részletes bejegyzéseket az utolsó látogatása után legfeljebb 14 hónapig őrzi meg; lásd: <a href="https://policies.google.com/technologies/partner-sites" rel="noopener">hogyan használja a Google ezeket az adatokat</a>. Ha elutasítja, semmi sem töltődik be a Google Analyticsből. Döntését bármelyik oldal alján a „Sütibeállítások” linkkel módosíthatja: ha ott elutasítja, a sütik törlődnek.</li>
<li><strong>Időjárás-előrejelzés.</strong> A „Most” kártyák közvetlenül az Ön böngészőjéből kérik le az előrejelzést az <a href="https://open-meteo.com/en/terms" rel="noopener">Open-Meteo</a> szolgáltatástól, így az Open-Meteo látja az Ön IP-címét. Csak a megnyitott hely koordinátáit küldjük el.</li>
<li><strong>Böngészőtárhely.</strong> Hogy az előrejelzést ne kelljen kétszer betölteni, a böngésző legfeljebb 10 percig tárolja a sessionStorage-ban. Az adat az Ön eszközén marad, és a lap bezárásakor törlődik. A sütikre adott válaszát 6 hónapig a localStorage tárolja, hogy ne kérdezzük meg minden oldalon.</li>
<li><strong>A betűtípusok</strong> a saját oldalunkról töltődnek be, nem külső szerverekről.</li>
</ul>
<h2>Más oldalakra mutató linkek</h2>
<p>A Ciprusi Meteorológiai Szolgálatra és más forrásokra mutató linkek saját adatvédelmi szabályokkal rendelkező oldalakra vezetnek.</p>
<h2>Kapcsolat</h2>
<p>Kérdések és javítások: <a href="${issues}" rel="noopener">github.com/justc3po/cyprus/issues</a>.</p>`,
  },

  og: {
    place: { kicker: "Ciprus · időjárás", sub: "Időjárás most és havonta, nappali °C" },
    month: { kicker: "Ciprus időjárása", sub: "Jellemző időjárás a tengerparton", day: "nappal", night: "éjjel", sea: "tenger", rain: "esős nap" },
    home: { kicker: (n: number) => `${n} város és falu`, title: "Ciprus időjárása", sub: "Most és havonta · tenger · eső" },
    sea: { kicker: "Ciprus · tenger", title: "Vízhőmérséklet", sub: "Havonta és strandonként, °C" },
    best: { kicker: "Ciprus · időjárás", title: "Mikor érdemes utazni", sub: "Strand, városnézés és túrázás havonta" },
  },

  notFound: { title: "Az oldal nem található", text: "Ez az oldal nem létezik." },

  // Places: Hungarian travel sites mostly use the familiar spellings (Paphos, Larnaca, Limassol, Ayia Napa, Nicosia), so none are overridden.
  names: { places: {}, sea: { latchi: "Latchi és Polis", morphou: "Morphou-öböl" } },
} satisfies Dict;
