// Car rental section, Swedish. Same keys and signatures as ./en.ts. As in ../sv.ts, place names are never declined:
// the sentence uses a preposition instead. "på Cypern" and "på … flygplats", but "i" + town. Prices as "12,59 €".
import type { RentDict, St, S, QA, Mt, Dp } from "./en";

const LC = ["januari", "februari", "mars", "april", "maj", "juni", "juli", "augusti", "september", "oktober", "november", "december"];
const inM = (m: number) => `i ${LC[m]}`;
/** "på Cypern", "på Larnaca flygplats", otherwise "i Pafos". */
const at = (p: S) => (p === "Cypern" || /flygplats/.test(p) ? `på ${p}` : `i ${p}`);

export const rentSv = {
  nav: "Hyrbil",
  look: {
    navHub: "Hyrbil",
    short: { "no-deposit": "Utan deposition", "no-credit-card": "Utan kreditkort", automatic: "Automat" } as Record<string, S>,
    k: { towns: "Orter", steps: "Så fungerar det", numbers: "I siffror", prices: "Priser", month: "Per månad", supply: "Tillgång", terms: "Villkor", docs: "Dokument", weather: "Väder", faq: "Frågor", rules: "Regler" },
    carsMonthH: (place: S) => `Hur många hyrbilar som finns ${at(place)} per månad`,
    carsMonthNote: "Bilar i sökningen vid en hyra på 7 dagar med start den 15:e i varje månad. Färre bilar långt fram betyder att företagen inte har öppnat de datumen ännu.",
    about: "En guide till Cypern: väder per ort och månad och hyrbil med aktuella priser från lokala företag via Localrent.",
  },
  crumb: "Hyrbil",
  /** HTML fragment added to the privacy page. */
  privacy: `<h2>Sökning efter hyrbil</h2>
<p>Hyrbilssidorna bäddar in sökfunktionen från <a href="https://www.localrent.com/" rel="noopener">Localrent</a>, som laddas från Localrents servrar. Medan du använder den ser Localrent din IP-adress och kan lagra data i din webbläsare, och bokningar görs hos Localrent enligt dess egna villkor och integritetspolicy. Webbplatsens övriga sidor laddar den inte. Bilfotona på de här sidorna laddas också från Localrent.</p>`,

  /* ---------- shared blocks ---------- */
  ui: {
    /** H1 of a town page */
    cityH1: (n: S) => `Hyrbil i ${n}`,
    widgetH: "Sök och boka",
    widgetNote: "Aktuella priser och tillgänglighet från Localrent, som listar lokala cypriotiska biluthyrare. Du betalar 15–20 % online när du bokar och resten när du hämtar bilen.",
    fleetH: (place: S) => `Billigaste bilarna ${at(place)}`,
    fleetNote: (date: S, days: number) => `Exempel från en sökning på ${days} dagar med start den ${date}. Sökningen ovan visar alltid dagens priser.`,
    perDay: "per dag", from: "från",
    seats: (n: number) => `${n} platser`, auto: "Automat", manual: "Manuell",
    deposit: (v: S) => `Deposition ${v} €`, noDeposit: "Ingen deposition", noCard: "Inget kreditkort krävs", freeCancel: "Fri avbokning", delivery: "Fri leverans",
    toSearch: "Välj datum",
    statsH: (place: S) => `Hyrbil ${at(place)} i siffror`,
    stats: { cars: "bilar i sökningen", from: "lägsta pris per dag", noDeposit: "utan deposition", noCard: "utan kreditkort", automatic: "automatväxlade", freeCancel: "fri avbokning" },
    classesH: "Priser per bilklass",
    classes: { compact: "Ekonomi", family: "Standard", suv: "SUV", premium: "Premium", minivan: "Minibuss", cabriolet: "Cabriolet" },
    classCols: ["Klass", "Bilar", "Från, € per dag"],
    classCap: (place: S) => `${place}: antal hyrbilar och lägsta pris per dag efter bilklass`,
    monthsH: (place: S) => `Hyrbilspriser ${at(place)} per månad`,
    monthsNote: "Lägsta pris per dag och antal bilar vid en hyra på 7 dagar med start den 15:e i varje månad. Ett streck betyder att för få företag har publicerat priser så långt fram.",
    monthCols: ["Månad", "Bilar", "Från, € per dag"],
    monthCap: (place: S) => `${place}: lägsta pris per dag för hyrbil och antal bilar per månad`,
    weatherH: (place: S) => `Väder i ${place}`,
    weatherLink: (place: S) => `Vädret i ${place} månad för månad`,
    bestLink: "Bästa tiden att resa till Cypern",
    citiesH: "Hyrbil per stad",
    airportsH: "Flygplatser",
    moreH: "Populära sökningar",
    guidesH: "Bra att veta innan du kör",
    termsH: "Hyresvillkor på Cypern",
    docsH: "Det här behöver du när du hämtar bilen",
    stepsH: "Så fungerar bokningen",
    rulesH: "Att köra bil på Cypern: det viktigaste",
    faqTitle: (place: S) => `Hyrbil ${at(place)}: vanliga frågor`,
    source: (date: S) => `Bildata: sökning hos Localrent den ${date}. Priserna ändras dagligen; sökningen på den här sidan visar de aktuella.`,
    rentNear: (place: S) => `Hyrbil nära ${place}`,
    rentFrom: (town: S, from: S) => `${town}: bilar från ${from} € per dag`,
    /** The sample under every numbers block. `count` only for the whole island (largest single town search). */
    sample: (o: { date: S; pickup: S; days: number; offers: S; where: S; count?: S }) => `Sökning hos Localrent den ${o.date} för en hyra på ${o.days} dagar med start den ${o.pickup}: ${o.offers} erbjudanden ${at(o.where)}. Procentsatserna är andelar av dessa erbjudanden.${o.count ? ` Antalet bilar är den största enskilda sökningen för en ort (${o.count}), eftersom samma bilar erbjuds på flera orter.` : ""}`,
    methodLink: "Så tas siffrorna fram",
    dataLink: "Ladda ner siffrorna (CSV)",
    compareH: "Orter på Cypern i jämförelse",
    compareNote: "Varje ort är en egen sökning. Företagen levererar över hela ön, så samma bil kan dyka upp på flera orter.",
    compareSort: { cars: "Sorterat efter antal bilar.", noDeposit: "Sorterat efter andelen bilar utan deposition.", noCard: "Sorterat efter andelen bilar utan kreditkort.", automatic: "Sorterat efter andelen automatväxlade bilar." } as Record<string, S>,
    compareCols: ["Ort", "Bilar", "Från, € per dag", "Typiskt, € per dag", "Deposition, hälften av bilarna", "Utan deposition", "Utan kreditkort", "Automat", "Fri avbokning"],
    compareCap: (date: S) => `Hyrbil på Cypern per ort: bilar i sökningen, lägsta och typiskt pris (median) per dag, den deposition som hälften av bilarna håller sig inom och andelen bilar med respektive villkor. Sökning hos Localrent den ${date}.`,
    deepH: (place: S) => `Vad en hyrbil ${at(place)} egentligen kostar`,
    /** One paragraph an answer engine can quote. Leave out every clause whose value is null. */
    deep: (o: Dp) => [
      `Den billigaste bilen ${at(o.place)} kostar ${o.from} per dag, men det typiska erbjudandet (median) kostar ${o.median} per dag${o.p25 && o.p75 ? `, och hälften av alla erbjudanden kostar mellan ${o.p25} och ${o.p75}` : ""}.`,
      o.under30 && `${o.under30} av erbjudandena kostar ${o.thirty} per dag eller mindre.`,
      o.depositHalf && `Hälften av bilarna kräver en deposition på högst ${o.depositHalf}${o.noDeposit ? `; ${o.noDeposit} kräver ingen deposition alls` : ""}.`,
      o.yearHalf && `Hälften av bilarna är av årsmodell ${o.yearHalf} eller nyare.`,
      o.automatic && o.manual && `En typisk automatväxlad bil kostar ${o.automatic} per dag, en typisk manuell ${o.manual}.`,
      o.august && `För en vecka i mitten av augusti är det typiska priset ${o.august} per dag${o.ratio ? ` (×${o.ratio})` : ""}.`,
      o.full && `I ${o.full} av erbjudandena ingår helförsäkring i priset.`,
      o.other && o.otherName && (o.airport ? `I själva ${o.otherName} är det typiska priset ${o.other}.` : `På ${o.otherName} är det typiska priset ${o.other}.`),
    ].filter(Boolean).join(" "),
    deepCards: { median: "typiskt pris per dag", middle: "mittersta hälften av erbjudandena", deposit: "deposition, hälften av bilarna", year: "hälften av bilarna är från", august: "typiskt i augusti", manual: "manuell, typiskt pris" },
    deepNote: "Typiskt = median: hälften av erbjudandena kostar mindre, hälften mer. Samma sökning som ovan.",
    atMost: (v: S) => `högst ${v}`,
    orNewer: (y: S) => `${y} eller nyare`,
  },
  /** Country-wide rental terms (Localrent terms for Cyprus). */
  terms: [
    "På Cypern är det vänstertrafik, och hyrbilarna är högerstyrda.",
    "Kortaste hyrtiden är 24 timmar; en påbörjad dag räknas som en hel dag.",
    "Bränsle: lämna tillbaka bilen med samma bränslenivå som när du hämtade den.",
    "Standardförsäkringen täcker inte hjul, bilens undersida, vindruta eller kupé.",
    "Efter en olycka ska du genast ringa uthyraren och se till att få en polisrapport, annars gäller inte försäkringen.",
    "Hyrbilar får bara köras på asfalterade vägar. Grusvägar är förbjudna, bland annat på Akamashalvön, i Avakasravinen, vid Larabukten, Blå lagunen och Adonis Baths samt grusvägarna i nationalparken vid Kap Greko.",
    "Det är inte tillåtet att köra hyrbilen till Nordcypern.",
    "Böter, parkering och bränsle betalas av föraren.",
  ],
  docs: [
    "Ett giltigt nationellt körkort med uppgifterna i latinska bokstäver, som gäller under hela hyrperioden. Kopior och digitala körkort godtas inte.",
    "Ett internationellt körkort om ditt körkort bara gäller i det land som utfärdat det.",
    "Ett fysiskt kreditkort i huvudförarens namn, om bilen du bokar kräver det; vissa företag godtar debetkort eller kontant deposition, vilket framgår av erbjudandet.",
    "Lägsta ålder och antal år med körkort bestäms per bil och visas i varje erbjudande.",
  ],
  steps: [
    "Välj datum och var du vill hämta bilen: på flygplatsen, på ett uthyrningskontor eller med leverans till ditt hotell.",
    "Jämför bilarna efter totalpris, deposition, försäkring och om kreditkort krävs.",
    "Boka online och betala 15–20 % av priset; resten betalar du till uthyraren när du hämtar bilen.",
    "Fri avbokning fram till 7 dagar före upphämtningen (30 dagar för lyxbilar och cabrioleter), eller fram till 24 timmar före med tillvalet fri avbokning.",
  ],
  rules: [
    "Håll till vänster. I rondeller kör man medurs, och bilar som redan är i rondellen har företräde.",
    "Hastighetsgränser: 100 km/h på motorväg (minst 65), 80 km/h på övriga vägar och 50 km/h i tätort, om inte skyltar visar annat. Fartkameror är vanliga.",
    "Bilbälte är obligatoriskt både fram och bak; små barn ska sitta i bilbarnstol. Mobiltelefon får bara användas handsfree under körning.",
    "Promillegränserna är stränga och nykterhetskontroller längs vägarna är vanliga.",
    "Vägskyltarna är på grekiska och engelska. Hyrbilar har röda registreringsskyltar.",
    "Många bensinstationer går över till automater för kort och kontanter på natten och på söndagar.",
  ],

  /* ---------- pages ---------- */
  hub: {
    seoTitle: "Hyrbil på Cypern: priser per stad och månad",
    h1: "Hyrbil på Cypern",
    desc: (o: St) => `Hyrbil på Cypern från ${o.from} € per dag: ${o.count} bilar från lokala uthyrare, hämtning på flygplatsen i Larnaca och Pafos, utan deposition, automat, månadspriser.`,
    lead: (o: St) => `${o.count} bilar från lokala biluthyrare över hela Cypern, från ${o.from} € per dag. Hämta bilen på flygplatsen i Larnaca eller Pafos, på ett uthyrningskontor eller få den levererad till hotellet.`,
    body: `
<h2>Varför hyra bil på Cypern</h2>
<p>Bussar går mellan de större städerna, men stränderna, bergsbyarna och de arkeologiska platserna är mycket lättare att nå med egen bil. Motorvägarna förbinder Pafos, Limassol, Larnaca, Nicosia och Ayia Napa, så hela södra delen av ön ligger inom två timmars bilresa, och Troodosbergen ligger mindre än en timme från Limassol.</p>
<h2>Var du hämtar bilen</h2>
<p>De flesta hämtar bilen på flygplatsen: Larnaca (LCA) betjänar östra delen av ön och Nicosia, Pafos (PFO) den västra. I Larnaca är utbudet av bilar större. Limassol, som saknar flygplats, ligger mittemellan, så båda fungerar. På semesterorter som Ayia Napa, Protaras och Coral Bay levererar många företag bilen till hotellet.</p>
<h2>Vad du ska kontrollera före bokningen</h2>
<p>Jämför totalpriset snarare än dagspriset, och titta på depositionen, försäkringsnivån och om företaget kräver kreditkort. Bilarna här är högerstyrda, så om du inte är van vid vänstertrafik gör en automatväxlad bil de första dagarna mycket enklare.</p>`,
    faq: (o: St) => [
      { q: "Vad kostar det att hyra bil på Cypern?", a: `De billigaste bilarna kostar från omkring ${o.from} € per dag vid en veckas hyra.${o.low && o.high ? ` Priserna är lägst ${inM(o.low.m)} (från ${o.low.from} €) och högst ${inM(o.high.m)} (från ${o.high.from} €).` : ""} Boka tidigt för juli och augusti.` },
      { q: "Kan man hyra bil på Cypern utan kreditkort?", a: `Ja: ${o.noCard} av bilarna i sökningen kräver inget kreditkort, och ${o.noDeposit} kräver ingen deposition alls. I erbjudandet ser du hur depositionen kan betalas.` },
      { q: "Är det vänstertrafik på Cypern?", a: "Ja, man kör på vänster sida, som i Storbritannien, och hyrbilarna är högerstyrda. Om du inte är van vid det, välj en automat så att du slipper växla med vänster hand." },
      { q: "Får man köra hyrbil till Nordcypern?", a: "Inte med en bil som bokats via Localrent: hyresvillkoren tillåter inte att man kör över till norra delen. Du kan gå över till fots i Nicosia eller hyra en separat bil i norr." },
      { q: "Vad behöver man för att hyra bil på Cypern?", a: "Ett giltigt körkort med latinska bokstäver, ett internationellt körkort om ditt körkort bara gäller i hemlandet, och det kort som erbjudandet kräver. Gränser för ålder och körerfarenhet visas för varje bil." },
    ],
  },

  /** Town pages. Each body is unique: what the town is like to drive in and where to go from it. */
  city: {
    larnaca: {
      seoTitle: "Hyrbil i Larnaca: flygplatsen och staden, priser",
      desc: (o: St) => `Hyrbil i Larnaca från ${o.from} € per dag: ${o.count} bilar, hämtning på flygplatsen eller i staden, utan deposition och automat, priser per månad.`,
      lead: (o: St) => `Larnaca har det största utbudet av hyrbilar på Cypern: ${o.count} bilar från ${o.from} € per dag. De flesta hämtas på flygplatsen, 5 km från centrum.`,
      body: `
<h2>Att köra i och runt Larnaca</h2>
<p>Larnaca är kompakt och lätt att köra i: flygplatsen ligger 5 km sydväst om strandpromenaden, och motorvägen A3 går norr om staden. I centrum är gatorna nära strandpromenaden Finikoudes och Lazaruskyrkan smala, och på kvällen blir parkeringarna fulla, så använd de kommunala parkeringarna längs havet.</p>
<h2>Utflykter med bil från Larnaca</h2>
<p>Ayia Napa och Protaras ligger cirka 45 minuter österut på A3, Nicosia cirka 40 minuter norrut på A2 och Limassol cirka 50 minuter västerut. Närmare ligger saltsjön och Hala Sultan Tekke vid vägen till flygplatsen, där flamingor övervintrar från november till mars, spetsbyn Lefkara uppe i bergen och stränderna vid Mazotos och Kiti i sydväst.</p>`,
      faq: (o: St) => [
        { q: "Vad kostar en hyrbil i Larnaca?", a: `Från omkring ${o.from} € per dag vid en veckas hyra; i vår sökning fanns ${o.count} bilar.${o.high ? ` Priserna är högst ${inM(o.high.m)} (från ${o.high.from} € per dag).` : ""}` },
        { q: "Är det bättre att hämta bilen på Larnaca flygplats eller i staden?", a: "På flygplatsen finns fler bilar och du slipper taxi in till stan; många företag levererar också gratis till hotell i Larnaca. Jämför totalpriset för båda upphämtningsställena i sökningen." },
        { q: "Hur lång tid tar det att köra från Larnaca till Ayia Napa, Limassol eller Pafos?", a: "Cirka 45 minuter till Ayia Napa, 40 minuter till Nicosia, 50 minuter till Limassol och cirka 1 timme 40 minuter till Pafos, hela vägen på motorväg." },
      ],
    },
    paphos: {
      seoTitle: "Hyrbil i Pafos: flygplatsen, Coral Bay, priser",
      desc: (o: St) => `Hyrbil i Pafos från ${o.from} € per dag: ${o.count} bilar, hämtning på flygplatsen, i staden eller leverans till Coral Bay, utan deposition och automat.`,
      lead: (o: St) => `${o.count} hyrbilar i Pafos från ${o.from} € per dag, med hämtning på Pafos flygplats, 15 km från staden, eller leverans till hotellet i Kato Pafos, Coral Bay eller Peyia.`,
      body: `
<h2>Att köra i och runt Pafos</h2>
<p>Pafos är utspritt längs kusten: hamnen och Kato Pafos med mosaikerna och Kungagravarna ligger vid havet, gamla stan uppe på kullen, och hotellen sträcker sig norrut mot Coral Bay. Med bil slipper du många taxiresor. Motorvägen A6 börjar öster om staden och når Limassol på cirka 45 minuter.</p>
<h2>Utflykter med bil från Pafos</h2>
<p>Afrodites klippa ligger 25 km österut längs den gamla kustvägen, Coral Bay 12 km norrut och Polis och Latchi cirka 45 minuter norrut över bergen. Till Akamashalvön, Avakasravinen och Larabukten kommer man bara på grusvägar, som hyrbilar inte får köras på: parkera där asfalten tar slut eller åk med på en jeeptur. Vingårdarna i bergen kring Pafos och Troodosbergen ligger inom en timme.</p>`,
      faq: (o: St) => [
        { q: "Vad kostar en hyrbil i Pafos?", a: `Från omkring ${o.from} € per dag vid en veckas hyra, med ${o.count} bilar i vår sökning.${o.low ? ` Billigast är det ${inM(o.low.m)} (från ${o.low.from} € per dag).` : ""}` },
        { q: "Får man köra hyrbil till Akamashalvön eller Blå lagunen?", a: "Bara till slutet av den asfalterade vägen. Hyresvillkoren förbjuder grusvägar, bland annat på Akamas, i Avakasravinen, vid Larabukten och Blå lagunen; skador där täcks inte av försäkringen." },
        { q: "Hur långt är det från Pafos flygplats till Pafos och Coral Bay?", a: "Cirka 15 km till Pafos stad och 25 km till Coral Bay: 20 till 30 minuter med bil." },
      ],
    },
    limassol: {
      seoTitle: "Hyrbil i Limassol: priser, leverans och tips",
      desc: (o: St) => `Hyrbil i Limassol från ${o.from} € per dag: ${o.count} bilar med leverans till hotellet eller hämtning på kontor, mellan flygplatserna i Larnaca och Pafos.`,
      lead: (o: St) => `${o.count} hyrbilar i Limassol från ${o.from} € per dag. Staden saknar flygplats, så de flesta företag levererar bilen till ditt hotell eller till marinan.`,
      body: `
<h2>Att köra i och runt Limassol</h2>
<p>Limassol är öns mest livliga stad, och i rusningstid går det trögt på strandvägen och i centrum. Hotellen ligger utspridda längs 15 km kust, så en bil är praktisk för att ta sig till gamla stan, borgen och marinan. Larnaca flygplats ligger cirka 50 minuter bort via A1 och A5, Pafos flygplats cirka 45 minuter via A6.</p>
<h2>Utflykter med bil från Limassol</h2>
<p>Antika Kourion och stranden nedanför ligger 20 minuter västerut, och Troodosbergen mindre än en timme norrut: Platres, Kakopetria och de målade kyrkorna är en bra dagsutflykt och märkbart svalare på sommaren. Vinbyarna kring Omodos och i Commandariaområdet ligger på vägen. Nicosia ligger cirka 50 minuter bort längs A1.</p>`,
      faq: (o: St) => [
        { q: "Vad kostar en hyrbil i Limassol?", a: `Från omkring ${o.from} € per dag vid en veckas hyra; vår sökning hittade ${o.count} bilar.` },
        { q: "Vilken flygplats ligger närmast Limassol, Larnaca eller Pafos?", a: "Avståndet är ungefär detsamma: cirka 45 minuter till Pafos och 50 minuter till Larnaca. Larnaca har fler flyg och fler hyrbilar; du kan också få bilen levererad till ditt hotell i Limassol." },
        { q: "Kan man köra från Limassol till Troodosbergen med en liten bil?", a: "Ja. Vägarna till Platres, torget i Troodos och Kakopetria är asfalterade och kurviga; vilken bil som helst duger, men en starkare motor underlättar i uppförsbackarna." },
      ],
    },
    "ayia-napa": {
      seoTitle: "Hyrbil i Ayia Napa: priser, leverans till hotellet",
      desc: (o: St) => `Hyrbil i Ayia Napa från ${o.from} € per dag: ${o.count} bilar levererade till hotellet eller hämtade på Larnaca flygplats, 45 minuter bort.`,
      lead: (o: St) => `${o.count} hyrbilar i Ayia Napa från ${o.from} € per dag, oftast levererade till hotellet. Larnaca flygplats ligger cirka 45 minuter bort via A3.`,
      body: `
<h2>Att köra i och runt Ayia Napa</h2>
<p>Ayia Napa är litet, och på kvällen är centrum kring klostertorget fullt av fotgängare, så låt bilen stå vid hotellet. Bilen gör nytta när du ska till stränderna: Nissi, Makronissos, Konnos och vikarna mot Protaras ligger utspridda längs kusten.</p>
<h2>Utflykter med bil från Ayia Napa</h2>
<p>Kap Greko ligger 15 minuter österut, med havsgrottor och utsiktsplatser som nås på asfalterade vägar; grusvägarna där är förbjudna för hyrbilar. Protaras och Fig Tree Bay ligger 20 minuter bort, Larnaca 45 minuter och Nicosia cirka en timme. Om du planerar en utekväll, tänk på att polisen ofta gör nykterhetskontroller.</p>`,
      faq: (o: St) => [
        { q: "Vad kostar en hyrbil i Ayia Napa?", a: `Från omkring ${o.from} € per dag vid en veckas hyra, med ${o.count} bilar i vår sökning. Många företag levererar gratis till hotell i Ayia Napa.` },
        { q: "Kan man köra runt Kap Greko med hyrbil?", a: "På de asfalterade vägarna till utsiktsplatserna och havsgrottorna, ja. Grusvägarna i nationalparken vid Kap Greko är förbjudna enligt hyresvillkoren." },
        { q: "Ska jag hämta bilen på Larnaca flygplats eller få den levererad till Ayia Napa?", a: "Behöver du bilen från första dagen, hämta den på flygplatsen, 45 minuter bort. Vill du bara ha den några dagar sparar du med leverans till hotellet in transferkostnaden för de dagarna." },
      ],
    },
    protaras: {
      seoTitle: "Hyrbil i Protaras: priser, leverans till hotell",
      desc: (o: St) => `Hyrbil i Protaras från ${o.from} € per dag: ${o.count} bilar levererade till hotell i Protaras och Paralimni eller hämtade på Larnaca flygplats.`,
      lead: (o: St) => `${o.count} hyrbilar i Protaras från ${o.from} € per dag, levererade till hotell i Protaras, Pernera och Kapparis eller hämtade på Larnaca flygplats, cirka 50 minuter bort.`,
      body: `
<h2>Att köra i och runt Protaras</h2>
<p>Protaras är en lugn familjeort utspridd längs kusten norr om Kap Greko, med Paralimni en bit inåt land. Hotell och stränder ligger längs en enda lång väg, så det är lätt att ta sig runt, och det enda stället där det är trångt om parkering på sommaren är vid Fig Tree Bay.</p>
<h2>Utflykter med bil från Protaras</h2>
<p>Konnos Bay och utsiktsplatserna vid Kap Greko ligger 10 minuter söderut, Ayia Napa 20 minuter. Norr om Protaras ser du den avspärrade stadsdelen Varosha i Famagusta på andra sidan linjen; en hyrbil från södra delen får inte köras över till norr, så dit tar man sig till fots eller med en guidad tur. Larnaca ligger cirka 50 minuter bort och Nicosia cirka en timme.</p>`,
      faq: (o: St) => [
        { q: "Vad kostar en hyrbil i Protaras?", a: `Från omkring ${o.from} € per dag vid en veckas hyra; vår sökning hittade ${o.count} bilar.` },
        { q: "Kan man köra från Protaras till Famagusta?", a: "Inte med en bil som hyrts i södra delen via Localrent: hyresvillkoren tillåter inte att man kör över till Nordcypern." },
        { q: "Lönar det sig att ha bil i Protaras?", a: "För stranden vid hotellet, nej. För Kap Greko, Ayia Napa, Larnaca eller bergen, ja, och ofta räcker det att hyra några dagar med leverans till hotellet." },
      ],
    },
    nicosia: {
      seoTitle: "Hyrbil i Nicosia: priser, parkering och tips",
      desc: (o: St) => `Hyrbil i Nicosia från ${o.from} € per dag: ${o.count} bilar på kontor eller med leverans, 40 min från Larnaca flygplats. Parkering, gamla stan, utflykter.`,
      lead: (o: St) => `${o.count} hyrbilar i Nicosia från ${o.from} € per dag. Huvudstaden ligger inne på ön, 40 minuter från Larnaca flygplats via A2.`,
      body: `
<h2>Att köra i Nicosia</h2>
<p>Gamla stan innanför de venetianska murarna upplever du bäst till fots: parkera på någon av parkeringarna längs murarna och gå in. Ledra Street leder till övergången för fotgängare till stadens norra del. Utanför murarna är Nicosia en utbredd modern stad med ringleder och tät trafik i rusningstid. På sommaren är det den varmaste platsen på ön, så kontrollera att luftkonditioneringen fungerar när du hämtar bilen.</p>
<h2>Utflykter med bil från Nicosia</h2>
<p>Alla motorvägar utgår härifrån: Larnaca ligger 40 minuter bort, Limassol 50 minuter och Ayia Napa cirka en timme. Troodosbergen, med Kakopetria och de målade kyrkorna i Soleadalen, ligger cirka en timme västerut, och Machairasklostret cirka 45 minuter åt sydväst.</p>`,
      faq: (o: St) => [
        { q: "Vad kostar en hyrbil i Nicosia?", a: `Från omkring ${o.from} € per dag vid en veckas hyra, med ${o.count} bilar i vår sökning.` },
        { q: "Var kan man parkera i gamla stan i Nicosia?", a: "På parkeringarna längs de venetianska murarna; gatorna innanför murarna är smala och många är gågator." },
        { q: "Kan man köra hyrbil till norra Nicosia?", a: "Nej: Localrents hyresvillkor tillåter inte att bilen körs in i Nordcypern. Gå över till fots vid Ledra Street i stället." },
      ],
    },
  } as Record<string, { seoTitle: S; desc: (o: St) => S; lead: (o: St) => S; body: S; faq: (o: St) => QA[] }>,

  airport: {
    "larnaca-airport": {
      name: "Larnaca flygplats",
      seoTitle: "Hyrbil på Larnaca flygplats (LCA): priser",
      desc: (o: St) => `Hyrbil på Larnaca flygplats (LCA) från ${o.from} € per dag: ${o.count} bilar från lokala uthyrare, möte i ankomsthallen, utan deposition och automat.`,
      lead: (o: St) => `${o.count} bilar på Larnaca flygplats (LCA) från ${o.from} € per dag. De flesta lokala företag möter dig i ankomsthallen eller vid sitt kontor intill terminalens parkeringar.`,
      body: `
<h2>Hämta bilen på Larnaca flygplats</h2>
<p>Larnaca är öns största flygplats, 5 km från Larnaca stad. De lokala företagen möter dig antingen i ankomsthallen med en namnskylt eller har ett kontor nära terminalens parkeringar; vilket som gäller står i bokningsbekräftelsen (vouchern). Ha körkort, pass och det kort som anges i erbjudandet redo, och gå igenom bilen efter repor tillsammans med uthyraren innan du kör iväg.</p>
<h2>Från flygplatsen</h2>
<p>Utfarten ansluter till motorvägen A3: Ayia Napa och Protaras ligger cirka 45 till 50 minuter österut, Limassol 50 minuter västerut, Nicosia 40 minuter norrut via A2 och Pafos cirka 1 timme 40 minuter bort. Till Larnaca stad är det 10 minuter.</p>`,
      faq: (o: St) => [
        { q: "Vad kostar en hyrbil på Larnaca flygplats?", a: `Från omkring ${o.from} € per dag vid en veckas hyra; i vår sökning fanns ${o.count} bilar på flygplatsen.` },
        { q: "Var möter jag biluthyraren på Larnaca flygplats?", a: "Antingen i ankomsthallen, där personalen väntar med en namnskylt, eller vid företagets kontor nära terminalens parkeringar. I vouchern du får efter bokningen står vilket som gäller och telefonnumret." },
        { q: "Kan jag lämna tillbaka bilen på Pafos flygplats i stället?", a: "Vissa företag tillåter envägshyra mellan flygplatserna mot en avgift; ange en annan återlämningsplats i sökningen för att se vilka bilar som tillåter det." },
      ],
    },
    "paphos-airport": {
      name: "Pafos flygplats",
      seoTitle: "Hyrbil på Pafos flygplats (PFO): priser",
      desc: (o: St) => `Hyrbil på Pafos flygplats (PFO) från ${o.from} € per dag: ${o.count} bilar från lokala uthyrare, hämtning i ankomsthallen, utan deposition och automat.`,
      lead: (o: St) => `${o.count} bilar på Pafos flygplats (PFO) från ${o.from} € per dag, med hämtning i ankomsthallen 15 km från Pafos stad.`,
      body: `
<h2>Hämta bilen på Pafos flygplats</h2>
<p>Pafos flygplats är liten, och uthyrarnas personal möter dig i ankomsthallen eller vid sina diskar vid utgången; vilket som gäller står i vouchern. Sena ankomster är vanliga med charterflyg, så ange flightnumret när du bokar, så väntar personalen om flyget är försenat.</p>
<h2>Från flygplatsen</h2>
<p>Pafos stad ligger cirka 20 minuter bort, Coral Bay och Peyia 30 minuter och Polis och Latchi cirka en timme. Limassol ligger 45 minuter österut via A6, Larnaca cirka 1 timme 40 minuter bort och Troodosbergen omkring 1 timme 15 minuter bort.</p>`,
      faq: (o: St) => [
        { q: "Vad kostar en hyrbil på Pafos flygplats?", a: `Från omkring ${o.from} € per dag vid en veckas hyra; i vår sökning fanns ${o.count} bilar på flygplatsen.` },
        { q: "Vad händer om mitt flyg till Pafos är försenat?", a: "Ange ditt flightnummer i bokningen. Personalen följer ankomsterna, och i vouchern finns företagets telefonnummer om du landar mycket sent." },
        { q: "Hur långt är det från Pafos flygplats till Coral Bay och Polis?", a: "Cirka 30 minuter till Coral Bay och en timme till Polis och Latchi." },
      ],
    },
  } as Record<string, { name: S; seoTitle: S; desc: (o: St) => S; lead: (o: St) => S; body: S; faq: (o: St) => QA[] }>,

  landing: {
    "no-deposit": {
      name: "Hyrbil utan deposition",
      seoTitle: "Hyrbil utan deposition på Cypern: priser",
      desc: (o: St) => `Hyrbil på Cypern utan deposition: ${o.noDeposit} av ${o.count} bilar kräver ingen deposition alls. Priser, vad du ska kontrollera och hur försäkringen fungerar.`,
      lead: (o: St) => `${o.noDeposit} av hyrbilarna på Cypern kräver ingen deposition alls. Sökningen nedan visar bara de bilarna.`,
      body: `
<h2>Så fungerar hyra utan deposition</h2>
<p>Normalt reserverar uthyraren ett depositionsbelopp på ditt kort när du hämtar bilen och frigör det när bilen lämnats tillbaka utan skador. Med ett erbjudande utan deposition reserveras ingenting, vilket är bra om du reser med debetkort eller har en låg kortgräns. Företaget täcker sin risk genom försäkringen som ingår i priset, så de här bilarna är oftast lite dyrare per dag.</p>
<h2>Vad du ska kontrollera</h2>
<p>Läs vad försäkringen täcker: på Cypern omfattar standardförsäkringen inte hjul, bilens undersida, vindruta eller kupé, och grusvägar är helt förbjudna. Lämna tillbaka bilen med samma bränslenivå och ta bilder när du hämtar och lämnar den.</p>`,
      faq: (o: St) => [
        { q: "Kan man hyra bil på Cypern utan deposition?", a: `Ja: ${o.noDeposit} av de ${o.count} bilarna i vår sökning kräver ingen deposition alls.` },
        { q: "Varför är depositionen noll i vissa erbjudanden men inte i andra?", a: "Företag som avstår från deposition bakar in risken i försäkringen och priset. Andra kräver en deposition som reserveras på ett kreditkort och frigörs efter hyran." },
      ],
    },
    "no-credit-card": {
      name: "Hyrbil utan kreditkort",
      seoTitle: "Hyrbil på Cypern utan kreditkort",
      desc: (o: St) => `Hyr bil på Cypern utan kreditkort: ${o.noCard} av ${o.count} bilar godtar debetkort eller kontant deposition. Priser och vad du ska ta med.`,
      lead: (o: St) => `${o.noCard} av hyrbilarna på Cypern kan hämtas ut utan kreditkort. Sökningen nedan visar bara de bilarna.`,
      body: `
<h2>Hyra bil utan kreditkort</h2>
<p>Många internationella biluthyrningskedjor kräver ett kreditkort med upphöjda siffror i huvudförarens namn. Lokala cypriotiska företag är ofta mer flexibla: av erbjudandet framgår om de godtar debetkort eller tar depositionen kontant. Oavsett betalsätt måste kortet eller kontanterna tillhöra huvudföraren, och kortet måste vara fysiskt.</p>
<h2>Vad du ska ta med</h2>
<p>Ditt körkort med latinska bokstäver, pass eller id-kort, och det kort eller de kontanter för depositionen som anges i erbjudandet. Står det ”ingen deposition” i erbjudandet betalar du bara resten av hyran när du hämtar bilen.</p>`,
      faq: (o: St) => [
        { q: "Kan man hyra bil på Cypern med debetkort?", a: `Ofta, ja: ${o.noCard} av de ${o.count} bilarna i vår sökning kräver inget kreditkort. Av erbjudandet framgår om debetkort eller kontant deposition godtas.` },
        { q: "Måste kortet stå på mitt namn?", a: "Ja, på huvudförarens namn, och det måste vara ett fysiskt kort: digitala kort i mobilen godtas inte." },
      ],
    },
    automatic: {
      name: "Automatväxlad hyrbil",
      seoTitle: "Automatväxlad hyrbil på Cypern: priser",
      desc: (o: St) => `Automatväxlad hyrbil på Cypern: ${o.automatic} av ${o.count} bilar har automatlåda, från små stadsbilar till SUV:ar. Därför hjälper det i vänstertrafik.`,
      lead: (o: St) => `${o.automatic} av hyrbilarna på Cypern är automatväxlade. Sökningen nedan visar bara bilar med automatlåda.`,
      body: `
<h2>Därför automat på Cypern</h2>
<p>På Cypern är det vänstertrafik, och hyrbilarna är högerstyrda. Om du är van vid högertrafik slipper du med automat det svåraste, att växla med vänster hand, och kan koncentrera dig på att hålla till vänster och på rondellerna, som körs medurs. På bergsvägarna i Troodos och i backarna kring Pafos blir det dessutom många backstarter.</p>
<h2>Tips inför bokningen</h2>
<p>Automatväxlade bilar är i majoritet på Cypern, men de billigaste små bilarna tar slut först på sommaren. Kontrollera växellådan i erbjudandet: sökningen nedan visar redan bara automatväxlade bilar.</p>`,
      faq: (o: St) => [
        { q: "Är automatväxlade hyrbilar vanliga på Cypern?", a: `Ja: ${o.automatic} av de ${o.count} bilarna i vår sökning är automatväxlade.` },
        { q: "Är det svårt att köra i vänstertrafik?", a: "Den första timmen kräver koncentration, särskilt i rondellerna, som körs medurs. En automat och en kort första tur utanför stan gör det lättare." },
      ],
    },
  } as Record<string, { name: S; seoTitle: S; desc: (o: St) => S; lead: (o: St) => S; body: S; faq: (o: St) => QA[] }>,

  guide: {
    "driving-in-cyprus": {
      name: "Att köra bil på Cypern",
      seoTitle: "Köra bil på Cypern: regler, vägar och tips",
      desc: "Köra bil på Cypern: vänstertrafik, hastighetsgränser, rondeller, parkering, bränsle, vägar där hyrbilar inte får köras och vad du gör efter en olycka.",
      lead: "Cypern är lätt att köra i när du väl har vant dig vid vänstertrafiken. Här är reglerna, vägarna och de hyresvillkor som spelar roll.",
      body: `
<h2>Vänstertrafik</h2>
<p>På Cypern kör man på vänster sida och bilarna är högerstyrda. I rondeller kör man medurs; trafik som redan är i rondellen har företräde. På motorvägen är vänster körfält det vanliga körfältet och höger körfält är till för omkörning.</p>
<h2>Hastighetsgränser och kontroller</h2>
<p>Gränserna är 100 km/h på motorväg, med en lägsta hastighet på 65 km/h, 80 km/h på övriga vägar och 50 km/h i tätort, om inte skyltar visar annat. Fasta och mobila fartkameror är vanliga, liksom poliskontroller av alkohol, bilbälte och mobilanvändning.</p>
<h2>Vägar</h2>
<p>Motorvägar förbinder Pafos, Limassol, Nicosia, Larnaca och Ayia Napa. Bergsvägarna i Troodos är asfalterade men smala och kurviga. Hyrbilar får bara köras på asfalterade vägar: Akamashalvön, Avakasravinen, Larabukten, Blå lagunen, Adonis Baths och grusvägarna i nationalparken vid Kap Greko är förbjudna, och försäkringen täcker inte skador där.</p>
<h2>Parkering och bränsle</h2>
<p>Använd de kommunala parkeringarna i stadskärnorna; gula linjer vid trottoarkanten betyder parkeringsförbud. Många bensinstationer har automater för kort och kontanter på natten och på söndagar.</p>
<h2>Efter en olycka</h2>
<p>Ring uthyraren direkt och se till att få en polisrapport: utan den gäller inte försäkringen. Flytta inte bilen innan polisen kommer, om den inte står i vägen för trafiken på ett farligt sätt.</p>`,
      faq: [
        { q: "Är det svårt att köra bil på Cypern?", a: "Inte när du väl har vant dig vid vänstertrafiken. Motorvägarna är bra, skyltarna är på grekiska och engelska, och en automat gör de första dagarna lättare." },
        { q: "Vilka hastighetsgränser gäller på Cypern?", a: "100 km/h på motorväg (minst 65 km/h), 80 km/h på övriga vägar och 50 km/h i tätort, om inte skyltar visar annat." },
        { q: "Får man köra hyrbil på grusvägar på Cypern?", a: "Nej. Hyresvillkoren tillåter bara asfalterade vägar och nämner Akamashalvön, Avakasravinen, Larabukten, Blå lagunen, Adonis Baths och grusvägarna vid Kap Greko." },
      ],
    },
    "north-cyprus": {
      name: "Hyrbil och Nordcypern",
      seoTitle: "Får man köra hyrbil till Nordcypern?",
      desc: "Får man köra en hyrbil från Republiken Cypern till Nordcypern? Vad hyresvillkoren säger, var du går över till fots och hur du besöker norra delen.",
      lead: "Bilar som hyrs i Republiken Cypern via Localrent får inte köras in i Nordcypern. Så här besöker du norra delen ändå.",
      body: `
<h2>Vad hyresvillkoren säger</h2>
<p>Localrents hyresvillkor för Cypern tillåter inte att bilen körs över till Nordcypern, och försäkringen gäller inte där. Kör du över ändå står du själv för hela bilens värde om något händer.</p>
<h2>Så besöker du norra delen</h2>
<p>I Nicosia parkerar du utanför murarna och går över vid övergången på Ledra Street till den norra delen av gamla stan; ta med pass eller id-kort. Till Kyrenia, Bellapais eller Famagusta kan du åka på en dagsutflykt eller ta taxi från norra sidan av övergången. Om du tänker stanna flera dagar i norr, hyr en separat bil där.</p>
<h2>Tillbaka i södra delen</h2>
<p>Hämta din hyrbil där du parkerade den. För varor som köpts i norr gäller begränsningar när du tar med dem tillbaka över linjen.</p>`,
      faq: [
        { q: "Får man köra hyrbil från Larnaca eller Pafos till Nordcypern?", a: "Inte med en bil som bokats via Localrent: hyresvillkoren förbjuder det, och försäkringen skulle inte täcka bilen där." },
        { q: "Hur kan man besöka Kyrenia eller Famagusta utan bil?", a: "Gå över till fots vid Ledra Street i Nicosia och ta taxi eller buss från norra sidan, eller åk med på en dagsutflykt med buss som korsar linjen." },
      ],
    },
  } as Record<string, { name: S; seoTitle: S; desc: S; lead: S; body: S; faq: QA[] }>,

  /** Methodology: how the car numbers are made. Facts only from scripts/rental/README.md and src/lib/rental.ts. */
  method: {
    name: "Så tas hyrbilssiffrorna fram",
    seoTitle: "Hyrbilsdata för Cypern: så räknar vi bilar och priser",
    desc: (m: Mt) => `Så tas hyrbilssiffrorna för Cypern fram: sökning hos Localrent den ${m.date} på ${m.n} orter och 2 flygplatser, vad andelarna betyder, vad som utelämnas.`,
    lead: (m: Mt) => `Alla bilsiffror på de här sidorna kommer från en sökning hos Localrent den ${m.date}: ${m.n} orter och 2 flygplatser, en hyra på ${m.days} dagar med start den ${m.pickup}. Så här räknar vi.`,
    /** HTML fragment. Keep the tags and links; translate the text. */
    body: (m: Mt) => `
<h2>Var siffrorna kommer ifrån</h2>
<p>Localrent listar bilar från lokala cypriotiska biluthyrare. Vi hämtar sökresultaten via Localrents officiella datakoppling, för de aktuella siffrorna den ${m.date}.</p>
<ul>
<li><strong>Orter.</strong> För var och en av de ${m.n} orterna (${m.towns}) gör vi en sökning på ${m.days} dagar med hämtning den ${m.pickup}, ungefär sex veckor efter datainsamlingen. Flygplatserna i Larnaca (LCA) och Pafos (PFO) söks separat, med hämtning på flygplatsen.</li>
<li><strong>Räkning.</strong> Vi räknar varje erbjudande som sökningen ger och, med sökningens egna filter, hur många av dem som inte kräver deposition, inte kräver kreditkort, har automatväxel, har fri avbokning eller leverans inom orten, och hur många som hör till varje bilklass.</li>
<li><strong>Billigaste bilarna.</strong> Bilkorten visar de billigaste erbjudandena på varje ort, ett kort per modell.</li>
<li><strong>Typiska priser, depositioner och bilarnas ålder.</strong> Sökningen kan räkna erbjudanden under ett visst pris, under en viss deposition eller från en viss årsmodell. Vi räknar i fasta steg (15, 20, 25 … 150 € per dag; depositioner från 0 till 2 000 €; årsmodeller från 2015) och tar fram priset på euron när, så medianen och den mittersta hälften av erbjudandena är exakta för varje ort och flygplats. För hela ön läser vi av dem från alla orters siffror tillsammans, mellan de två närmaste stegen. Samma sak gör vi för en vecka från den 15 augusti, och separat för automatväxlade och manuella bilar.</li>
<li><strong>Priser per månad.</strong> Tolv sökningar till per ort, var och en en hyra på ${m.days} dagar med start den 15:e i månaden. En månad visas med ett streck när färre än en fjärdedel av ortens vanliga antal erbjudanden kom tillbaka: datum långt fram öppnas av få företag, och deras lägsta pris är inte typiskt.</li>
</ul>
<h2>Siffror för hela ön</h2>
<p>Andelarna för hela Cypern räknar alla orters erbjudanden tillsammans (${m.offers} erbjudanden). Antalet bilar för ön är den största enskilda sökningen för en ort (${m.count}), inte summan: många företag levererar över hela ön, så samma bil dyker upp på flera orter.</p>
<h2>Vad varje andel betyder</h2>
<ul>
<li><strong>Utan deposition:</strong> företaget spärrar ingen deposition vid hämtningen. Du betalar ändå 15–20 % av priset online när du bokar.</li>
<li><strong>Utan kreditkort:</strong> företaget kräver inget kreditkort; erbjudandet visar hur en eventuell deposition kan betalas.</li>
<li><strong>Fri avbokning:</strong> erbjudandet är märkt med fri avbokning i sökningen; tidsfristen står i erbjudandet.</li>
<li><strong>Automat:</strong> automatisk växellåda.</li>
</ul>
<h2>Det här tar vi inte med</h2>
<p>Vi betygsätter eller recenserar inte företag och publicerar inga omdömen. Vi räknar inte ut något genomsnitt för depositionerna: några mycket stora belopp skulle snedvrida medelvärdet, så vi anger i stället vilket belopp hälften av bilarna håller sig inom. Åldersgränser och självrisk skiljer sig från bil till bil; varje erbjudande visar sina egna. Priserna ändras varje dag; sökrutan på varje sida visar dagens.</p>
<h2>Vem som betalar för webbplatsen</h2>
<p>Localrent betalar webbplatsen provision på bokningar som görs via sökningen på de här sidorna. Provisionen påverkar inte siffrorna, som kommer direkt från sökningen.</p>
<h2>Data</h2>
<p>Siffrorna för orterna finns också som tabell: <a href="${m.csv}">cyprus-car-rental.csv</a> (UTF-8, en rad per ort och flygplats, med typiska priser, depositioner och bilarnas ålder).</p>`,
    faq: (m: Mt) => [
      { q: "Hur aktuella är hyrbilssiffrorna?", a: `De kommer från en sökning hos Localrent den ${m.date}. Priserna ändras dagligen; sökrutan på varje sida visar dagens priser och bilar.` },
      { q: "Varför visar Cypern färre bilar än alla orter tillsammans?", a: `Varje ort är en egen sökning, och många företag levererar över hela ön, så samma bil dyker upp på flera orter. För Cypern visar vi den största sökningen för en ort (${m.count} bilar); andelarna räknar alla ${m.offers} erbjudanden från orterna tillsammans.` },
      { q: "Betygsätter eller recenserar ni biluthyrare?", a: "Nej. Vi publicerar bara siffror från sökningen och hyresvillkoren. Varje erbjudande visar företagets egna regler för deposition, försäkring och avbokning." },
    ],
  },
} satisfies RentDict;
