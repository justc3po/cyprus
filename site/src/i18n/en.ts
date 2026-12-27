// English: the reference dictionary. Every other language file has the same keys and the same function signatures
// (`satisfies Dict`), so a missing or misspelt key fails the build.
//
// Conventions for all languages:
// - Numbers arrive already formatted for the language (decimal separator, "−" minus) as strings `S`; whole numbers that
//   need no formatting (heights, counts) arrive as `number`.
// - Months arrive as indexes 0–11. Use the language's own helpers (`inM`, `span`, …) to put them into sentences.
// - A place inside a sentence arrives as `P` (display name + kind). A language whose grammar would decline the name can
//   add a word in front instead («в городе Ларнака», «w miejscowości Larnaka»): the name itself always stays as given.
// - "Phrases" (`when` in the FAQ arguments) are ready-made month phrases built with `inM`/`span`/`list`, e.g.
//   "from June to September and in November". Insert them as they are.
// - No HTML in strings, except `method.body` and `privacy.body`, which are HTML fragments.

export type S = string;
export type Feel = "hot" | "vwarm" | "warm" | "mild" | "cool" | "cold";
/** kind: 1 village, 2 town, 3 city */
export interface P { n: string; kind: 1 | 2 | 3 }
export interface QA { q: string; a: string }
/** A sea point or place with its value: "Protaras (27 °C)". */
export interface NV { name: string; t: S }

const MN = ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"];
const inM = (m: number) => `in ${MN[m]}`;
const list = (xs: string[]) => (xs.length < 2 ? xs.join("") : `${xs.slice(0, -1).join(", ")} and ${xs[xs.length - 1]}`);
const cap = (s: string) => s.charAt(0).toUpperCase() + s.slice(1);

export const en = {
  /* ---------- basics ---------- */
  site: "Cyprus weather",
  country: "Cyprus",
  /** Header brand next to the island logo, and the first breadcrumb ("Cyprus · Weather"). */
  home: "Cyprus",
  weather: "Weather",
  /** Short month names, 3–4 letters: map, chart axis, month buttons, narrow table cells. */
  months: ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"],
  /** Month on its own: heading, table row, button title. */
  monthName: MN,
  /** Month inside a sentence as a subject or object: "the warmest month is July". */
  mon: MN,
  /** "in July" */
  inM,
  /** A run of months: "from June to September". */
  span: (a: number, b: number) => `from ${MN[a]} to ${MN[b]}`,
  /** "A, B and C" */
  list,

  /* ---------- labels ---------- */
  metrics: { tx: "Day", tn: "Night", sea: "Sea", rd: "Rain days", pr: "Rainfall", rh: "Humidity", uv: "UV index" },
  units: { tx: "°C", tn: "°C", sea: "°C", rd: "days", pr: "mm", rh: "%", uv: "" },
  /** Index = kind: 1 village, 2 town, 3 city. */
  kind: ["", "Village", "Town", "City"],
  alt: (a: number) => `${a} m above sea level`,
  coast: "on the coast",
  inland: (km: number) => `${km} km from the sea`,
  /** Metre sign used to tell apart two places with the same name and nearest town: "(Paphos, 640 m)". */
  m: "m",
  stat: { tx: "by day", tn: "at night", sea: "sea", rd: "rain days", dl: "hours of daylight", uv: "UV index" },
  seaAt: (n: S) => `sea at ${n}`,
  best: "Best months", beach: "Beach", hike: "Hiking", sights: "Sightseeing", none: "none",
  homeTitle: "Cyprus weather by month",
  homeH1: "Cyprus weather: now and by month",
  homeLead: "Typical day and night temperature, sea temperature and rain for every town and village in Cyprus.",
  monthTitle: (m: number) => `Cyprus weather ${inM(m)}`,
  placeTitle: (n: S) => `${n} weather: now and by month`,
  mapLabel: (m: number) => `Map of Cyprus, typical weather ${inM(m)}`,
  search: "Find a town or village",
  /** Small tag next to a month in the search suggestions. */
  monthWord: "month",
  places: (n: number) => `${n} towns and villages`,
  cols: ["Place", "Day °C", "Night °C", "Sea °C", "Rain days", "Rainfall, mm", "Days ≥35 °C"],
  yearCols: ["Month", "Day °C", "Night °C", "Sea °C", "Rain days", "Rainfall, mm", "Daylight, h", "UV index"],
  islandRow: ["Month", "Coast, day °C", "Coast, night °C", "Sea °C", "Nicosia, day °C", "Troodos, day °C", "Rain days on the coast", "UV index, coast"],
  byMonth: "Month by month", allMonths: "All months", allPlaces: "All towns and villages", nearby: "Nearby",
  troodos: "Troodos",
  source: (period: S, seaPeriod: S) => `Air: daily data for ${period} from the ECMWF reanalysis and forecast archive via Open-Meteo, on a 0.2° grid (about 20 km), moved to each place's own height (−0.65 °C per 100 m). Night temperature and rain are calibrated to the long-term normals of 8 Cyprus Meteorological Service stations (Paphos, Polis, Limassol, Larnaca, Paralimni, Athalassa, Saittas, Prodromos). Sea: Open-Meteo Marine, ${seaPeriod}, 13 points along the coast. Places: OpenStreetMap contributors. These are typical values for the month, not a forecast.`,

  /* ---------- page chrome ---------- */
  uvSource: (p: S) => `UV index: CAMS (Copernicus) via Open-Meteo, ${p}, the usual midday maximum.`,
  ui: {
    skip: "Skip to content",
    sections: "Sections",
    language: "Language",
    breadcrumbs: "Breadcrumbs",
    about: "About the site",
    links: { best: "Best time to visit", sea: "Sea temperature", method: "How the data is made", privacy: "Privacy" },
  },

  /* ---------- month text for a place (place page panels) ---------- */
  story: {
    /** a: advice level 0 none, 1 sunscreen, 2 full protection. */
    uv: (uv: S, level: S, a: 0 | 1 | 2) => `At midday the UV index is about ${uv} (${level})${["", ", so pack sunscreen", ", so you need sunscreen, a hat and sunglasses"][a]}.`,
    intro: (n: S, m: number, feel: Feel, tx: S, tn: S) =>
      `${cap(inM(m))}, ${n} is ${({ hot: "hot", vwarm: "summer-warm", warm: "warm", mild: "mild", cool: "cool", cold: "cold" })[feel]} by day at about ${tx} °C, and ${tn} °C at night.`,
    hot: (days: S) => `About ${days} days a month go above 35 °C, so plan the middle of the day in the shade.`,
    frost: (nights: S) => `Expect frost on about ${nights} nights.`,
    coldNights: "Nights are cold, so pack a warm jacket.",
    noRain: "It almost never rains.",
    rareRain: (rd: S) => `Rain is rare: ${rd} wet days in a typical month.`,
    rain: (rd: S, pr: S) => `Expect rain on about ${rd} days, ${pr} mm in total.`,
    /** q: 0 bath-warm (≥25 °C), 1 comfortable (≥22), 2 refreshing (≥19), 3 too cold. near = the place is on the coast. */
    sea: (o: { near: boolean; point: S; km: S; t: S; q: 0 | 1 | 2 | 3 }) =>
      `${o.near ? "The sea" : `The nearest sea (${o.point}, ${o.km} km away)`} is ${o.t} °C, ${["bath-warm", "comfortable for swimming", "refreshing, for hardy swimmers", "too cold for most swimmers"][o.q]}.`,
  },
  /** Island summary for a month (home page aside, month page lead). rd undefined = it almost never rains. */
  islandStory: (o: { m: number; tx: S; tn: S; sea: S; rd?: S; nic: S; mt: S }) =>
    `${cap(inM(o.m))} the Cyprus coast is typically ${o.tx} °C by day and ${o.tn} °C at night. The sea is about ${o.sea} °C and ${o.rd ? `it rains on ${o.rd} days on average` : "it almost never rains"}. Nicosia reaches ${o.nic} °C by day, the Troodos mountains ${o.mt} °C.`,

  /* ---------- home page ---------- */
  homePage: {
    seoTitle: "Cyprus weather now and by month, sea temperature",
    seoDesc: (n: number) => `Cyprus weather now and month by month: day and night temperature, sea temperature and rain for ${n} towns and villages, and the best months for the beach.`,
    tableH: "Cyprus weather month by month",
    tableCap: "Typical Cyprus weather by month: coast day and night temperature, sea temperature, Nicosia, the Troodos mountains and rain days",
    briefH: "Cyprus climate in brief",
    /** dry, swim: month phrases. */
    brief: (o: { julTx: S; janTx: S; dry: S; swim: S; julNic: S; julMt: S; n: number }) => [
      `Cyprus has one of the warmest climates in the Mediterranean, with long dry summers and mild, wetter winters. The coast is about ${o.julTx} °C by day in July and ${o.janTx} °C in January. It hardly rains ${o.dry}, and the sea is above 22 °C ${o.swim}.`,
      `The weather depends a lot on where you are. Nicosia, inland, is several degrees hotter than the coast in summer, at ${o.julNic} °C in July. The Troodos mountains (up to 1,952 m) are cooler at ${o.julMt} °C in July and get snow in winter. That is why each of the ${o.n} towns and villages here has its own page with the weather now, a forecast and the usual weather month by month, adjusted for height and distance from the sea.`,
    ],
    guides: { best: "Best time to visit Cyprus", sea: "Sea temperature by month and beach", method: "How our data is made" },
    faqTitle: "Cyprus weather: common questions",
  },

  /* ---------- month pages ---------- */
  monthPage: {
    seoTitle: (m: number) => `Cyprus weather ${inM(m)}: sea temperature, rain`,
    seoDesc: (o: { m: number; tx: S; tn: S; sea: S; rd: S }) => `Cyprus weather ${inM(o.m)}: ${o.tx} °C by day and ${o.tn} °C at night on the coast, sea ${o.sea} °C, ${o.rd} rain days. Where it's warmest and the sea warmest.`,
    swim: (m: number) => `Where the sea is warmest ${inM(m)}`,
    warmest: (m: number) => `Warmest places ${inM(m)}`,
    table: (m: number) => `Resorts and towns ${inM(m)}`,
    tableCap: (title: S) => `${title}: day and night temperature, sea, rain and hot days`,
    seaLink: "Sea temperature in every month",
    faqTitle: (m: number) => `Cyprus ${inM(m)}: common questions`,
  },

  /* ---------- place pages ---------- */
  placePage: {
    /** Title candidates, longest first; the first one of ≤ 60 characters is used. */
    seoTitles: (n: S) => [`${n} weather: now and by month · Cyprus`, `${n} weather: now and by month`, `${n} weather by month`],
    /** sea: highest sea temperature, when the place has one. Kept under 160 characters where possible. */
    desc: (o: { n: S; warm: number; warmTx: S; cool: number; coolTx: S; sea?: S }) =>
      `${o.n} weather now and for 7 days, plus month by month: ${o.warmTx} °C by day in ${MN[o.warm]}, ${o.coolTx} °C in ${MN[o.cool]}${o.sea ? `, sea up to ${o.sea} °C` : ""}. Best months to visit.`,
    byMonth: (n: S) => `${n} by month`,
    inMonth: (n: S, m: number) => `${n} ${inM(m)}`,
    chartH: "Temperature, sea and rain through the year",
    chartLegend: ["day", "night", "sea", "rain days"],
    bestLink: "Best time to visit Cyprus",
    /** label: "sea" or "sea at Paphos". */
    seaLine: (label: S, jul: S, jan: S) => `${label}: ${jul} °C in July, ${jan} °C in January`,
    nearbyNote: "Daytime in July / January",
    tableH: (n: S) => `${n} climate by month`,
    tableCap: (n: S) => `${n}: typical day and night temperature, sea temperature, rain and daylight by month`,
    faqTitle: (n: S) => `${n} weather: common questions`,
  },

  /* ---------- live weather (browser) ---------- */
  now: {
    now: (n: S) => `Now in ${n}`, updated: (t: S) => `Updated ${t}, Cyprus time`, feels: "Feels like", today: "Today",
    wind: "Wind", gusts: "gusts", kmh: "km/h", hum: "Humidity", rain: "Rain today", mm: "mm", uv: "UV index", sea: "Sea", seaAt: (n: S) => `Sea at ${n}`, waves: "waves",
    sun: "Daylight", hourly: "Next 24 hours", week: "7 days", nowH: "Now",
    dirs: ["N", "NE", "E", "SE", "S", "SW", "W", "NW"],
    uvw: ["low", "moderate", "high", "very high", "extreme"], max: "max",
    /** d: today's high minus the usual high for the month (°C); n: usual high, formatted. */
    normal: (d: number, m: number, n: S) => Math.abs(d) < 1.5 ? `About normal for ${MN[m]}: the usual high is ${n}°.` : `${Math.round(Math.abs(d))}° ${d > 0 ? "warmer" : "cooler"} than a usual ${MN[m]} day (${n}°).`,
    rainNext: (h: S, tomorrow: boolean) => `Rain likely ${tomorrow ? "tomorrow " : ""}from about ${h}.`, rainNow: "It's raining now.", dry: "No rain expected in the next 24 hours.",
    error: "Couldn't load the live forecast.", retry: "Try again", loading: "Loading the live forecast…",
    source: "Forecast: Open-Meteo.com (ECMWF and national weather services), CC BY 4.0. Updated every 15 minutes.",
    strip: "Weather right now",
    /** Official reports of the Cyprus Department of Meteorology (they are in English). */
    official: { h: "Official forecasts, Cyprus Department of Meteorology", forecast: "Weather forecast for Cyprus", sea: "Sea forecast", issued: ", issued at:", note: "Times are Cyprus time. The latest issue is highlighted.", all: "All forecasts" },
    /** WMO weather codes. */
    wmo: {
      0: "Clear", 1: "Mostly clear", 2: "Partly cloudy", 3: "Overcast", 45: "Fog", 48: "Freezing fog",
      51: "Light drizzle", 53: "Drizzle", 55: "Heavy drizzle", 56: "Freezing drizzle", 57: "Freezing drizzle",
      61: "Light rain", 63: "Rain", 65: "Heavy rain", 66: "Freezing rain", 67: "Freezing rain",
      71: "Light snow", 73: "Snow", 75: "Heavy snow", 77: "Snow grains",
      80: "Light showers", 81: "Showers", 82: "Heavy showers", 85: "Snow showers", 86: "Heavy snow showers",
      95: "Thunderstorm", 96: "Thunderstorm, hail", 99: "Thunderstorm, hail",
    } as Record<number, string>,
  },

  /* ---------- FAQ (questions and answers built from the page's own numbers) ---------- */
  faq: {
    place: {
      uvQ: (p: P) => `How strong is the sun in ${p.n}?`,
      /** m: month the sun is strongest; high: month phrase when the UV index is 6 or more (may be missing). */
      uvA: (o: { m: number; uv: S; level: S; high?: S }) =>
        `The sun is strongest ${inM(o.m)}, when the midday UV index reaches about ${o.uv} (${o.level}).` + (o.high ? ` It is 6 or higher ${o.high}, when you need sunscreen, a hat and sunglasses.` : " Strong sun protection is rarely needed."),
      bestQ: (p: P) => `When is the best time to visit ${p.n}?`,
      /** beach/hike/sights: month phrases, any may be missing. warm/cold: month indexes. */
      bestA: (o: { beach?: S; hike?: S; sights?: S; warm: number; tx: S; cold: number; tn: S }) => {
        const parts = [o.beach && `for the beach ${o.beach}`, o.hike && `for walking and hiking ${o.hike}`, o.sights && `for sightseeing ${o.sights}`].filter(Boolean);
        return parts.length
          ? `Going by the usual weather, the best time is ${parts.join("; ")}. The warmest month is ${MN[o.warm]} at ${o.tx} °C by day.`
          : `The warmest month is ${MN[o.warm]} (${o.tx} °C by day) and the coldest is ${MN[o.cold]} (${o.tn} °C at night).`;
      },
      hotQ: (p: P) => `How hot does ${p.n} get in summer?`,
      /** hot: days above 35 °C that month, missing if under one. */
      hotA: (o: { m: number; tx: S; tn: S; hot?: S }) =>
        `${MN[o.m]} is the hottest month, averaging ${o.tx} °C by day and ${o.tn} °C at night.` + (o.hot ? ` On about ${o.hot} days that month it goes above 35 °C.` : " It rarely goes above 35 °C."),
      /** near: the place is on the coast. */
      seaQ: (p: P, near: boolean) => `When is the sea warm enough to swim near ${p.n}?`,
      /** point/km: nearest sea point when the place is inland. swim: month phrase, missing if the sea never reaches 22 °C. */
      seaA: (o: { p: P; near: boolean; point: S; km: S; swim?: S; warm: number; max: S; min: S }) =>
        `The sea ${o.near ? `at ${o.p.n}` : `nearest to ${o.p.n} (${o.point}, ${o.km} km away)`} ${o.swim ? `is above 22 °C ${o.swim}` : "never gets above 22 °C"}. It is warmest in ${MN[o.warm]} at about ${o.max} °C and cools to ${o.min} °C in winter.`,
      rainQ: (p: P) => `When does it rain in ${p.n}?`,
      /** dry: month phrase for the months with almost no rain, may be missing. */
      rainA: (o: { m: number; rd: S; pr: S; dry?: S }) =>
        `${MN[o.m]} is the wettest month, with rain on about ${o.rd} days and ${o.pr} mm in total.` + (o.dry ? ` It hardly rains ${o.dry}.` : ""),
      winterQ: (p: P) => `How cold is ${p.n} in winter?`,
      /** frost: frosty nights a winter, missing if under one. snow: the place is high enough for snow. */
      winterA: (o: { m: number; tx: S; tn: S; frost?: S; snow: boolean }) =>
        `The coldest month is ${MN[o.m]}, at about ${o.tx} °C by day and ${o.tn} °C at night.` + (o.frost ? ` Expect about ${o.frost} frosty nights a winter${o.snow ? ", and snow falls in the mountains" : ""}.` : " Frost is practically unknown."),
    },
    month: {
      uvQ: (m: number) => `How strong is the sun in Cyprus ${inM(m)}?`,
      /** level: UV level word; a: advice 0 none, 1 sunscreen, 2 full protection. */
      uvA: (o: { m: number; uv: S; level: S; a: 0 | 1 | 2 }) =>
        `At midday the UV index on the coast reaches about ${o.uv} ${inM(o.m)} (${o.level}). ${["Sun protection is rarely needed.", "Sunscreen helps if you spend the whole day outdoors.", "You need sunscreen, a hat and sunglasses, and shade around midday."][o.a]}`,
      swimQ: (m: number) => `Can you swim in Cyprus ${inM(m)}?`,
      /** v: 0 yes (≥22 °C), 1 for hardy swimmers (≥19), 2 too cold for most. */
      swimA: (o: { m: number; v: 0 | 1 | 2; sea: S; warm: NV; cool: NV }) =>
        `${["Yes", "Yes, if you don't mind refreshing water", "Most people will find it too cold"][o.v]}: the sea is about ${o.sea} °C ${inM(o.m)}. It is warmest at ${o.warm.name} (${o.warm.t} °C) and coolest at ${o.cool.name} (${o.cool.t} °C).`,
      rainQ: (m: number) => `Does it rain in Cyprus ${inM(m)}?`,
      /** rd missing = less than one wet day. */
      rainA: (o: { m: number; rd?: S }) => o.rd
        ? `The coast averages ${o.rd} wet days ${inM(o.m)}; the Troodos mountains get more rain than the coast.`
        : `Hardly ever: the coast averages less than one wet day ${inM(o.m)}.`,
      warmQ: (m: number) => `Where is the warmest place in Cyprus ${inM(m)}?`,
      warmA: (o: { town: NV; tx: S; nic: S; mt: S }) =>
        `Among the towns, ${o.town.name} is warmest by day at about ${o.town.t} °C. The coast is typically ${o.tx} °C, Nicosia ${o.nic} °C and the Troodos mountains ${o.mt} °C.`,
      packQ: (m: number) => `What should I pack for Cyprus ${inM(m)}?`,
      /** wear: 0 hot (≥28 °C by day), 1 warm (≥22), 2 mild (≥17), 3 cool. */
      packA: (o: { tx: S; tn: S; wear: 0 | 1 | 2 | 3 }) =>
        `The coast is about ${o.tx} °C by day and ${o.tn} °C at night, so pack ${["light summer clothes, a hat and sunscreen; evenings stay hot", "summer clothes by day and a light layer for the evening", "a T-shirt by day and a sweater or light jacket at night", "a warm jacket and closed shoes, especially at night and in the mountains"][o.wear]}.`,
    },
    home: {
      uvQ: "What is the UV index in Cyprus?",
      /** max/min: months with the highest and lowest midday UV on the coast; high: month phrase when it is 6 or more. */
      uvA: (o: { max: number; maxUv: S; min: number; minUv: S; high: S }) =>
        `On the coast the midday UV index is highest ${inM(o.max)}, at about ${o.maxUv}, and lowest ${inM(o.min)}, at about ${o.minUv}. It is 6 or higher ${o.high}, when you need sunscreen, a hat and sunglasses.`,
      bestQ: "When is the best time to visit Cyprus?",
      /** beach, mild: month phrases. */
      bestA: (o: { beach: S; mild: S }) => `For a beach holiday, go ${o.beach}: the sea is above 22 °C and the heat is bearable. For walking and sightseeing, go ${o.mild}, when the coast is 17–29 °C by day with little rain.`,
      seaQ: "When is the sea warmest in Cyprus?",
      seaA: (o: { m: number; sea: S; swim: S }) => `The sea is warmest ${inM(o.m)} at about ${o.sea} °C, and stays above 22 °C ${o.swim}.`,
      hotQ: "What is the hottest month in Cyprus?",
      hotA: (o: { m: number; tx: S; tn: S; nic: S }) => `${MN[o.m]}: about ${o.tx} °C by day and ${o.tn} °C at night on the coast, and ${o.nic} °C by day in Nicosia.`,
      snowQ: "Does it snow in Cyprus?",
      snowA: (o: { tx: S; tn: S; frost: S }) => `Practically never on the coast. Snow falls in winter in the Troodos mountains, where January is about ${o.tx} °C by day and ${o.tn} °C at night, with around ${o.frost} frosty nights a winter.`,
    },
    sea: {
      warmQ: "When is the sea warmest in Cyprus?",
      warmA: (o: { max: number; maxT: S; min: number; minT: S }) => `${cap(inM(o.max))}, at about ${o.maxT} °C on average. The sea is coolest ${inM(o.min)}, at about ${o.minT} °C.`,
      startQ: "When does the swimming season start in Cyprus?",
      startA: (o: { m: number; t: S; swim: S }) => `For most people ${inM(o.m)}, when the sea reaches ${o.t} °C. It stays above 22 °C ${o.swim}.`,
      whereQ: "Where is the warmest sea in Cyprus?",
      whereA: (o: { a: S; b: S; c: S }) => `Averaged over the year, the water is warmest at ${o.a} and ${o.b}, and coolest at ${o.c}. The coasts differ by 1–2 °C, most in early summer.`,
      winterQ: "Can you swim in Cyprus in winter?",
      winterA: (o: { lo: S; hi: S }) => `In winter the sea is about ${o.lo}–${o.hi} °C, which is for hardy swimmers. Some locals swim all year, but most visitors find it too cold.`,
    },
    best: {
      monthQ: "What is the best month to visit Cyprus?",
      /** best, hot: month lists ("June and September"); beach: month phrase. */
      monthA: (o: { best: S; beach: S; hot: S }) => `The best months are ${o.best}: warm but not hot, a warm sea and little rain. The beach season runs ${o.beach}, but ${o.hot} are very hot.`,
      hotQ: (m: number) => `Is Cyprus too hot ${inM(m)}?`,
      hotA: (o: { tx: S; tn: S; sea: S; nic: S; mt: S }) => `The coast is about ${o.tx} °C by day and ${o.tn} °C at night: hot, but the ${o.sea} °C sea helps. Inland is harder, with ${o.nic} °C in Nicosia. The Troodos mountains are coolest at ${o.mt} °C.`,
      winterQ: "Is Cyprus worth visiting in winter?",
      winterA: (o: { tx: S; tn: S; rd: S }) => `Yes, if you don't need the beach: in January the coast is about ${o.tx} °C by day and ${o.tn} °C at night, with rain on about ${o.rd} days a month. The Troodos mountains have snow at that time.`,
      hikeQ: "When is the best time for hiking in Cyprus?",
      hikeA: (o: { hike: S }) => `In the Troodos mountains, go ${o.hike}, when it is 14–25 °C by day with little rain. In summer the mountains are cooler than the coast, but midday is still hot.`,
    },
  },

  /* ---------- guide: sea temperature ---------- */
  seaPage: {
    title: "Sea temperature in Cyprus by month",
    crumb: "Sea temperature",
    /** swim: month phrase; n: number of sea points. */
    lead: (o: { max: number; maxT: S; min: number; minT: S; swim: S; n: number }) => `The sea around Cyprus is warmest in ${MN[o.max]}, at about ${o.maxT} °C, and coolest in ${MN[o.min]}, at about ${o.minT} °C. It is above 22 °C, comfortable for most swimmers, ${o.swim}. Below is the water temperature at ${o.n} beaches and bays, month by month.`,
    desc: (o: { max: number; maxT: S; min: number; minT: S; n: number }) => `Sea temperature in Cyprus by month: ${o.maxT} °C in ${MN[o.max]}, ${o.minT} °C in ${MN[o.min]}. When to swim and where the water is warmest, at ${o.n} beaches.`,
    tableH: "Water temperature by beach and month, °C",
    note: "From west to east. Monthly averages; shallow water right at the shore can be warmer in summer.",
    tableCap: "Average sea temperature at Cyprus beaches and bays by month, °C, from west to east",
    placeCol: "Place", avg: "Average",
    swimH: "When to swim",
    /** ≥25, ≥22, ≥19, colder */
    verdict: ["bath-warm", "comfortable", "refreshing", "cold"],
    june: (o: { warm: NV; cool: NV }) => `In early summer the water warms unevenly: in June it is warmest at ${o.warm.name} (${o.warm.t} °C) and coolest at ${o.cool.name} (${o.cool.t} °C). By August the difference almost disappears.`,
    resortsH: "Sea and weather at the resorts",
    resortsNote: "Sea in July / October",
    faqTitle: "Sea temperature in Cyprus: common questions",
  },

  /* ---------- guide: best time to visit ---------- */
  bestPage: {
    title: "Best time to visit Cyprus",
    seoTitle: "Best time to visit Cyprus: weather by month",
    crumb: "Best time",
    /** beach, sights: month phrases; hot, comfy: month lists; wet: month index. */
    lead: (o: { beach: S; hot: S; hotTx: S; hotNic: S; comfy: S; sights: S; wet: number }) => `The sea is warm enough for a beach holiday ${o.beach}. ${cap(o.hot)} are the hottest, at ${o.hotTx} °C on the coast and ${o.hotNic} °C in Nicosia, so ${o.comfy} are more comfortable. For walking and sightseeing, go ${o.sights}; ${MN[o.wet]} is the wettest month.`,
    desc: "Best time to visit Cyprus: the months for the beach, sightseeing and hiking, with temperature, sea and rain by month. Spring, summer, autumn and winter.",
    tableH: "Cyprus month by month: weather and what it suits",
    note: "Coast = average of the coastal towns; hiking = the Troodos mountains.",
    tableCap: "Cyprus coast weather by month and what each month suits: beach, sightseeing, hiking",
    cols: ["Month", "Day °C", "Night °C", "Sea °C", "Rain days", "Beach", "Sightseeing", "Hiking"],
    /** Beach month that is very hot. */
    hotMark: "✓ hot",
    seasons: ["Spring", "Summer", "Autumn", "Winter"],
    /** Ranges arrive as "22–29". Spring = Mar–May, Summer = Jun–Aug, Autumn = Sep–Nov, Winter = Dec–Feb. */
    seasonText: {
      spring: (o: { tx: S; tn: S; sea: S; rd: S }) => `The coast is ${o.tx} °C by day and ${o.tn} °C at night, with the sea at ${o.sea} °C and ${o.rd} rain days a month.`,
      summer: (o: { tx: S; sea: S; nicMax: S; mt: S }) => `Hot: ${o.tx} °C by day on the coast and up to ${o.nicMax} °C in Nicosia. It hardly rains and the sea is ${o.sea} °C. The coolest place is the Troodos mountains at ${o.mt} °C by day.`,
      autumn: (o: { tx: S; sea: S; rdSep: S; rdNov: S }) => `The sea is still warm (${o.sea} °C) while the heat eases to ${o.tx} °C by day on the coast. Rain picks up through the season, from ${o.rdSep} rain days in September to ${o.rdNov} in November.`,
      winter: (o: { tx: S; tn: S; rd: S; mt: S }) => `Mild: ${o.tx} °C by day and ${o.tn} °C at night on the coast, with rain on ${o.rd} days a month. The Troodos mountains are ${o.mt} °C by day and get snow.`,
    },
    seaLink: "Sea temperature by month and beach",
    faqTitle: "When to visit Cyprus: common questions",
  },

  /* ---------- methodology page ---------- */
  method: {
    /** Link to the CSV with every place's monthly numbers. */
    dataLink: "Download the data (CSV)",
    /** HTML fragment, placed before the Limits section. */
    uvBody: (p: S) => `<h2>UV index</h2>
<p>The typical midday UV index for each month is the average of the daily maximums for ${p} from the forecasts of the Copernicus Atmosphere Monitoring Service (CAMS) via Open-Meteo, which take cloud and ozone into account. Mountain places get about 7% more per 1,000 m of height. In summer the UV index reaches about 10 across the island, which is very high.</p>`,
    title: "How our Cyprus weather data is made",
    seoTitle: "How our Cyprus weather data is made: sources, accuracy",
    crumb: "Methodology",
    desc: (period: S) => `Sources and method: ECMWF reanalysis for ${period}, calibrated to 8 Cyprus Met Service stations; sea temperature from Open-Meteo Marine. Accuracy and limits.`,
    /** HTML fragment. Keep the tags and links; translate the text. */
    body: (o: { n: number; period: S; seaPeriod: S; points: number }) => `
<h2>Typical weather by month</h2>
<p>For each of ${o.n} towns and villages we compute the typical ("climate") weather of every month: day and night temperature, rain days, rainfall, humidity and the number of very hot days.</p>
<ul>
<li><strong>Input data.</strong> Daily values for ${o.period} from the ECMWF reanalysis and forecast archive via Open-Meteo, on a 0.2° grid (about 20 km).</li>
<li><strong>Height correction.</strong> Temperature is moved to each place's own height at −0.65 °C per 100 m, which is why Troodos and the mountain villages are much cooler than the coast.</li>
<li><strong>Station calibration.</strong> Night temperature, rainfall and rain days are fitted to the long-term normals of 8 Cyprus Meteorological Service stations: Paphos, Polis, Limassol, Larnaca, Paralimni, Athalassa, Saittas and Prodromos. Day temperature is adjusted only near the stations, within about 15 km.</li>
</ul>
<h2>How accurate it is</h2>
<p>We tested the method on stations left out of the calibration. The night temperature error fell from 1.9 to 0.9 °C and the rainfall error from 29% to 15%. Day temperature without adjustment is off by 1.1 °C on average, and by up to 2.5 °C in mountain valleys such as Saittas.</p>
<h2>Sea temperature</h2>
<p>Typical sea temperature by month comes from Open-Meteo Marine (Météo-France model, about 8 km grid) for ${o.seaPeriod}, at ${o.points} points along the coast. Each place uses its nearest point. Right at the shore, in shallow water, the sea can be 1–2 °C warmer in summer and cooler after storms.</p>
<h2>Weather now and the forecast</h2>
<p>The "Now" card loads in your browser from Open-Meteo: current conditions and the next 24 hours and 7 days from ECMWF and national weather service models, adjusted to the place's height. Below it are links to the official forecasts of the Cyprus Department of Meteorology.</p>
<h2>Limits</h2>
<p>These are typical values for a month, not a forecast for specific dates. The short period (from 2021) reflects today's warmer climate better, but a single unusual year weighs more in the average. For anything safety-related, use the official forecasts and warnings of the Cyprus Department of Meteorology.</p>
<h2>Sources</h2>
<ul>
<li><a href="https://open-meteo.com/" rel="noopener">Open-Meteo</a>: ECMWF data and the marine model, CC BY 4.0.</li>
<li><a href="https://www.moa.gov.cy/moa/dm/dm.nsf/home_en/home_en?OpenForm" rel="noopener">Cyprus Department of Meteorology</a>: station normals and official forecasts.</li>
<li><a href="https://www.openstreetmap.org/copyright" rel="noopener">OpenStreetMap</a>: the list and coordinates of towns and villages.</li>
<li><a href="https://www.naturalearthdata.com/" rel="noopener">Natural Earth</a>: the island outline.</li>
</ul>`,
  },

  /* ---------- privacy page ---------- */
  privacy: {
    title: "Privacy",
    desc: "What locals.cy collects: no accounts or ads, visits counted without cookies, and Google Analytics only if you accept it.",
    /** HTML fragment. issues: link to the contact page. */
    body: (issues: S) => `
<p><strong>Effective 26 December 2026.</strong></p>
<h2>What we don't collect</h2>
<p>The site has no ads, forms or accounts, and we never ask for your name or contact details. Without your consent the site sets no cookies of its own.</p>
<h2>What happens when you browse</h2>
<ul>
<li><strong>Hosting.</strong> The site runs on Cloudflare Pages. Cloudflare may log visitors' IP addresses for security; see the <a href="https://www.cloudflare.com/privacypolicy/" rel="noopener">Cloudflare privacy statement</a>.</li>
<li><strong>Visit counter.</strong> <a href="https://www.cloudflare.com/web-analytics/" rel="noopener">Cloudflare Web Analytics</a> counts page views. A small Cloudflare script reports which page was opened, which site you came from, your country, the type of device, browser and operating system, and how fast the page loaded. Cloudflare says it uses no cookies or browser storage for this and does not identify individual visitors. If an ad blocker stops the script, the site works as usual.</li>
<li><strong>Google Analytics, only if you accept it.</strong> If you press “Accept” in the cookie notice, Google Analytics loads too. It stores cookies on your device (_ga, for up to 6 months) and tells Google which pages you open, which links, buttons and filters you use, how you found the site, your approximate location, and your device and browser. Your browser gets a random number, so that a second visit is not counted as a new visitor. Advertising features are switched off. Google may process the data outside the EU and keeps detailed records for up to 14 months after your last visit; see <a href="https://policies.google.com/technologies/partner-sites" rel="noopener">how Google uses this data</a>. If you decline, nothing is loaded from Google Analytics. To change your mind, use the “Cookie settings” link at the bottom of any page: if you decline there, the cookies are deleted.</li>
<li><strong>Weather forecast.</strong> The "Now" cards request the forecast from <a href="https://open-meteo.com/en/terms" rel="noopener">Open-Meteo</a> directly from your browser, so Open-Meteo sees your IP address. We send only the coordinates of the place you opened.</li>
<li><strong>Browser storage.</strong> To avoid loading the forecast twice, your browser keeps it for up to 10 minutes in sessionStorage. It stays on your device and is cleared when you close the tab. Your answer to the cookie notice is kept in localStorage for 6 months, so that we don't ask on every page.</li>
<li><strong>Fonts</strong> load from our own site, not from third-party servers.</li>
</ul>
<h2>Links to other sites</h2>
<p>Links to the Cyprus Department of Meteorology and other sources lead to sites with their own privacy rules.</p>
<h2>Contact</h2>
<p>Questions and corrections: <a href="${issues}" rel="noopener">github.com/justc3po/cyprus/issues</a>.</p>`,
  },

  /* ---------- social cards (1200×630) ---------- */
  og: {
    place: { kicker: "Cyprus · weather", sub: "Weather now and by month, °C by day" },
    month: { kicker: "Cyprus weather", sub: "Typical weather on the coast", day: "by day", night: "at night", sea: "sea", rain: "rain days" },
    home: { kicker: (n: number) => `${n} towns and villages`, title: "Cyprus weather", sub: "Now and by month · sea · rain" },
    sea: { kicker: "Cyprus · sea", title: "Sea temperature", sub: "By month and beach, °C" },
    best: { kicker: "Cyprus · weather", title: "Best time to visit", sub: "Beach, sightseeing and hiking by month" },
  },

  /* ---------- 404 ---------- */
  notFound: { title: "Page not found", text: "This page does not exist." },

  /**
   * Local names. Leave a key out to use the English name.
   * places: slug → name, for towns that have an established name in the language (Nikosia, Nicosie, Pafos…).
   * sea: sea point key → name (keys: latchi, coral-bay, paphos, pissouri, limassol, larnaca, ayia-napa, protaras,
   * famagusta, karpas, kyrenia, morphou, pomos).
   */
  names: { places: {} as Record<string, string>, sea: {} as Record<string, string> },
};

export type Dict = typeof en;
