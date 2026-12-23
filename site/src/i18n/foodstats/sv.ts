// Restaurant statistics, Swedish. Same keys and signatures as en.ts. Area names passed into functions are never
// declined (no genitive -s): they stand alone or before "på kartan" («Ayia Napa på kartan»).
import type { FoodStatsDict, V, TownV, QA, S } from "./en";

export const statsSv = {
  crumb: "I siffror",
  h1: "Restauranger på Cypern i siffror",
  seoTitle: "Restauranger på Cypern i siffror: data från OpenStreetMap",
  desc: (v: V) => `${v.s.places} ställen att äta och dricka på kartan över södra Cypern, per ort, kök och kedja. Data från OpenStreetMap den ${v.date}, med en CSV-fil.`,
  eyebrow: (v: V) => `OpenStreetMap, ${v.date}`,
  lead: (v: V) => `Hur många ställen att äta och dricka varje ort på Cypern har på kartan, vilka som serverar lokal mat, var kedjorna finns och hur semesterorterna skiljer sig från städerna. Räknat i OpenStreetMap den ${v.date}.`,
  tiles: { places: "ställen på kartan", restaurant: "restauranger", cafe: "kaféer", bar: "barer och pubar", fastFood: "snabbmat" },
  tilesNote: (v: V) => `Södra delen av ön, där vår restaurangguide finns. I norra delen finns ytterligare ${v.n.places} ställen på kartan (se nedan).`,

  findingsH: "Vad siffrorna visar",
  findings: (v: V) => [
    `Semesterorterna äter ute, städerna dricker kaffe. Ayia Napa har ${v.a.napa.perCafe} restauranger per kafé på kartan, och Akamas (Peyia och Coral Bay) ${v.a.akamas.perCafe}. Nicosia har ${v.a.nicosia.perCafe} och Limassol ${v.a.limassol.perCafe}: det enda området med fler kaféer än restauranger (kartan saknar dessutom många av de nya restaurangerna i Limassol, se nedan).`,
    `Barerna hör till semesterorterna: ungefär vart fjärde ställe är en bar eller en pub i Ayia Napa (${v.a.napa.barPct}) och Protaras (${v.a.protaras.barPct}), mot ${v.a.nicosia.barPct} i Nicosia, ${v.a.limassol.barPct} i Limassol och ${v.a.troodos.barPct} i byarna i Troodos.`,
    `Kedjorna hör till städerna. I Strovolos, förorten söder om centrala Nicosia, bär ${v.a.strovolos.chainPct} av ställena en kedjas varumärke, och ${v.a.strovolos.cafeChainPct} av kaféerna. Nicosia har ${v.a.nicosia.chainPct}, Limassol ${v.a.limassol.chainPct}, Larnaca ${v.a.larnaca.chainPct}; semesterorterna ${v.resortChains}; byarna i Troodos ${v.a.troodos.chainPct}.`,
    `Lokal mat är bergsmat. Av restaurangerna i byarna i Troodos vars kök finns på kartan serverar ${v.a.troodos.localPct} grekisk eller cypriotisk mat (${v.a.troodos.local} av ${v.a.troodos.withCuisine}), och ${v.a.latchi.localPct} runt Polis och Latchi. I Limassol är det ${v.a.limassol.localPct}, i Larnaca ${v.a.larnaca.localPct}.`,
    `Fisk hör till kusten, men inte till varje kust: fisk och skaldjur anges för ${v.a.latchi.seafoodPct} av restaurangerna med känt kök runt Polis och Latchi och ${v.a.eastLimassol.seafoodPct} i östra Limassol, mot ${v.a.limassol.seafoodPct} i själva Limassol och ${v.a.nicosia.seafoodPct} i Nicosia.`,
    `Kedjan med flest ställen på kartan säljer kaffe, inte hamburgare: ${v.brands[0].name} (${v.brands[0].n}), sedan ${v.brands[1].name} (${v.brands[1].n}), ${v.brands[2].name} (${v.brands[2].n}) och ${v.brands[3].name} (${v.brands[3].n}).`,
  ],

  tableH: "Orterna jämförda",
  tableNote: "Ställen i OpenStreetMap per område. Restauranger per kafé: hur många restauranger det finns för varje kafé. Lokal mat: andelen av restaurangerna med känt kök som serverar grekisk eller cypriotisk mat.",
  cols: { area: "Område", places: "Ställen", restaurant: "Restauranger", cafe: "Kaféer", bar: "Barer", fastFood: "Snabbmat", perCafe: "Restauranger per kafé", chain: "Kedjor", local: "Lokal mat" },
  south: "Södra delen av ön",
  north: "Norra delen av ön",
  areas: {
    napa: "Ayia Napa", protaras: "Protaras (Paralimni–Deryneia)", larnaca: "Larnaca", nicosia: "Nicosia", strovolos: "Strovolos",
    limassol: "Limassol", eastLimassol: "Östra Limassol (Germasogeia)", paphos: "Pafos", akamas: "Peyia och Coral Bay (Akamas)",
    latchi: "Polis och Latchi", troodos: "Byarna i Troodos",
  },

  perCafeH: "Restauranger per kafé",
  perCafeNote: "Semesterorterna i öster och väster har två till fyra restauranger per kafé, städerna ungefär en.",
  cuisineH: "Vad restaurangerna lagar",
  cuisineNote: (v: V) => `Andel av de ${v.s.withCuisine} restaurangerna i södra delen vars kök finns på kartan. En restaurang med flera kök räknas i vart och ett, så andelarna blir tillsammans mer än 100 %.`,
  family: {
    local: "Grekiskt och cypriotiskt", italian: "Italienskt och pizza", seafood: "Fisk och skaldjur", asian: "Asiatiskt", grill: "Grill och stek",
    mediterranean: "Medelhavskök", middleEast: "Mellanöstern och kebab", burger: "Hamburgare och amerikanskt", indian: "Indiskt", international: "Internationellt",
  },
  chainsH: "Kedjor",
  chainsNote: "Andel ställen som bär en kedjas varumärke på kartan, per område.",
  brandsH: "Kedjor med flest ställen",
  brandCols: { brand: "Kedja", places: "Ställen", kind: "Mest" },
  kind: { cafe: "kafé", restaurant: "restaurang", fastFood: "snabbmat", bar: "bar", other: "annat" },

  mapH: "Hur komplett kartan är",
  map: (v: V) => [
    `OpenStreetMap ritas av frivilliga, så ställen saknas, framför allt nya. För att se hur många letade vi efter de ${v.guide.listed} restaurangerna i vår egen guide: ${v.guide.found} finns på kartan. I Limassol, där många av dem har öppnat de senaste åren, bara ${v.guide.limassolFound} av ${v.guide.limassolListed}.`,
    `Det verkliga antalet ställen är alltså högre än summorna på den här sidan. Andelarna och jämförelsen mellan områdena håller bättre än summorna.`,
    `Detaljerna är ännu tunnare: öppettider finns på kartan för ${v.s.hoursPct} av ställena, en webbplats för ${v.s.websitePct}, köket för ${v.s.cuisinePct}.`,
  ],
  northH: "Norra delen av ön",
  northText: (v: V) => `Norra delen av ön har ${v.n.places} ställen i OpenStreetMap: ${v.n.restaurant} restauranger, ${v.n.cafe} kaféer, ${v.n.bar} barer och pubar och ${v.n.fastFood} snabbmatsställen. Kedjor är ovanligare där (${v.n.chainPct} av ställena). Vår restaurangguide täcker södra delen, så tabellerna ovan gäller södra delen.`,

  methodH: "Så räknade vi",
  method: (v: V) => [
    `Siffrorna kommer från OpenStreetMap, kartan som vem som helst kan redigera, som den såg ut den ${v.date}. Via Overpass API laddade vi ner alla ställen på Cypern som är taggade som restaurang, kafé, snabbmat, bar, pub, ölträdgård, glassbar eller food court: ${v.island} ställen på hela ön.`,
    `Varje ställe räknas till det område vars gräns i OpenStreetMap omsluter det. Områdena är kommunerna från kommunreformen 2024; byarna i Troodos är fem grupper av samhällen: Troodos, vinbyarna i Limassol, Solea, norra Marathasa och Oreini. Ett ställe som har ritats två gånger, som punkt och som byggnad, räknas en gång.`,
    `Typen av ställe är OpenStreetMaps amenity-tagg; pubar och ölträdgårdar räknas som barer. En kedja är ett ställe med en brand-tagg. Köket är restaurangernas cuisine-tagg; grekisk och cypriotisk mat omfattar värdena greek, cypriot, regional, local och meze. Andelar visas bara när de bygger på minst 20 ställen.`,
  ],
  scriptLink: "Skriptet som tar fram siffrorna",
  dataH: "Data",
  dataText: "Tabellen per område, med alla tal som används på den här sidan, som CSV-fil. Precis som OpenStreetMap-datan den bygger på är den tillgänglig under Open Database License.",
  dataLink: "Ladda ner tabellen (CSV)",
  licence: "Kartdata © OpenStreetMaps bidragsgivare",

  faqH: "Frågor",
  faq: (v: V): QA[] => [
    { q: "Hur många restauranger finns det på Cypern?", a: `OpenStreetMap visar ${v.s.restaurant} restauranger i södra delen av ön och ${v.n.restaurant} i norra, ${v.islandRestaurants} totalt; med kaféer, barer och snabbmat ${v.island} ställen. Det verkliga antalet är högre: kartan saknar ställen, framför allt nya.` },
    { q: "Vilken ort på Cypern har flest restauranger?", a: `På kartan: ${v.topRestaurants}. Räkningen görs per kommun, så förorter som är egna kommuner, som Strovolos vid Nicosia eller Germasogeia vid Limassol, räknas för sig.` },
    { q: "Var på Cypern är det lättast att hitta cypriotisk mat?", a: `I byarna i Troodos: där serverar ${v.a.troodos.localPct} av restaurangerna med känt kök grekisk eller cypriotisk mat, mot ${v.s.localPct} i hela södra delen. Därefter kommer Polis och Latchi med ${v.a.latchi.localPct}.` },
    { q: "Var finns flest barer?", a: `På semesterorterna i öster: barer och pubar utgör ${v.a.napa.barPct} av ställena på kartan i Ayia Napa och ${v.a.protaras.barPct} i Protaras, mot ${v.s.barPct} i hela södra delen.` },
    { q: "Får jag använda siffrorna?", a: "Ja. Ange OpenStreetMaps bidragsgivare och den här sidan som källa. CSV-filen är tillgänglig under Open Database License, precis som kartdatan den bygger på." },
  ],
  moreH: "Mer",

  townH: (area: S) => `${area} på kartan`,
  townText: (x: TownV) => `${x.places} ställen att äta och dricka i OpenStreetMap: ${x.restaurant} restauranger, ${x.cafe} kaféer och ${x.bar} barer och pubar. Det blir ${x.perCafe} restauranger per kafé, mot ${x.southPerCafe} i hela södra delen av ön.${x.localPct ? ` Av restaurangerna med känt kök serverar ${x.localPct} grekisk eller cypriotisk mat.` : ""}`,
  townNote: (x: TownV) => `OpenStreetMap, ${x.date}. Kartan saknar vissa ställen, framför allt nya.`,
  townLink: "Alla orter jämförda",
  indexText: "Hur många restauranger, kaféer och barer varje ort har på kartan, vilka som serverar lokal mat och var kedjorna finns.",
} satisfies FoodStatsDict;
