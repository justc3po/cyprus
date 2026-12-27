// Romanian. Same keys and signatures as en.ts. Place names are never declined: they only follow prepositions
// («în Larnaca», «la Omodos»), so they keep the form they arrive in. Months are lowercase inside sentences.
import type { Dict, P, S, Feel } from "./en";

const MN = ["Ianuarie", "Februarie", "Martie", "Aprilie", "Mai", "Iunie", "Iulie", "August", "Septembrie", "Octombrie", "Noiembrie", "Decembrie"];
const LC = MN.map((x) => x.toLowerCase());
const inM = (m: number) => `în ${LC[m]}`;
const list = (xs: string[]) => (xs.length < 2 ? xs.join("") : `${xs.slice(0, -1).join(", ")} și ${xs[xs.length - 1]}`);
const cap = (s: string) => s.charAt(0).toUpperCase() + s.slice(1);
/** Romanian puts "de" between a number and its noun when the last two digits are 00 or 20–99: "504 sate", "640 de sate". */
const de = (x: number | string) => {
  const s = String(x);
  if (!/^\d+$/.test(s)) return s; // decimals and ranges ("2,5", "3–5") take no "de"
  const r = Number(s) % 100;
  return Number(s) !== 0 && (r === 0 || r >= 20) ? `${s} de` : s;
};
/** Count with its noun: "1 zi", "5 zile", "21 de zile", "2,5 zile". */
const cnt = (x: number | string, one: string, many: string) => (String(x) === "1" ? `1 ${one}` : `${de(x)} ${many}`);
const zile = (x: number | string) => cnt(x, "zi", "zile");
const nopti = (x: number | string) => cnt(x, "noapte", "nopți");
/** A month list ("iulie și august") is plural; a single month is not. */
const many = (s: string) => s.includes(" și ") || s.includes(", ");
const at = (p: P) => `în ${p.n}`;
const FEEL: Record<Feel, string> = { hot: "e foarte cald", vwarm: "e cald, ca vara", warm: "e cald", mild: "e plăcut", cool: "e răcoare", cold: "e frig" };

export const ro = {
  site: "Vremea în Cipru",
  country: "Cipru",
  home: "Cipru",
  weather: "Vremea",
  months: ["Ian", "Feb", "Mar", "Apr", "Mai", "Iun", "Iul", "Aug", "Sep", "Oct", "Noi", "Dec"],
  monthName: MN,
  mon: LC,
  inM,
  span: (a: number, b: number) => `din ${LC[a]} până în ${LC[b]}`,
  list,

  metrics: { tx: "Ziua", tn: "Noaptea", sea: "Marea", rd: "Zile cu ploaie", pr: "Precipitații", rh: "Umiditate", uv: "Indice UV" },
  units: { tx: "°C", tn: "°C", sea: "°C", rd: "zile", pr: "mm", rh: "%", uv: "" },
  kind: ["", "Sat", "Oraș", "Oraș"],
  alt: (a: number) => `${a} m deasupra nivelului mării`,
  coast: "pe litoral",
  inland: (km: number) => `la ${km} km de mare`,
  m: "m",
  stat: { tx: "ziua", tn: "noaptea", sea: "marea", rd: "zile cu ploaie", dl: "ore de lumină", uv: "indice UV" },
  seaAt: (n: S) => `marea la ${n}`,
  best: "Cele mai bune luni", beach: "Plajă", hike: "Drumeții", sights: "Excursii", none: "niciuna",
  homeTitle: "Vremea în Cipru pe luni",
  homeH1: "Vremea în Cipru: acum și pe luni",
  homeLead: "Temperatura obișnuită ziua și noaptea, temperatura mării și ploile pentru fiecare oraș și sat din Cipru.",
  monthTitle: (m: number) => `Vremea în Cipru ${inM(m)}`,
  placeTitle: (n: S) => `Vremea în ${n}: acum și pe luni`,
  mapLabel: (m: number) => `Harta Ciprului, vremea obișnuită ${inM(m)}`,
  search: "Caută un oraș sau un sat",
  monthWord: "lună",
  places: (n: number) => `${de(n)} orașe și sate`,
  cols: ["Localitate", "Ziua °C", "Noaptea °C", "Marea °C", "Zile cu ploaie", "Precipitații, mm", "Zile ≥35 °C"],
  yearCols: ["Luna", "Ziua °C", "Noaptea °C", "Marea °C", "Zile cu ploaie", "Precipitații, mm", "Ore de lumină", "Indice UV"],
  islandRow: ["Luna", "Litoral, ziua °C", "Litoral, noaptea °C", "Marea °C", "Nicosia, ziua °C", "Troodos, ziua °C", "Zile cu ploaie pe litoral", "Indice UV, litoral"],
  byMonth: "Lună de lună", allMonths: "Toate lunile", allPlaces: "Toate orașele și satele", nearby: "În apropiere",
  troodos: "Troodos",
  source: (period: S, seaPeriod: S) => `Aer: date zilnice din perioada ${period}, din reanaliza și arhiva de prognoze ECMWF, prin Open-Meteo, pe o grilă de 0,2° (circa 20 km), aduse la altitudinea fiecărei localități (−0,65 °C la 100 m). Temperatura nocturnă și precipitațiile sunt calibrate după normele multianuale de la 8 stații ale Serviciului Meteorologic al Ciprului (Paphos, Polis, Limassol, Larnaca, Paralimni, Athalassa, Saittas, Prodromos). Marea: Open-Meteo Marine, ${seaPeriod}, 13 puncte de-a lungul coastei. Localități: contribuitorii OpenStreetMap. Sunt valori obișnuite pentru fiecare lună, nu o prognoză.`,

  uvSource: (p: S) => `Indice UV: CAMS (Copernicus) prin Open-Meteo, ${p}, maximul obișnuit la prânz.`,
  ui: {
    skip: "Salt la conținut",
    sections: "Secțiuni",
    language: "Limbă",
    breadcrumbs: "Fir de navigare",
    about: "Despre site",
    links: { best: "Cea mai bună perioadă", sea: "Temperatura mării", method: "Cum sunt calculate datele", privacy: "Confidențialitate" },
  },

  story: {
    /** a: advice level 0 none, 1 sunscreen, 2 full protection. */
    uv: (uv: S, level: S, a: 0 | 1 | 2) => `La prânz, indicele UV este în jur de ${uv} (${level})${["", ", așa că ia cremă de protecție solară", ", așa că ai nevoie de cremă de protecție solară, pălărie și ochelari de soare"][a]}.`,
    intro: (n: S, m: number, feel: Feel, tx: S, tn: S) => `${n} ${inM(m)}: ziua ${FEEL[feel]}, în jur de ${tx} °C, iar noaptea ${tn} °C.`,
    hot: (days: S) => `În circa ${zile(days)} pe lună se depășesc 35 °C, așa că planifică orele de prânz la umbră.`,
    frost: (nights: S) => `Se așteaptă îngheț în circa ${nopti(nights)}.`,
    coldNights: "Nopțile sunt reci, așa că ia o jachetă călduroasă.",
    noRain: "Aproape că nu plouă.",
    rareRain: (rd: S) => `Ploile sunt rare: ${zile(rd)} cu ploaie într-o lună obișnuită.`,
    rain: (rd: S, pr: S) => `Plouă în circa ${zile(rd)}, în total ${pr} mm.`,
    sea: (o: { near: boolean; point: S; km: S; t: S; q: 0 | 1 | 2 | 3 }) =>
      `${o.near ? "Marea" : `Marea cea mai apropiată (${o.point}, la ${o.km} km)`} are ${o.t} °C: ${["caldă ca apa de baie", "confortabilă pentru înot", "răcoroasă, pentru cei căliți", "prea rece pentru cei mai mulți"][o.q]}.`,
  },
  islandStory: (o: { m: number; tx: S; tn: S; sea: S; rd?: S; nic: S; mt: S }) =>
    `${cap(inM(o.m))}, pe litoralul Ciprului sunt de obicei ${o.tx} °C ziua și ${o.tn} °C noaptea. Marea are circa ${o.sea} °C, iar ${o.rd ? `plouă în medie în ${zile(o.rd)}` : "aproape că nu plouă"}. La Nicosia ziua se ajunge la ${o.nic} °C, iar în munții Troodos la ${o.mt} °C.`,

  homePage: {
    seoTitle: "Vremea în Cipru acum și pe luni, temperatura apei",
    seoDesc: (n: number) => `Vremea în Cipru acum și lună de lună: temperatura ziua și noaptea, temperatura apei și ploile în ${de(n)} orașe și sate, plus cele mai bune luni pentru plajă.`,
    tableH: "Vremea în Cipru lună de lună",
    tableCap: "Vremea obișnuită în Cipru pe luni: temperatura pe litoral ziua și noaptea, temperatura mării, Nicosia, munții Troodos și zilele cu ploaie",
    briefH: "Clima Ciprului pe scurt",
    brief: (o: { julTx: S; janTx: S; dry: S; swim: S; julNic: S; julMt: S; n: number }) => [
      `Ciprul are una dintre cele mai calde clime din Mediterana, cu veri lungi și uscate și ierni blânde, mai ploioase. Pe litoral sunt circa ${o.julTx} °C ziua în iulie și ${o.janTx} °C în ianuarie. Aproape că nu plouă ${o.dry}, iar marea are peste 22 °C ${o.swim}.`,
      `Vremea depinde mult de locul în care te afli. Nicosia, în interiorul insulei, este vara cu câteva grade mai caldă decât litoralul, cu ${o.julNic} °C în iulie. Munții Troodos (până la 1.952 m) sunt mai răcoroși, cu ${o.julMt} °C în iulie, iar iarna ninge. De aceea, fiecare dintre cele ${de(o.n)} orașe și sate de pe acest site are propria pagină cu vremea acum, prognoza și vremea obișnuită lună de lună, ajustată după altitudine și distanța față de mare.`,
    ],
    guides: { best: "Cea mai bună perioadă pentru Cipru", sea: "Temperatura mării pe luni și plaje", method: "Cum sunt calculate datele noastre" },
    faqTitle: "Vremea în Cipru: întrebări frecvente",
  },

  monthPage: {
    seoTitle: (m: number) => `Vremea în Cipru ${inM(m)}: temperatura apei, ploi`,
    seoDesc: (o: { m: number; tx: S; tn: S; sea: S; rd: S }) => `Vremea în Cipru ${inM(o.m)}: ${o.tx} °C ziua și ${o.tn} °C noaptea pe litoral, marea ${o.sea} °C, ${zile(o.rd)} cu ploaie. Unde e cel mai cald și unde e marea mai caldă.`,
    swim: (m: number) => `Unde e marea cea mai caldă ${inM(m)}`,
    warmest: (m: number) => `Cele mai calde locuri ${inM(m)}`,
    table: (m: number) => `Stațiuni și orașe ${inM(m)}`,
    tableCap: (title: S) => `${title}: temperatura ziua și noaptea, marea, ploile și zilele caniculare`,
    seaLink: "Temperatura mării în fiecare lună",
    faqTitle: (m: number) => `Cipru ${inM(m)}: întrebări frecvente`,
  },

  placePage: {
    seoTitles: (n: S) => [`Vremea în ${n}: acum și pe luni · Cipru`, `Vremea în ${n}: acum și pe luni`, `Vremea în ${n} pe luni`],
    desc: (o: { n: S; warm: number; warmTx: S; cool: number; coolTx: S; sea?: S }) =>
      `Vremea în ${o.n} acum, pe 7 zile și pe luni: ${o.warmTx} °C ziua în ${LC[o.warm]}, ${o.coolTx} °C în ${LC[o.cool]}${o.sea ? `, marea până la ${o.sea} °C` : ""}. Cele mai bune luni de vizitat.`,
    byMonth: (n: S) => `${n} pe luni`,
    inMonth: (n: S, m: number) => `${n} ${inM(m)}`,
    chartH: "Temperatura, marea și ploile de-a lungul anului",
    chartLegend: ["ziua", "noaptea", "marea", "zile cu ploaie"],
    bestLink: "Cea mai bună perioadă pentru Cipru",
    seaLine: (label: S, jul: S, jan: S) => `${label}: ${jul} °C în iulie, ${jan} °C în ianuarie`,
    nearbyNote: "Ziua în iulie / ianuarie",
    tableH: (n: S) => `Clima în ${n} pe luni`,
    tableCap: (n: S) => `${n}: temperatura obișnuită ziua și noaptea, temperatura mării, ploile și orele de lumină pe luni`,
    faqTitle: (n: S) => `Vremea în ${n}: întrebări frecvente`,
  },

  now: {
    now: (n: S) => `Acum în ${n}`, updated: (t: S) => `Actualizat la ${t}, ora Ciprului`, feels: "Se simte ca", today: "Azi",
    wind: "Vânt", gusts: "rafale", kmh: "km/h", hum: "Umiditate", rain: "Ploaie azi", mm: "mm", uv: "Indice UV", sea: "Marea", seaAt: (n: S) => `Marea la ${n}`, waves: "valuri",
    sun: "Lumina zilei", hourly: "Următoarele 24 de ore", week: "7 zile", nowH: "Acum",
    dirs: ["N", "NE", "E", "SE", "S", "SV", "V", "NV"],
    uvw: ["scăzut", "moderat", "ridicat", "foarte ridicat", "extrem"], max: "max.",
    normal: (d: number, m: number, n: S) => Math.abs(d) < 1.5 ? `Obișnuit pentru ${LC[m]}: maxima uzuală este de ${n}°.` : `Cu ${Math.round(Math.abs(d))}° mai ${d > 0 ? "cald" : "rece"} decât într-o zi obișnuită de ${LC[m]} (${n}°).`,
    rainNext: (h: S, tomorrow: boolean) => `Probabil va ploua ${tomorrow ? "mâine " : ""}începând de pe la ${h}.`, rainNow: "Acum plouă.", dry: "Nu se anunță ploaie în următoarele 24 de ore.",
    error: "Prognoza live nu a putut fi încărcată.", retry: "Încearcă din nou", loading: "Se încarcă prognoza live…",
    source: "Prognoză: Open-Meteo.com (ECMWF și serviciile meteorologice naționale), CC BY 4.0. Actualizată la fiecare 15 minute.",
    strip: "Vremea acum",
    official: { h: "Prognoze oficiale, Departamentul de Meteorologie al Ciprului", forecast: "Prognoza meteo pentru Cipru", sea: "Prognoza pentru mare", issued: ", emisă la:", note: "Buletinele sunt în limba engleză, iar orele sunt date după ora Ciprului. Ediția cea mai recentă este evidențiată.", all: "Toate prognozele" },
    wmo: {
      0: "Senin", 1: "Predominant senin", 2: "Parțial noros", 3: "Cer acoperit", 45: "Ceață", 48: "Ceață cu chiciură",
      51: "Burniță slabă", 53: "Burniță", 55: "Burniță densă", 56: "Burniță înghețată", 57: "Burniță înghețată",
      61: "Ploaie slabă", 63: "Ploaie", 65: "Ploaie puternică", 66: "Ploaie înghețată", 67: "Ploaie înghețată",
      71: "Ninsoare slabă", 73: "Ninsoare", 75: "Ninsoare abundentă", 77: "Zăpadă grăunțoasă",
      80: "Averse slabe", 81: "Averse", 82: "Averse puternice", 85: "Averse de ninsoare", 86: "Averse puternice de ninsoare",
      95: "Furtună", 96: "Furtună cu grindină", 99: "Furtună cu grindină",
    } as Record<number, string>,
  },

  faq: {
    place: {
      uvQ: (p: P) => `Cât de puternic este soarele ${at(p)}?`,
      /** m: month the sun is strongest; high: month phrase when the UV index is 6 or more (may be missing). */
      uvA: (o: { m: number; uv: S; level: S; high?: S }) =>
        `Soarele este cel mai puternic ${inM(o.m)}: la prânz, indicele UV ajunge la circa ${o.uv} (${o.level}).` + (o.high ? ` Indicele UV este 6 sau mai mare ${o.high}, iar atunci ai nevoie de cremă de protecție solară, pălărie și ochelari de soare.` : " Protecția solară puternică este rareori necesară."),
      bestQ: (p: P) => `Care este cea mai bună perioadă pentru a merge la ${p.n}?`,
      bestA: (o: { beach?: S; hike?: S; sights?: S; warm: number; tx: S; cold: number; tn: S }) => {
        const parts = [o.beach && `pentru plajă ${o.beach}`, o.hike && `pentru plimbări și drumeții ${o.hike}`, o.sights && `pentru vizitarea obiectivelor ${o.sights}`].filter(Boolean);
        return parts.length
          ? `După vremea obișnuită, cea mai bună perioadă este ${parts.join("; ")}. Cea mai caldă lună este ${LC[o.warm]}, cu ${o.tx} °C ziua.`
          : `Cea mai caldă lună este ${LC[o.warm]} (${o.tx} °C ziua), iar cea mai rece este ${LC[o.cold]} (${o.tn} °C noaptea).`;
      },
      hotQ: (p: P) => `Cât de cald este vara ${at(p)}?`,
      hotA: (o: { m: number; tx: S; tn: S; hot?: S }) =>
        `${MN[o.m]} este luna cea mai caldă, cu o medie de ${o.tx} °C ziua și ${o.tn} °C noaptea.` + (o.hot ? ` În circa ${zile(o.hot)} din această lună se depășesc 35 °C.` : " Rareori se depășesc 35 °C."),
      seaQ: (p: P, near: boolean) => `Când este marea destul de caldă pentru înot ${near ? `la ${p.n}` : `aproape de ${p.n}`}?`,
      seaA: (o: { p: P; near: boolean; point: S; km: S; swim?: S; warm: number; max: S; min: S }) =>
        `Marea ${o.near ? `la ${o.p.n}` : `cea mai apropiată de ${o.p.n} (${o.point}, la ${o.km} km)`} ${o.swim ? `are peste 22 °C ${o.swim}` : "nu trece niciodată de 22 °C"}. Este cea mai caldă în ${LC[o.warm]}, cu circa ${o.max} °C, iar iarna se răcește până la ${o.min} °C.`,
      rainQ: (p: P) => `Când plouă ${at(p)}?`,
      rainA: (o: { m: number; rd: S; pr: S; dry?: S }) =>
        `${MN[o.m]} este luna cea mai ploioasă, cu ploaie în circa ${zile(o.rd)} și ${o.pr} mm în total.` + (o.dry ? ` Aproape că nu plouă ${o.dry}.` : ""),
      winterQ: (p: P) => `Cât de frig este iarna ${at(p)}?`,
      winterA: (o: { m: number; tx: S; tn: S; frost?: S; snow: boolean }) =>
        `Cea mai rece lună este ${LC[o.m]}, cu circa ${o.tx} °C ziua și ${o.tn} °C noaptea.` + (o.frost ? ` Într-o iarnă sunt circa ${nopti(o.frost)} cu îngheț${o.snow ? ", iar la munte ninge" : ""}.` : " Înghețul aproape că nu există."),
    },
    month: {
      uvQ: (m: number) => `Cât de puternic este soarele în Cipru ${inM(m)}?`,
      /** level: UV level word; a: advice 0 none, 1 sunscreen, 2 full protection. */
      uvA: (o: { m: number; uv: S; level: S; a: 0 | 1 | 2 }) =>
        `La prânz, indicele UV pe litoral ajunge ${inM(o.m)} la circa ${o.uv} (${o.level}). ${["Protecția solară este rareori necesară.", "Dacă stai toată ziua afară, crema de protecție solară este utilă.", "Ai nevoie de cremă de protecție solară, pălărie și ochelari de soare, iar la prânz e mai bine să stai la umbră."][o.a]}`,
      swimQ: (m: number) => `Se poate face baie în mare în Cipru ${inM(m)}?`,
      swimA: (o: { m: number; v: 0 | 1 | 2; sea: S; warm: { name: string; t: S }; cool: { name: string; t: S } }) =>
        `${["Da", "Da, dacă nu te deranjează apa răcoroasă", "Pentru cei mai mulți, apa e prea rece"][o.v]}: ${inM(o.m)} marea are circa ${o.sea} °C. Cea mai caldă este la ${o.warm.name} (${o.warm.t} °C), iar cea mai rece la ${o.cool.name} (${o.cool.t} °C).`,
      rainQ: (m: number) => `Plouă în Cipru ${inM(m)}?`,
      rainA: (o: { m: number; rd?: S }) => o.rd
        ? `Pe litoral sunt în medie ${zile(o.rd)} cu ploaie ${inM(o.m)}; în munții Troodos plouă mai mult decât pe litoral.`
        : `Aproape niciodată: pe litoral, ${inM(o.m)} este în medie mai puțin de o zi cu ploaie.`,
      warmQ: (m: number) => `Unde este cel mai cald în Cipru ${inM(m)}?`,
      warmA: (o: { town: { name: string; t: S }; tx: S; nic: S; mt: S }) =>
        `Dintre orașe, cel mai cald ziua este în ${o.town.name}, cu circa ${o.town.t} °C. Pe litoral sunt de obicei ${o.tx} °C, la Nicosia ${o.nic} °C, iar în munții Troodos ${o.mt} °C.`,
      packQ: (m: number) => `Ce să iei în bagaj pentru Cipru ${inM(m)}?`,
      packA: (o: { tx: S; tn: S; wear: 0 | 1 | 2 | 3 }) =>
        `Pe litoral sunt circa ${o.tx} °C ziua și ${o.tn} °C noaptea, așa că ia ${["haine lejere de vară, o pălărie și cremă cu protecție solară; și serile sunt fierbinți", "haine de vară pentru zi și ceva subțire pentru seară", "un tricou pentru zi și un pulover sau o jachetă subțire pentru seară", "o jachetă călduroasă și încălțăminte închisă, mai ales pentru seară și pentru munte"][o.wear]}.`,
    },
    home: {
      uvQ: "Care este indicele UV în Cipru?",
      /** max/min: months with the highest and lowest midday UV on the coast; high: month phrase when it is 6 or more. */
      uvA: (o: { max: number; maxUv: S; min: number; minUv: S; high: S }) =>
        `Pe litoral, indicele UV la prânz este cel mai mare ${inM(o.max)}, circa ${o.maxUv}, și cel mai mic ${inM(o.min)}, circa ${o.minUv}. Indicele este 6 sau mai mare ${o.high}, iar atunci ai nevoie de cremă de protecție solară, pălărie și ochelari de soare.`,
      bestQ: "Care este cea mai bună perioadă pentru a vizita Ciprul?",
      bestA: (o: { beach: S; mild: S }) => `Pentru o vacanță la plajă, mergi ${o.beach}: marea are peste 22 °C, iar căldura e suportabilă. Pentru plimbări și vizitarea obiectivelor, mergi ${o.mild}, când pe litoral sunt 17–29 °C ziua și plouă puțin.`,
      seaQ: "Când este marea cea mai caldă în Cipru?",
      seaA: (o: { m: number; sea: S; swim: S }) => `Marea este cea mai caldă ${inM(o.m)}, cu circa ${o.sea} °C, și rămâne peste 22 °C ${o.swim}.`,
      hotQ: "Care este cea mai caldă lună în Cipru?",
      hotA: (o: { m: number; tx: S; tn: S; nic: S }) => `${MN[o.m]}: circa ${o.tx} °C ziua și ${o.tn} °C noaptea pe litoral, iar la Nicosia ${o.nic} °C ziua.`,
      snowQ: "Ninge în Cipru?",
      snowA: (o: { tx: S; tn: S; frost: S }) => `Pe litoral, practic niciodată. Iarna ninge în munții Troodos, unde în ianuarie sunt circa ${o.tx} °C ziua și ${o.tn} °C noaptea, cu aproximativ ${nopti(o.frost)} cu îngheț pe iarnă.`,
    },
    sea: {
      warmQ: "Când este marea cea mai caldă în Cipru?",
      warmA: (o: { max: number; maxT: S; min: number; minT: S }) => `${cap(inM(o.max))}, cu circa ${o.maxT} °C în medie. Marea este cea mai rece ${inM(o.min)}, cu circa ${o.minT} °C.`,
      startQ: "Când începe sezonul de baie în Cipru?",
      startA: (o: { m: number; t: S; swim: S }) => `Pentru cei mai mulți, ${inM(o.m)}, când marea ajunge la ${o.t} °C. Rămâne peste 22 °C ${o.swim}.`,
      whereQ: "Unde este marea cea mai caldă în Cipru?",
      whereA: (o: { a: S; b: S; c: S }) => `În medie pe tot anul, apa este cea mai caldă la ${o.a} și ${o.b} și cea mai rece la ${o.c}. Coastele diferă cu 1–2 °C, cel mai mult la începutul verii.`,
      winterQ: "Se poate face baie în mare iarna în Cipru?",
      winterA: (o: { lo: S; hi: S }) => `Iarna marea are circa ${o.lo}–${o.hi} °C, deci e pentru cei căliți. Unii localnici înoată tot anul, dar majoritatea turiștilor o găsesc prea rece.`,
    },
    best: {
      monthQ: "Care este cea mai bună lună pentru a vizita Ciprul?",
      monthA: (o: { best: S; beach: S; hot: S }) => `${many(o.best) ? `Cele mai bune luni sunt ${o.best}` : `Cea mai bună lună este ${o.best}`}: e cald, dar nu canicular, marea e caldă și plouă puțin. Sezonul de plajă ține ${o.beach}, dar ${o.hot} ${many(o.hot) ? "sunt foarte călduroase" : "este foarte călduroasă"}.`,
      hotQ: (m: number) => `Este prea cald în Cipru ${inM(m)}?`,
      hotA: (o: { tx: S; tn: S; sea: S; nic: S; mt: S }) => `Pe litoral sunt circa ${o.tx} °C ziua și ${o.tn} °C noaptea: e cald, dar marea de ${o.sea} °C ajută. În interior e mai greu, cu ${o.nic} °C la Nicosia. Cel mai răcoros e în munții Troodos, cu ${o.mt} °C.`,
      winterQ: "Merită să vizitezi Ciprul iarna?",
      winterA: (o: { tx: S; tn: S; rd: S }) => `Da, dacă nu ai nevoie de plajă: în ianuarie, pe litoral sunt circa ${o.tx} °C ziua și ${o.tn} °C noaptea, cu ploaie în aproximativ ${zile(o.rd)} pe lună. În această perioadă, în munții Troodos este zăpadă.`,
      hikeQ: "Care este cea mai bună perioadă pentru drumeții în Cipru?",
      hikeA: (o: { hike: S }) => `În munții Troodos, mergi ${o.hike}, când ziua sunt 14–25 °C și plouă puțin. Vara, la munte e mai răcoare decât pe litoral, dar la prânz tot e cald.`,
    },
  },

  seaPage: {
    title: "Temperatura mării în Cipru pe luni",
    crumb: "Temperatura mării",
    lead: (o: { max: number; maxT: S; min: number; minT: S; swim: S; n: number }) => `Marea din jurul Ciprului este cea mai caldă în ${LC[o.max]}, cu circa ${o.maxT} °C, și cea mai rece în ${LC[o.min]}, cu circa ${o.minT} °C. Are peste 22 °C, deci e confortabilă pentru cei mai mulți, ${o.swim}. Mai jos găsești temperatura apei la ${de(o.n)} plaje și golfuri, lună de lună.`,
    desc: (o: { max: number; maxT: S; min: number; minT: S; n: number }) => `Temperatura apei în Cipru pe luni: ${o.maxT} °C în ${LC[o.max]}, ${o.minT} °C în ${LC[o.min]}. Când poți face baie și unde e apa cea mai caldă, la ${de(o.n)} plaje.`,
    tableH: "Temperatura apei pe plaje și luni, °C",
    note: "De la vest la est. Medii lunare; vara, în apa mică de lângă mal poate fi mai cald.",
    tableCap: "Temperatura medie a mării la plajele și golfurile din Cipru pe luni, °C, de la vest la est",
    placeCol: "Locul", avg: "Media",
    swimH: "Când să faci baie",
    verdict: ["foarte caldă", "confortabilă", "răcoroasă", "rece"],
    june: (o: { warm: { name: string; t: S }; cool: { name: string; t: S } }) => `La începutul verii apa se încălzește inegal: în iunie este cea mai caldă la ${o.warm.name} (${o.warm.t} °C) și cea mai rece la ${o.cool.name} (${o.cool.t} °C). Până în august diferența aproape dispare.`,
    resortsH: "Marea și vremea în stațiuni",
    resortsNote: "Marea în iulie / octombrie",
    faqTitle: "Temperatura mării în Cipru: întrebări frecvente",
  },

  bestPage: {
    title: "Cea mai bună perioadă pentru a vizita Ciprul",
    seoTitle: "Cea mai bună perioadă pentru Cipru: vremea pe luni",
    crumb: "Când să mergi",
    lead: (o: { beach: S; hot: S; hotTx: S; hotNic: S; comfy: S; sights: S; wet: number }) => `Marea e suficient de caldă pentru o vacanță la plajă ${o.beach}. ${cap(o.hot)} ${many(o.hot) ? "sunt cele mai calde luni" : "este cea mai caldă lună"}, cu ${o.hotTx} °C pe litoral și ${o.hotNic} °C la Nicosia, așa că ${o.comfy} ${many(o.comfy) ? "sunt mai confortabile" : "este mai confortabilă"}. Pentru plimbări și vizitarea obiectivelor, mergi ${o.sights}; ${LC[o.wet]} este luna cea mai ploioasă.`,
    desc: "Cea mai bună perioadă pentru Cipru: lunile pentru plajă, excursii și drumeții, cu temperatura, marea și ploile pe luni. Primăvara, vara, toamna și iarna.",
    tableH: "Ciprul lună de lună: vremea și activitățile potrivite",
    note: "Litoral = media orașelor de pe coastă; drumeții = munții Troodos.",
    tableCap: "Vremea pe litoralul Ciprului pe luni și activitățile potrivite fiecărei luni: plajă, excursii, drumeții",
    cols: ["Luna", "Ziua °C", "Noaptea °C", "Marea °C", "Zile cu ploaie", "Plajă", "Excursii", "Drumeții"],
    hotMark: "✓ caniculă",
    seasons: ["Primăvara", "Vara", "Toamna", "Iarna"],
    seasonText: {
      spring: (o: { tx: S; tn: S; sea: S; rd: S }) => `Pe litoral sunt ${o.tx} °C ziua și ${o.tn} °C noaptea, marea are ${o.sea} °C și plouă în ${zile(o.rd)} pe lună.`,
      summer: (o: { tx: S; sea: S; nicMax: S; mt: S }) => `Foarte cald: ${o.tx} °C ziua pe litoral și până la ${o.nicMax} °C la Nicosia. Aproape că nu plouă, iar marea are ${o.sea} °C. Cel mai răcoros este în munții Troodos, cu ${o.mt} °C ziua.`,
      autumn: (o: { tx: S; sea: S; rdSep: S; rdNov: S }) => `Marea e încă caldă (${o.sea} °C), iar căldura scade la ${o.tx} °C ziua pe litoral. Ploile se înmulțesc pe parcursul sezonului, de la ${zile(o.rdSep)} cu ploaie în septembrie la ${o.rdNov} în noiembrie.`,
      winter: (o: { tx: S; tn: S; rd: S; mt: S }) => `Vreme blândă: ${o.tx} °C ziua și ${o.tn} °C noaptea pe litoral, cu ploaie în ${zile(o.rd)} pe lună. În munții Troodos sunt ${o.mt} °C ziua și ninge.`,
    },
    seaLink: "Temperatura mării pe luni și plaje",
    faqTitle: "Când să mergi în Cipru: întrebări frecvente",
  },

  method: {
    /** Link to the CSV with every place's monthly numbers. */
    dataLink: "Descarcă datele (CSV)",
    /** HTML fragment, placed before the Limits section. */
    uvBody: (p: S) => `<h2>Indicele UV</h2>
<p>Indicele UV obișnuit la prânz este, pentru fiecare lună, media maximelor zilnice din perioada ${p}, din prognozele serviciului Copernicus de monitorizare a atmosferei (CAMS), prin Open-Meteo, care țin cont de nori și de ozon. Pentru localitățile de munte adăugăm circa 7% la fiecare 1000 m altitudine. Vara, indicele UV ajunge la circa 10 pe toată insula, un nivel foarte ridicat.</p>`,
    title: "Cum sunt calculate datele noastre despre vremea din Cipru",
    seoTitle: "Cum calculăm datele meteo pentru Cipru: surse, precizie",
    crumb: "Metodologie",
    desc: (period: S) => `Surse și metodă: reanaliza ECMWF pentru ${period}, calibrată după 8 stații meteo din Cipru; temperatura mării din Open-Meteo Marine. Precizie și limite.`,
    body: (o: { n: number; period: S; seaPeriod: S; points: number }) => `
<h2>Vremea obișnuită pe luni</h2>
<p>Pentru fiecare dintre cele ${de(o.n)} orașe și sate calculăm vremea obișnuită („climatică”) a fiecărei luni: temperatura ziua și noaptea, zilele cu ploaie, cantitatea de precipitații, umiditatea și numărul zilelor foarte calde.</p>
<ul>
<li><strong>Datele de intrare.</strong> Valori zilnice din perioada ${o.period}, din reanaliza și arhiva de prognoze ECMWF, prin Open-Meteo, pe o grilă de 0,2° (circa 20 km).</li>
<li><strong>Corecția de altitudine.</strong> Temperatura este adusă la altitudinea fiecărei localități, cu −0,65 °C la fiecare 100 m. De aceea Troodos și satele de munte sunt mult mai răcoroase decât litoralul.</li>
<li><strong>Calibrarea după stații.</strong> Temperatura nocturnă, precipitațiile și zilele cu ploaie sunt ajustate după normele multianuale de la 8 stații ale Serviciului Meteorologic al Ciprului: Paphos, Polis, Limassol, Larnaca, Paralimni, Athalassa, Saittas și Prodromos. Temperatura de zi este corectată doar în apropierea stațiilor, pe o rază de circa 15 km.</li>
</ul>
<h2>Cât de precise sunt datele</h2>
<p>Am testat metoda pe stații care nu au fost folosite la calibrare. Eroarea temperaturii nocturne a scăzut de la 1,9 la 0,9 °C, iar eroarea precipitațiilor de la 29% la 15%. Temperatura de zi fără corecție diferă în medie cu 1,1 °C, iar în văile de munte, cum este Saittas, cu până la 2,5 °C.</p>
<h2>Temperatura mării</h2>
<p>Temperatura obișnuită a mării pe luni provine din Open-Meteo Marine (modelul Météo-France, grilă de circa 8 km) pentru perioada ${o.seaPeriod}, în ${de(o.points)} puncte de-a lungul coastei. Fiecare localitate folosește punctul cel mai apropiat. Chiar lângă mal, în apa mică, marea poate fi vara cu 1–2 °C mai caldă, iar după furtuni mai rece.</p>
<h2>Vremea acum și prognoza</h2>
<p>Cardul „Acum” se încarcă în browserul tău din Open-Meteo: condițiile actuale și prognoza pentru următoarele 24 de ore și 7 zile, după modelele ECMWF și ale serviciilor meteorologice naționale, ajustate la altitudinea localității. Sub el sunt linkuri către prognozele oficiale ale Departamentului de Meteorologie al Ciprului.</p>
<h2>Limite</h2>
<p>Acestea sunt valori obișnuite pentru o lună, nu o prognoză pentru anumite date. Perioada scurtă (din 2021) reflectă mai bine clima actuală, mai caldă, dar un singur an neobișnuit cântărește mai mult în medie. Pentru orice ține de siguranță, folosește prognozele și avertizările oficiale ale Departamentului de Meteorologie al Ciprului.</p>
<h2>Surse</h2>
<ul>
<li><a href="https://open-meteo.com/" rel="noopener">Open-Meteo</a>: datele ECMWF și modelul marin, CC BY 4.0.</li>
<li><a href="https://www.moa.gov.cy/moa/dm/dm.nsf/home_en/home_en?OpenForm" rel="noopener">Departamentul de Meteorologie al Ciprului</a>: normele stațiilor și prognozele oficiale.</li>
<li><a href="https://www.openstreetmap.org/copyright" rel="noopener">OpenStreetMap</a>: lista și coordonatele orașelor și satelor.</li>
<li><a href="https://www.naturalearthdata.com/" rel="noopener">Natural Earth</a>: conturul insulei.</li>
</ul>`,
  },

  privacy: {
    title: "Confidențialitate",
    desc: "Ce colectează locals.cy: fără conturi și reclame, vizite numărate fără cookie-uri și Google Analytics doar dacă îl accepți.",
    body: (issues: S) => `
<p><strong>În vigoare din 26 decembrie 2026.</strong></p>
<h2>Ce nu colectăm</h2>
<p>Site-ul nu are reclame, formulare sau conturi și nu îți cerem niciodată numele sau datele de contact. Fără acordul tău, site-ul nu setează cookie-uri proprii.</p>
<h2>Ce se întâmplă când navighezi</h2>
<ul>
<li><strong>Găzduire.</strong> Site-ul rulează pe Cloudflare Pages. Cloudflare poate înregistra adresele IP ale vizitatorilor din motive de securitate; vezi <a href="https://www.cloudflare.com/privacypolicy/" rel="noopener">declarația de confidențialitate Cloudflare</a>.</li>
<li><strong>Contor de vizite.</strong> <a href="https://www.cloudflare.com/web-analytics/" rel="noopener">Cloudflare Web Analytics</a> numără afișările de pagini. Un mic script Cloudflare transmite ce pagină a fost deschisă, de pe ce site ai venit, țara ta, tipul de dispozitiv, browserul și sistemul de operare, precum și cât de repede s-a încărcat pagina. Potrivit Cloudflare, pentru asta nu se folosesc cookie-uri sau stocarea din browser, iar vizitatorii nu sunt identificați individual. Dacă un program de blocare a reclamelor oprește scriptul, site-ul funcționează ca de obicei.</li>
<li><strong>Google Analytics, doar dacă îl accepți.</strong> Dacă apeși „Accept” în mesajul despre cookie-uri, se încarcă și Google Analytics. Acesta salvează cookie-uri pe dispozitivul tău (_ga, până la 6 luni) și transmite către Google ce pagini deschizi și ce linkuri, butoane și filtre folosești, cum ai găsit site-ul, locația ta aproximativă, dispozitivul și browserul. Browserul primește un număr aleatoriu, ca o a doua vizită să nu fie numărată drept vizitator nou. Funcțiile de publicitate sunt dezactivate. Google poate prelucra datele în afara UE și păstrează înregistrările detaliate până la 14 luni după ultima ta vizită; vezi <a href="https://policies.google.com/technologies/partner-sites" rel="noopener">cum folosește Google aceste date</a>. Dacă refuzi, nu se încarcă nimic din Google Analytics. Te poți răzgândi prin linkul „Setări cookie-uri” din josul fiecărei pagini: dacă refuzi acolo, cookie-urile se șterg.</li>
<li><strong>Prognoza meteo.</strong> Cardurile „Acum” cer prognoza de la <a href="https://open-meteo.com/en/terms" rel="noopener">Open-Meteo</a> direct din browserul tău, așa că Open-Meteo îți vede adresa IP. Trimitem doar coordonatele localității pe care ai deschis-o.</li>
<li><strong>Stocarea în browser.</strong> Ca să nu încarce prognoza de două ori, browserul o păstrează până la 10 minute în sessionStorage. Datele rămân pe dispozitivul tău și se șterg când închizi fila. Răspunsul tău despre cookie-uri se păstrează în localStorage timp de 6 luni, ca să nu întrebăm pe fiecare pagină.</li>
<li><strong>Fonturile</strong> se încarcă de pe site-ul nostru, nu de pe servere terțe.</li>
</ul>
<h2>Linkuri către alte site-uri</h2>
<p>Linkurile către Departamentul de Meteorologie al Ciprului și către alte surse duc la site-uri cu propriile reguli de confidențialitate.</p>
<h2>Contact</h2>
<p>Întrebări și corecturi: <a href="${issues}" rel="noopener">github.com/justc3po/cyprus/issues</a>.</p>`,
  },

  og: {
    place: { kicker: "Cipru · vremea", sub: "Vremea acum și pe luni, °C ziua" },
    month: { kicker: "Vremea în Cipru", sub: "Vremea obișnuită pe litoral", day: "ziua", night: "noaptea", sea: "marea", rain: "zile cu ploaie" },
    home: { kicker: (n: number) => `${de(n)} orașe și sate`, title: "Vremea în Cipru", sub: "Acum și pe luni · marea · ploile" },
    sea: { kicker: "Cipru · marea", title: "Temperatura mării", sub: "Pe luni și plaje, °C" },
    best: { kicker: "Cipru · vremea", title: "Când să mergi în Cipru", sub: "Plajă, excursii și drumeții pe luni" },
  },

  notFound: { title: "Pagina nu a fost găsită", text: "Această pagină nu există." },

  // Romanian uses the English spellings for Cypriot towns (Paphos, Limassol, Larnaca, Nicosia, Ayia Napa…).
  names: { places: {}, sea: { latchi: "Latchi și Polis", morphou: "Golful Morphou" } },
} satisfies Dict;
