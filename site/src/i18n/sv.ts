// Swedish. Same keys and signatures as en.ts. Place names are never declined: no genitive -s on a name, the sentence
// uses a preposition instead («i Pafos», «vid Protaras»). Months are lowercase inside sentences.
import type { Dict, P, S, Feel } from "./en";

const LC = ["januari", "februari", "mars", "april", "maj", "juni", "juli", "augusti", "september", "oktober", "november", "december"];
const cap = (s: string) => s.charAt(0).toUpperCase() + s.slice(1);
const MN = LC.map(cap);
const inM = (m: number) => `i ${LC[m]}`;
const list = (xs: string[]) => (xs.length < 2 ? xs.join("") : `${xs.slice(0, -1).join(", ")} och ${xs[xs.length - 1]}`);
const FEEL: Record<Feel, string> = { hot: "hett", vwarm: "sommarvarmt", warm: "varmt", mild: "milt", cool: "svalt", cold: "kallt" };
const DM = "Cyperns meteorologiska myndighet";

export const sv = {
  site: "Väder på Cypern",
  country: "Cypern",
  home: "Cypern",
  weather: "Väder",
  months: ["Jan", "Feb", "Mar", "Apr", "Maj", "Jun", "Jul", "Aug", "Sep", "Okt", "Nov", "Dec"],
  monthName: MN,
  mon: LC,
  inM,
  span: (a: number, b: number) => `från ${LC[a]} till ${LC[b]}`,
  list,

  metrics: { tx: "Dag", tn: "Natt", sea: "Hav", rd: "Regndagar", pr: "Nederbörd", rh: "Luftfuktighet", uv: "UV-index" },
  units: { tx: "°C", tn: "°C", sea: "°C", rd: "dagar", pr: "mm", rh: "%", uv: "" },
  kind: ["", "By", "Stad", "Stad"],
  alt: (a: number) => `${a} m över havet`,
  coast: "vid kusten",
  inland: (km: number) => `${km} km från havet`,
  m: "m",
  stat: { tx: "dagtid", tn: "nattetid", sea: "havet", rd: "regndagar", dl: "timmar dagsljus", uv: "UV-index" },
  seaAt: (n: S) => `havet vid ${n}`,
  best: "Bästa månaderna", beach: "Strand", hike: "Vandring", sights: "Sightseeing", none: "inga",
  homeTitle: "Väder på Cypern månad för månad",
  homeH1: "Väder på Cypern: just nu och månad för månad",
  homeLead: "Normal temperatur dag och natt, vattentemperatur och regn för varje stad och by på Cypern.",
  monthTitle: (m: number) => `Väder på Cypern ${inM(m)}`,
  placeTitle: (n: S) => `Väder i ${n}: just nu och månad för månad`,
  mapLabel: (m: number) => `Karta över Cypern, normalt väder ${inM(m)}`,
  search: "Sök stad eller by",
  monthWord: "månad",
  places: (n: number) => `${n} städer och byar`,
  cols: ["Ort", "Dag °C", "Natt °C", "Hav °C", "Regndagar", "Nederbörd, mm", "Dagar ≥35 °C"],
  yearCols: ["Månad", "Dag °C", "Natt °C", "Hav °C", "Regndagar", "Nederbörd, mm", "Dagsljus, h", "UV-index"],
  islandRow: ["Månad", "Kusten, dag °C", "Kusten, natt °C", "Hav °C", "Nicosia, dag °C", "Troodos, dag °C", "Regndagar vid kusten", "UV-index, kusten"],
  byMonth: "Månad för månad", allMonths: "Alla månader", allPlaces: "Alla städer och byar", nearby: "I närheten",
  troodos: "Troodos",
  source: (period: S, seaPeriod: S) => `Luft: dagliga data för ${period} från ECMWF:s reanalys och prognosarkiv via Open-Meteo, i ett rutnät på 0,2° (cirka 20 km), omräknade till varje orts egen höjd (−0,65 °C per 100 m). Nattemperatur och nederbörd är kalibrerade mot långtidsnormalerna från 8 stationer hos ${DM} (Pafos, Polis, Limassol, Larnaca, Paralimni, Athalassa, Saittas, Prodromos). Hav: Open-Meteo Marine, ${seaPeriod}, 13 punkter längs kusten. Orter: OpenStreetMaps bidragsgivare. Detta är normalvärden för månaden, inte en prognos.`,

  uvSource: (p: S) => `UV-index: CAMS (Copernicus) via Open-Meteo, ${p}, normalt maxvärde mitt på dagen.`,
  ui: {
    skip: "Hoppa till innehållet",
    sections: "Avsnitt",
    language: "Språk",
    breadcrumbs: "Brödsmulor",
    about: "Om webbplatsen",
    links: { best: "Bästa restiden", sea: "Vattentemperatur", method: "Så tar vi fram våra data", privacy: "Integritet" },
  },

  story: {
    /** a: advice level 0 none, 1 sunscreen, 2 full protection. */
    uv: (uv: S, level: S, a: 0 | 1 | 2) => `Mitt på dagen är UV-index omkring ${uv} (${level})${["", ", så ta med solkräm", ", så solkräm, hatt och solglasögon behövs"][a]}.`,
    intro: (n: S, m: number, feel: Feel, tx: S, tn: S) =>
      `${cap(inM(m))} är det ${FEEL[feel]} i ${n} på dagen, omkring ${tx} °C, och ${tn} °C på natten.`,
    hot: (days: S) => `Omkring ${days} dagar i månaden blir det över 35 °C, så tillbringa mitt på dagen i skuggan.`,
    frost: (nights: S) => `Räkna med frost omkring ${nights} nätter.`,
    coldNights: "Nätterna är kalla, så packa en varm jacka.",
    noRain: "Det regnar nästan aldrig.",
    rareRain: (rd: S) => `Regn är ovanligt: ${rd} regndagar en normal månad.`,
    rain: (rd: S, pr: S) => `Räkna med regn omkring ${rd} dagar, totalt ${pr} mm.`,
    sea: (o: { near: boolean; point: S; km: S; t: S; q: 0 | 1 | 2 | 3 }) =>
      `${o.near ? `Havet är ${o.t} °C` : `Vid närmaste kust (${o.point}, ${o.km} km bort) är havet ${o.t} °C`}, ${["badkarsvarmt", "behagligt att bada i", "uppfriskande, för den som är härdad", "för kallt för de flesta"][o.q]}.`,
  },
  islandStory: (o: { m: number; tx: S; tn: S; sea: S; rd?: S; nic: S; mt: S }) =>
    `${cap(inM(o.m))} är det normalt ${o.tx} °C på dagen och ${o.tn} °C på natten längs Cyperns kust. Havet håller omkring ${o.sea} °C och ${o.rd ? `det regnar i snitt ${o.rd} dagar` : "det regnar nästan aldrig"}. I Nicosia blir det ${o.nic} °C på dagen, i Troodosbergen ${o.mt} °C.`,

  homePage: {
    seoTitle: "Väder på Cypern nu och per månad, vattentemperatur",
    seoDesc: (n: number) => `Väder på Cypern nu och månad för månad: temperatur dag och natt, vattentemperatur och regn för ${n} städer och byar, och bästa månaderna för stranden.`,
    tableH: "Väder på Cypern månad för månad",
    tableCap: "Normalt väder på Cypern per månad: temperatur dag och natt vid kusten, vattentemperatur, Nicosia, Troodosbergen och regndagar",
    briefH: "Cyperns klimat i korthet",
    brief: (o: { julTx: S; janTx: S; dry: S; swim: S; julNic: S; julMt: S; n: number }) => [
      `Cypern har ett av Medelhavets varmaste klimat, med långa, torra somrar och milda, regnigare vintrar. Vid kusten är det omkring ${o.julTx} °C på dagen i juli och ${o.janTx} °C i januari. Det regnar knappt ${o.dry}, och havet är varmare än 22 °C ${o.swim}.`,
      `Vädret beror mycket på var du är. Nicosia, inne på ön, är flera grader varmare än kusten på sommaren, med ${o.julNic} °C i juli. Troodosbergen (upp till 1 952 m) är svalare, med ${o.julMt} °C i juli, och får snö på vintern. Därför har var och en av de ${o.n} städerna och byarna här en egen sida med vädret just nu, en prognos och det normala vädret månad för månad, justerat för höjd och avstånd till havet.`,
    ],
    guides: { best: "Bästa tiden att resa till Cypern", sea: "Vattentemperatur per månad och strand", method: "Så tar vi fram våra data" },
    faqTitle: "Väder på Cypern: vanliga frågor",
  },

  monthPage: {
    seoTitle: (m: number) => `Väder på Cypern ${inM(m)}: vattentemperatur, regn`,
    seoDesc: (o: { m: number; tx: S; tn: S; sea: S; rd: S }) => `Väder på Cypern ${inM(o.m)}: ${o.tx} °C på dagen och ${o.tn} °C på natten vid kusten, havet ${o.sea} °C, ${o.rd} regndagar. Se var det är varmast i luft och vatten.`,
    swim: (m: number) => `Där havet är varmast ${inM(m)}`,
    warmest: (m: number) => `Varmaste orterna ${inM(m)}`,
    table: (m: number) => `Semesterorter och städer ${inM(m)}`,
    tableCap: (title: S) => `${title}: temperatur dag och natt, hav, regn och heta dagar`,
    seaLink: "Vattentemperatur alla månader",
    faqTitle: (m: number) => `Cypern ${inM(m)}: vanliga frågor`,
  },

  placePage: {
    seoTitles: (n: S) => [`Väder i ${n}: nu och månad för månad · Cypern`, `Väder i ${n}: nu och månad för månad`, `Väder i ${n} per månad`],
    desc: (o: { n: S; warm: number; warmTx: S; cool: number; coolTx: S; sea?: S }) =>
      `Väder i ${o.n} nu, 7 dagar framåt och månad för månad: ${o.warmTx} °C på dagen i ${LC[o.warm]}, ${o.coolTx} °C i ${LC[o.cool]}${o.sea ? `, havet upp till ${o.sea} °C` : ""}. Bästa restiden.`,
    byMonth: (n: S) => `${n} månad för månad`,
    inMonth: (n: S, m: number) => `${n} ${inM(m)}`,
    chartH: "Temperatur, hav och regn under året",
    chartLegend: ["dag", "natt", "hav", "regndagar"],
    bestLink: "Bästa tiden att resa till Cypern",
    seaLine: (label: S, jul: S, jan: S) => `${label}: ${jul} °C i juli, ${jan} °C i januari`,
    nearbyNote: "Dagtid i juli / januari",
    tableH: (n: S) => `Klimatet i ${n} månad för månad`,
    tableCap: (n: S) => `${n}: normal temperatur dag och natt, vattentemperatur, regn och dagsljus per månad`,
    faqTitle: (n: S) => `Väder i ${n}: vanliga frågor`,
  },

  now: {
    now: (n: S) => `Just nu i ${n}`, updated: (t: S) => `Uppdaterad kl. ${t}, cypriotisk tid`, feels: "Känns som", today: "I dag",
    wind: "Vind", gusts: "byar", kmh: "km/h", hum: "Luftfuktighet", rain: "Regn i dag", mm: "mm", uv: "UV-index", sea: "Havet", seaAt: (n: S) => `Havet vid ${n}`, waves: "vågor",
    sun: "Dagsljus", hourly: "Kommande 24 timmar", week: "7 dagar", nowH: "Nu",
    dirs: ["N", "NO", "O", "SO", "S", "SV", "V", "NV"],
    uvw: ["låg", "måttlig", "hög", "mycket hög", "extrem"], max: "max",
    normal: (d: number, m: number, n: S) => Math.abs(d) < 1.5 ? `Ungefär normalt för ${LC[m]}: den vanliga maxtemperaturen är ${n}°.` : `${Math.round(Math.abs(d))}° ${d > 0 ? "varmare" : "kallare"} än en vanlig dag i ${LC[m]} (${n}°).`,
    rainNext: (h: S, tomorrow: boolean) => `Regn troligt ${tomorrow ? "i morgon " : ""}från omkring kl. ${h}.`, rainNow: "Det regnar just nu.", dry: "Inget regn väntas de kommande 24 timmarna.",
    error: "Det gick inte att ladda prognosen.", retry: "Försök igen", loading: "Laddar prognosen…",
    source: "Prognos: Open-Meteo.com (ECMWF och nationella vädertjänster), CC BY 4.0. Uppdateras var 15:e minut.",
    strip: "Vädret just nu",
    official: { h: `Officiella prognoser från ${DM}`, forecast: "Väderprognos för Cypern", sea: "Sjöväderprognos", issued: ", utfärdad:", note: "Rapporterna är på engelska och tiderna anges i cypriotisk tid. Den senaste utgåvan är markerad.", all: "Alla prognoser" },
    wmo: {
      0: "Klart", 1: "Mestadels klart", 2: "Växlande molnighet", 3: "Mulet", 45: "Dimma", 48: "Underkyld dimma",
      51: "Lätt duggregn", 53: "Duggregn", 55: "Kraftigt duggregn", 56: "Underkylt duggregn", 57: "Underkylt duggregn",
      61: "Lätt regn", 63: "Regn", 65: "Kraftigt regn", 66: "Underkylt regn", 67: "Underkylt regn",
      71: "Lätt snöfall", 73: "Snöfall", 75: "Kraftigt snöfall", 77: "Kornsnö",
      80: "Lätta regnskurar", 81: "Regnskurar", 82: "Kraftiga regnskurar", 85: "Snöbyar", 86: "Kraftiga snöbyar",
      95: "Åska", 96: "Åska med hagel", 99: "Åska med hagel",
    } as Record<number, string>,
  },

  faq: {
    place: {
      uvQ: (p: P) => `Hur stark är solen i ${p.n}?`,
      /** m: month the sun is strongest; high: month phrase when the UV index is 6 or more (may be missing). */
      uvA: (o: { m: number; uv: S; level: S; high?: S }) =>
        `Solen är starkast ${inM(o.m)}: mitt på dagen är UV-index omkring ${o.uv} (${o.level}).` + (o.high ? ` UV-index är 6 eller högre ${o.high}, och då behövs solkräm, hatt och solglasögon.` : " Kraftigt solskydd behövs sällan."),
      bestQ: (p: P) => `När är bästa tiden att resa till ${p.n}?`,
      bestA: (o: { beach?: S; hike?: S; sights?: S; warm: number; tx: S; cold: number; tn: S }) => {
        const parts = [o.beach && `för stranden ${o.beach}`, o.hike && `för promenader och vandring ${o.hike}`, o.sights && `för sightseeing ${o.sights}`].filter(Boolean);
        return parts.length
          ? `Sett till det normala vädret är bästa tiden ${parts.join("; ")}. Varmaste månaden är ${LC[o.warm]}, med ${o.tx} °C på dagen.`
          : `Varmaste månaden är ${LC[o.warm]} (${o.tx} °C på dagen) och kallaste ${LC[o.cold]} (${o.tn} °C på natten).`;
      },
      hotQ: (p: P) => `Hur varmt blir det i ${p.n} på sommaren?`,
      hotA: (o: { m: number; tx: S; tn: S; hot?: S }) =>
        `${MN[o.m]} är den varmaste månaden, med i snitt ${o.tx} °C på dagen och ${o.tn} °C på natten.` + (o.hot ? ` Omkring ${o.hot} dagar den månaden blir det över 35 °C.` : " Det blir sällan över 35 °C."),
      seaQ: (p: P, near: boolean) => `När är havet tillräckligt varmt för att bada ${near ? "vid" : "nära"} ${p.n}?`,
      seaA: (o: { p: P; near: boolean; point: S; km: S; swim?: S; warm: number; max: S; min: S }) =>
        `Havet ${o.near ? `vid ${o.p.n}` : `närmast ${o.p.n} (${o.point}, ${o.km} km bort)`} ${o.swim ? `är varmare än 22 °C ${o.swim}` : "blir aldrig varmare än 22 °C"}. Det är varmast i ${LC[o.warm]}, omkring ${o.max} °C, och svalnar till ${o.min} °C på vintern.`,
      rainQ: (p: P) => `När regnar det i ${p.n}?`,
      rainA: (o: { m: number; rd: S; pr: S; dry?: S }) =>
        `${MN[o.m]} är den regnigaste månaden, med regn omkring ${o.rd} dagar och totalt ${o.pr} mm.` + (o.dry ? ` Det regnar knappt ${o.dry}.` : ""),
      winterQ: (p: P) => `Hur kallt är det i ${p.n} på vintern?`,
      winterA: (o: { m: number; tx: S; tn: S; frost?: S; snow: boolean }) =>
        `Kallaste månaden är ${LC[o.m]}, med omkring ${o.tx} °C på dagen och ${o.tn} °C på natten.` + (o.frost ? ` Räkna med omkring ${o.frost} frostnätter per vinter${o.snow ? ", och i bergen faller det snö" : ""}.` : " Frost förekommer i stort sett aldrig."),
    },
    month: {
      uvQ: (m: number) => `Hur stark är solen på Cypern ${inM(m)}?`,
      /** level: UV level word; a: advice 0 none, 1 sunscreen, 2 full protection. */
      uvA: (o: { m: number; uv: S; level: S; a: 0 | 1 | 2 }) =>
        `Mitt på dagen når UV-index omkring ${o.uv} vid kusten ${inM(o.m)} (${o.level}). ${["Solskydd behövs sällan.", "Är man ute hela dagen är solkräm bra att ha.", "Solkräm, hatt och solglasögon behövs, och runt lunch är det bäst att hålla sig i skuggan."][o.a]}`,
      swimQ: (m: number) => `Kan man bada på Cypern ${inM(m)}?`,
      swimA: (o: { m: number; v: 0 | 1 | 2; sea: S; warm: { name: string; t: S }; cool: { name: string; t: S } }) =>
        `${["Ja", "Ja, om du inte har något emot uppfriskande vatten", "De flesta tycker att det är för kallt"][o.v]}: havet håller omkring ${o.sea} °C ${inM(o.m)}. Det är varmast vid ${o.warm.name} (${o.warm.t} °C) och svalast vid ${o.cool.name} (${o.cool.t} °C).`,
      rainQ: (m: number) => `Regnar det på Cypern ${inM(m)}?`,
      rainA: (o: { m: number; rd?: S }) => o.rd
        ? `Kusten har i snitt ${o.rd} regndagar ${inM(o.m)}; i Troodosbergen regnar det mer än vid kusten.`
        : `Nästan aldrig: kusten har i snitt mindre än en regndag ${inM(o.m)}.`,
      warmQ: (m: number) => `Var är det varmast på Cypern ${inM(m)}?`,
      warmA: (o: { town: { name: string; t: S }; tx: S; nic: S; mt: S }) =>
        `Bland städerna är det varmast i ${o.town.name}, med omkring ${o.town.t} °C på dagen. Vid kusten är det normalt ${o.tx} °C, i Nicosia ${o.nic} °C och i Troodosbergen ${o.mt} °C.`,
      packQ: (m: number) => `Vad ska man packa till Cypern ${inM(m)}?`,
      packA: (o: { tx: S; tn: S; wear: 0 | 1 | 2 | 3 }) =>
        `Vid kusten är det omkring ${o.tx} °C på dagen och ${o.tn} °C på natten, så packa ${["lätta sommarkläder, solhatt och solskydd; även kvällarna är heta", "sommarkläder för dagen och ett lätt plagg till kvällen", "t-shirt på dagen och en tröja eller tunn jacka på kvällen", "en varm jacka och stängda skor, särskilt på kvällen och i bergen"][o.wear]}.`,
    },
    home: {
      uvQ: "Hur högt är UV-index på Cypern?",
      /** max/min: months with the highest and lowest midday UV on the coast; high: month phrase when it is 6 or more. */
      uvA: (o: { max: number; maxUv: S; min: number; minUv: S; high: S }) =>
        `Vid kusten är UV-index mitt på dagen högst ${inM(o.max)}, omkring ${o.maxUv}, och lägst ${inM(o.min)}, omkring ${o.minUv}. Det är 6 eller högre ${o.high}, och då behövs solkräm, hatt och solglasögon.`,
      bestQ: "När är bästa tiden att resa till Cypern?",
      bestA: (o: { beach: S; mild: S }) => `För en strandsemester, åk ${o.beach}: havet är varmare än 22 °C och värmen går att stå ut med. För promenader och sightseeing, åk ${o.mild}, när det är 17–29 °C på dagen vid kusten och lite regn.`,
      seaQ: "När är havet varmast på Cypern?",
      seaA: (o: { m: number; sea: S; swim: S }) => `Havet är varmast ${inM(o.m)}, omkring ${o.sea} °C, och håller sig över 22 °C ${o.swim}.`,
      hotQ: "Vilken är den varmaste månaden på Cypern?",
      hotA: (o: { m: number; tx: S; tn: S; nic: S }) => `${MN[o.m]}: omkring ${o.tx} °C på dagen och ${o.tn} °C på natten vid kusten, och ${o.nic} °C på dagen i Nicosia.`,
      snowQ: "Snöar det på Cypern?",
      snowA: (o: { tx: S; tn: S; frost: S }) => `I stort sett aldrig vid kusten. På vintern faller det snö i Troodosbergen, där januari ligger på omkring ${o.tx} °C på dagen och ${o.tn} °C på natten, med runt ${o.frost} frostnätter per vinter.`,
    },
    sea: {
      warmQ: "När är havet varmast på Cypern?",
      warmA: (o: { max: number; maxT: S; min: number; minT: S }) => `${cap(inM(o.max))}, med i snitt omkring ${o.maxT} °C. Havet är kallast ${inM(o.min)}, omkring ${o.minT} °C.`,
      startQ: "När börjar badsäsongen på Cypern?",
      startA: (o: { m: number; t: S; swim: S }) => `För de flesta ${inM(o.m)}, när havet når ${o.t} °C. Det håller sig över 22 °C ${o.swim}.`,
      whereQ: "Var är havet varmast på Cypern?",
      whereA: (o: { a: S; b: S; c: S }) => `Sett över hela året är vattnet varmast vid ${o.a} och ${o.b}, och svalast vid ${o.c}. Kusterna skiljer sig åt med 1–2 °C, mest i början av sommaren.`,
      winterQ: "Kan man bada på Cypern på vintern?",
      winterA: (o: { lo: S; hi: S }) => `På vintern är havet omkring ${o.lo}–${o.hi} °C, vilket passar den som är härdad. En del lokalbor badar året runt, men de flesta besökare tycker att det är för kallt.`,
    },
    best: {
      monthQ: "Vilken är den bästa månaden att resa till Cypern?",
      monthA: (o: { best: S; beach: S; hot: S }) => `De bästa månaderna är ${o.best}: varmt men inte hett, varmt hav och lite regn. Badsäsongen pågår ${o.beach}, men ${o.hot} är mycket heta.`,
      hotQ: (m: number) => `Är det för varmt på Cypern ${inM(m)}?`,
      hotA: (o: { tx: S; tn: S; sea: S; nic: S; mt: S }) => `Vid kusten är det omkring ${o.tx} °C på dagen och ${o.tn} °C på natten: hett, men havet på ${o.sea} °C hjälper. Inne på ön är det tuffare, med ${o.nic} °C i Nicosia. Svalast är det i Troodosbergen, med ${o.mt} °C.`,
      winterQ: "Är Cypern värt ett besök på vintern?",
      winterA: (o: { tx: S; tn: S; rd: S }) => `Ja, om du inte behöver stranden: i januari är det omkring ${o.tx} °C på dagen och ${o.tn} °C på natten vid kusten, med regn omkring ${o.rd} dagar i månaden. I Troodosbergen ligger det snö då.`,
      hikeQ: "När är bästa tiden för vandring på Cypern?",
      hikeA: (o: { hike: S }) => `Vandra i Troodosbergen ${o.hike}, när det är 14–25 °C på dagen och lite regn. På sommaren är bergen svalare än kusten, men mitt på dagen är det ändå hett.`,
    },
  },

  seaPage: {
    title: "Vattentemperatur på Cypern månad för månad",
    crumb: "Vattentemperatur",
    lead: (o: { max: number; maxT: S; min: number; minT: S; swim: S; n: number }) => `Havet runt Cypern är varmast i ${LC[o.max]}, omkring ${o.maxT} °C, och kallast i ${LC[o.min]}, omkring ${o.minT} °C. Det är varmare än 22 °C, behagligt för de flesta, ${o.swim}. Nedan ser du vattentemperaturen vid ${o.n} stränder och vikar, månad för månad.`,
    desc: (o: { max: number; maxT: S; min: number; minT: S; n: number }) => `Vattentemperatur på Cypern per månad: ${o.maxT} °C i ${LC[o.max]}, ${o.minT} °C i ${LC[o.min]}. När du kan bada och var vattnet är varmast, vid ${o.n} stränder.`,
    tableH: "Vattentemperatur per strand och månad, °C",
    note: "Från väst till öst. Månadsmedelvärden; på grunt vatten närmast stranden kan det vara varmare på sommaren.",
    tableCap: "Medeltemperatur i havet vid Cyperns stränder och vikar per månad, °C, från väst till öst",
    placeCol: "Plats", avg: "Medel",
    swimH: "När kan man bada",
    verdict: ["badkarsvarmt", "behagligt", "uppfriskande", "kallt"],
    june: (o: { warm: { name: string; t: S }; cool: { name: string; t: S } }) => `I början av sommaren värms vattnet upp ojämnt: i juni är det varmast vid ${o.warm.name} (${o.warm.t} °C) och svalast vid ${o.cool.name} (${o.cool.t} °C). I augusti har skillnaden nästan försvunnit.`,
    resortsH: "Hav och väder på semesterorterna",
    resortsNote: "Havet i juli / oktober",
    faqTitle: "Vattentemperatur på Cypern: vanliga frågor",
  },

  bestPage: {
    title: "Bästa tiden att resa till Cypern",
    seoTitle: "Bästa tiden att resa till Cypern: väder per månad",
    crumb: "Bästa restiden",
    lead: (o: { beach: S; hot: S; hotTx: S; hotNic: S; comfy: S; sights: S; wet: number }) => `Havet är tillräckligt varmt för en strandsemester ${o.beach}. ${cap(o.hot)} är varmast, med ${o.hotTx} °C vid kusten och ${o.hotNic} °C i Nicosia, så ${o.comfy} är behagligare. För promenader och sightseeing, åk ${o.sights}; regnigast är ${LC[o.wet]}.`,
    desc: "Bästa tiden att resa till Cypern: månaderna för stranden, sightseeing och vandring, med temperatur, hav och regn per månad. Vår, sommar, höst och vinter.",
    tableH: "Cypern månad för månad: vädret och vad det passar för",
    note: "Kusten = medel för kuststäderna; vandring = Troodosbergen.",
    tableCap: "Vädret vid Cyperns kust per månad och vad varje månad passar för: strand, sightseeing, vandring",
    cols: ["Månad", "Dag °C", "Natt °C", "Hav °C", "Regndagar", "Strand", "Sightseeing", "Vandring"],
    hotMark: "✓ hett",
    seasons: ["Vår", "Sommar", "Höst", "Vinter"],
    seasonText: {
      spring: (o: { tx: S; tn: S; sea: S; rd: S }) => `Vid kusten är det ${o.tx} °C på dagen och ${o.tn} °C på natten, havet håller ${o.sea} °C och det blir ${o.rd} regndagar i månaden.`,
      summer: (o: { tx: S; sea: S; nicMax: S; mt: S }) => `Hett: ${o.tx} °C på dagen vid kusten och upp till ${o.nicMax} °C i Nicosia. Det regnar knappt och havet är ${o.sea} °C. Svalast är det i Troodosbergen, med ${o.mt} °C på dagen.`,
      autumn: (o: { tx: S; sea: S; rdSep: S; rdNov: S }) => `Havet är fortfarande varmt (${o.sea} °C) medan värmen avtar till ${o.tx} °C på dagen vid kusten. Regnet tilltar under säsongen, från ${o.rdSep} regndagar i september till ${o.rdNov} i november.`,
      winter: (o: { tx: S; tn: S; rd: S; mt: S }) => `Milt: ${o.tx} °C på dagen och ${o.tn} °C på natten vid kusten, med regn ${o.rd} dagar i månaden. I Troodosbergen är det ${o.mt} °C på dagen och det faller snö.`,
    },
    seaLink: "Vattentemperatur per månad och strand",
    faqTitle: "Bästa restiden för Cypern: vanliga frågor",
  },

  method: {
    /** Link to the CSV with every place's monthly numbers. */
    dataLink: "Ladda ner data (CSV)",
    /** HTML fragment, placed before the Limits section. */
    uvBody: (p: S) => `<h2>UV-index</h2>
<p>Det normala UV-indexet mitt på dagen är för varje månad medelvärdet av dagliga maxvärden under ${p}, från prognoserna från Copernicus atmosfärsövervakningstjänst (CAMS) via Open-Meteo, som tar hänsyn till moln och ozon. För orter i bergen lägger vi till cirka 7 % per 1 000 m höjd. På sommaren når UV-index omkring 10 på hela ön, vilket är mycket högt.</p>`,
    title: "Så tar vi fram våra väderdata för Cypern",
    seoTitle: "Så tar vi fram väderdata för Cypern: källor, noggrannhet",
    crumb: "Metod",
    desc: (period: S) => `Källor och metod: ECMWF-reanalys ${period}, kalibrerad mot 8 cypriotiska väderstationer; havstemperatur från Open-Meteo Marine. Noggrannhet och begränsningar.`,
    body: (o: { n: number; period: S; seaPeriod: S; points: number }) => `
<h2>Normalt väder månad för månad</h2>
<p>För var och en av ${o.n} städer och byar beräknar vi det normala vädret (”klimatet”) för varje månad: temperatur dag och natt, regndagar, nederbörd, luftfuktighet och antalet mycket heta dagar.</p>
<ul>
<li><strong>Indata.</strong> Dagliga värden för ${o.period} från ECMWF:s reanalys och prognosarkiv via Open-Meteo, i ett rutnät på 0,2° (cirka 20 km).</li>
<li><strong>Höjdkorrigering.</strong> Temperaturen räknas om till varje orts egen höjd med −0,65 °C per 100 m, och därför är Troodos och bergsbyarna mycket svalare än kusten.</li>
<li><strong>Stationskalibrering.</strong> Nattemperatur, nederbörd och regndagar är anpassade till långtidsnormalerna från 8 stationer hos ${DM}: Pafos, Polis, Limassol, Larnaca, Paralimni, Athalassa, Saittas och Prodromos. Dagtemperaturen justeras bara nära stationerna, inom cirka 15 km.</li>
</ul>
<h2>Hur noggrant det är</h2>
<p>Vi testade metoden på stationer som inte ingick i kalibreringen. Felet i nattemperaturen minskade från 1,9 till 0,9 °C och felet i nederbörden från 29 % till 15 %. Dagtemperaturen utan justering avviker i snitt med 1,1 °C, och med upp till 2,5 °C i bergsdalar som Saittas.</p>
<h2>Vattentemperatur</h2>
<p>Den normala vattentemperaturen per månad kommer från Open-Meteo Marine (Météo-Frances modell, rutnät på cirka 8 km) för ${o.seaPeriod}, i ${o.points} punkter längs kusten. Varje ort använder närmaste punkt. Precis vid stranden, på grunt vatten, kan havet vara 1–2 °C varmare på sommaren och kallare efter stormar.</p>
<h2>Vädret just nu och prognosen</h2>
<p>Kortet ”Just nu” laddas i din webbläsare från Open-Meteo: aktuellt väder samt de kommande 24 timmarna och 7 dagarna från modeller från ECMWF och nationella vädertjänster, justerat för ortens höjd. Under kortet finns länkar till de officiella prognoserna från ${DM}.</p>
<h2>Begränsningar</h2>
<p>Detta är normalvärden för en månad, inte en prognos för specifika datum. Den korta perioden (från 2021) speglar dagens varmare klimat bättre, men ett enskilt ovanligt år väger tyngre i medelvärdet. För allt som rör säkerhet, använd de officiella prognoserna och varningarna från ${DM}.</p>
<h2>Källor</h2>
<ul>
<li><a href="https://open-meteo.com/" rel="noopener">Open-Meteo</a>: ECMWF-data och havsmodellen, CC BY 4.0.</li>
<li><a href="https://www.moa.gov.cy/moa/dm/dm.nsf/home_en/home_en?OpenForm" rel="noopener">${DM}</a>: stationsnormaler och officiella prognoser.</li>
<li><a href="https://www.openstreetmap.org/copyright" rel="noopener">OpenStreetMap</a>: listan över städer och byar och deras koordinater.</li>
<li><a href="https://www.naturalearthdata.com/" rel="noopener">Natural Earth</a>: öns kontur.</li>
</ul>`,
  },

  privacy: {
    title: "Integritet",
    desc: "Vad locals.cy samlar in: inga konton eller annonser, besök räknas utan kakor och Google Analytics används bara om du godkänner det.",
    body: (issues: S) => `
<p><strong>Gäller från den 26 december 2026.</strong></p>
<h2>Vad vi inte samlar in</h2>
<p>Webbplatsen har inga annonser, formulär eller konton, och vi frågar aldrig efter namn eller kontaktuppgifter. Utan ditt samtycke sätter webbplatsen inga egna kakor.</p>
<h2>Vad som händer när du besöker webbplatsen</h2>
<ul>
<li><strong>Webbhotell.</strong> Webbplatsen körs på Cloudflare Pages. Cloudflare kan logga besökarnas IP-adresser av säkerhetsskäl; se <a href="https://www.cloudflare.com/privacypolicy/" rel="noopener">Cloudflares integritetspolicy</a>.</li>
<li><strong>Besöksräknare.</strong> <a href="https://www.cloudflare.com/web-analytics/" rel="noopener">Cloudflare Web Analytics</a> räknar sidvisningar. Ett litet skript från Cloudflare rapporterar vilken sida som öppnades, vilken webbplats du kom från, ditt land, typ av enhet, webbläsare och operativsystem samt hur snabbt sidan laddades. Enligt Cloudflare används varken kakor eller webbläsarens lagring för detta, och enskilda besökare identifieras inte. Om en annonsblockerare stoppar skriptet fungerar webbplatsen som vanligt.</li>
<li><strong>Google Analytics, bara om du godkänner det.</strong> Om du trycker på ”Godkänn” i rutan om kakor laddas även Google Analytics. Det sparar kakor på din enhet (_ga, i upp till 6 månader) och talar om för Google vilka sidor du öppnar och vilka länkar, knappar och filter du använder, hur du hittade hit, din ungefärliga plats samt din enhet och webbläsare. Webbläsaren får ett slumpmässigt nummer, så att ett andra besök inte räknas som en ny besökare. Annonsfunktionerna är avstängda. Google kan behandla uppgifterna utanför EU och sparar detaljerade poster i upp till 14 månader efter ditt senaste besök; se <a href="https://policies.google.com/technologies/partner-sites" rel="noopener">hur Google använder uppgifterna</a>. Om du nekar laddas ingenting från Google Analytics. Du kan ändra dig via länken ”Inställningar för kakor” längst ned på varje sida: nekar du där raderas kakorna.</li>
<li><strong>Väderprognos.</strong> Korten ”Just nu” hämtar prognosen från <a href="https://open-meteo.com/en/terms" rel="noopener">Open-Meteo</a> direkt från din webbläsare, så Open-Meteo ser din IP-adress. Vi skickar bara koordinaterna för den ort du har öppnat.</li>
<li><strong>Lagring i webbläsaren.</strong> För att prognosen inte ska laddas två gånger sparar din webbläsare den i upp till 10 minuter i sessionStorage. Den stannar på din enhet och raderas när du stänger fliken. Ditt svar om kakor sparas i localStorage i 6 månader, så att vi inte frågar på varje sida.</li>
<li><strong>Typsnitt</strong> laddas från vår egen webbplats, inte från externa servrar.</li>
</ul>
<h2>Länkar till andra webbplatser</h2>
<p>Länkar till ${DM} och andra källor leder till webbplatser med egna integritetsregler.</p>
<h2>Kontakt</h2>
<p>Frågor och rättelser: <a href="${issues}" rel="noopener">github.com/justc3po/cyprus/issues</a>.</p>`,
  },

  og: {
    place: { kicker: "Cypern · väder", sub: "Väder nu och månad för månad, °C dagtid" },
    month: { kicker: "Väder på Cypern", sub: "Normalt väder vid kusten", day: "dagtid", night: "nattetid", sea: "hav", rain: "regndagar" },
    home: { kicker: (n: number) => `${n} städer och byar`, title: "Väder på Cypern", sub: "Nu och per månad · hav · regn" },
    sea: { kicker: "Cypern · hav", title: "Vattentemperatur", sub: "Per månad och strand, °C" },
    best: { kicker: "Cypern · väder", title: "Bästa restiden", sub: "Strand, sightseeing och vandring per månad" },
  },

  notFound: { title: "Sidan hittades inte", text: "Den här sidan finns inte." },

  names: {
    places: { paphos: "Pafos" } as Record<string, string>,
    sea: { latchi: "Latchi och Polis", paphos: "Pafos", karpas: "Karpashalvön", morphou: "Morphoubukten" } as Record<string, string>,
  },
} satisfies Dict;
