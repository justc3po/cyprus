// Golf, Swedish. Same keys and signatures as en.ts.
// As in ../waterparks/sv.ts and ../beaches/sv.ts: the reader is «du», Paphos is «Pafos», place names are never declined;
// prices as 36 €, clock times as kl. 11.30, lengths as 6 289 meter. The golf words are those of Swedish clubs:
// «greenfee», «starttid» for a tee time, «golfbil» for a buggy, «golfvagn»/«elvagn» for a trolley, «handicapintyg»,
// «klädkod», «hyrklubbor»/«hyrset», «bag», «golfshop» for a pro shop, «peggar» for tees, «greenlagare», «banvärd» for a
// marshal, «par 3-bana». A bay on a range is «utslagsplats», one hired by the hour «bås». Men and women are «herrar» and
// «damer», as on a scorecard. Club, hotel, designer and street names and Instagram handles stay in Latin script.
import type { GolfDict, QA, S } from "./en";

export const golfSv = {
  nav: "Golf",
  /** /golf/: the courses, places to play without a handicap, two tables, general questions */
  index: {
    h1: "Golf på Cypern",
    seoTitle: "Golf på Cypern: banor, greenfee och handicapregler",
    desc: "Golf på Cypern: sex 18-hålsbanor och fyra ställen där du kan spela utan handicap. Greenfee 2027, handicapgränser, klädkod, hyrklubbor och bokning.",
    lead: "Sex 18-hålsbanor, de flesta nära Pafos, och fyra ställen där du kan slå bollar utan vare sig handicap eller egna klubbor. För varje ställe: vad det kostar, vem som släpps ut på banan, vad du ska ha på dig och hur du bokar.",
    groups: { course: "18-hålsbanor", practice: "Utan handicap" },
    practiceP: "En driving range, en kort par 3-bana och två golfsimulatorer inomhus. Här frågar ingen efter intyg, och det är ett bra sätt att ta reda på om du gillar golf innan du betalar för en hel runda.",
    /** the card that leads to /golf/how-to-play/ */
    needH: "Det här behöver du för att spela",
    needP: "Kortversionen för en 18-hålsbana. I hela guiden finns också en packlista och en plan för den som aldrig har hållit i en klubba.",
    need: [
      "Ett handicap: på de strängaste banorna högst 28 för herrar och 36 för damer, med ett intyg att visa upp.",
      "En starttid som är bokad i förväg: online, via mejl eller per telefon.",
      "En tröja med krage, propra shorts eller långbyxor, golfskor med mjuka spikar (softspikes). Inget jeanstyg, inga fotbollskläder.",
      "Klubbor: alla banor hyr ut dem, för 10 till 60 € per runda.",
      "80 till 250 € för 18 hål på de stora banorna, 50 € på Vikla.",
    ],
    needCta: "Till hela guiden",
    tableH: "Golfbanorna i jämförelse",
    /** y: the year of the prices */
    tableNote: (y: S) => `Priserna är klubbarnas egna för en gäst och 18 hål (${y}), från den billigaste säsongen till den dyraste. Ett streck betyder att klubben inte publicerar uppgiften. Tryck på ett namn för att öppna dess sida.`,
    cols: { club: "Bana", fee: "18 hål", hcp: "Handicapgräns", cert: "Intyg", buggy: "Golfbil", clubs: "Hyrklubbor", place: "Var", par: "Par och längd" },
    table2H: "Här spelar du utan handicap",
    table2Note: "Inget av de här ställena kräver handicapintyg. Priset är det lägsta vi hittade, med vad du får för det.",
    cols2: { club: "Ställe", what: "Vad det är", from: "Pris från", clubs: "Klubbor", place: "Var" },
    howH: "Så görs de här sidorna",
    how: [
      "Vi har inte spelat på de här banorna för portalens räkning, och vi betygsätter dem inte. Varje sida samlar klubbens egna regler och prislistor, turistministeriets golfbroschyr och daterade prislistor från golfresebyråer. Alla källor listas längst ner på sidan.",
      "När källorna säger olika saker, till exempel om handicapgränsen på Secret Valley, återger sidan båda uppgifterna och råder dig att fråga klubben.",
      "Listan omfattar de områden som Republiken Cypern kontrollerar. Golfresebyråer säljer samma rundor billigare än klubbarnas egna priser, så det lönar sig att jämföra innan du bokar.",
      "Bilderna ligger kvar på Instagram. Inläggen visas på sidan först när du trycker på ”Se inlägg på Instagram”; fram till dess laddar sidan ingenting från Instagram.",
    ],
    faqH: "Golf på Cypern: frågor",
    faq: [
      { q: "Hur många golfbanor finns det på Cypern?", a: "Sex 18-hålsbanor i de områden som republiken kontrollerar: Aphrodite Hills, Eléa, Minthis och Secret Valley nära Pafos, Limassol Greens i Limassol och den mindre Vikla i kullarna ovanför Limassol. Dessutom finns en par 3-bana med 9 hål, Marios Golf Park i Chlorakas." },
      { q: "Vad kostar en golfrunda?", a: "År 2027 betalar en gäst 80 till 120 € på Secret Valley, 105 till 160 € på Minthis, 130 till 160 € på Eléa, 115 till 185 € på Limassol Greens och 148 till 250 € på Aphrodite Hills. På de två sista ingår en plats i golfbil. Vikla tog 50 € år 2026." },
      { q: "Kan jag spela golf på Cypern utan handicap?", a: "På Vikla, ja, när som helst. På Minthis kan den som saknar intyg boka från kl. 11.30. De andra banorna har en handicapgräns, oftast mellan 28 och 45. På ranger, på akademibanan på Aphrodite Hills, på Marios Golf Park och i simulatorerna är alla välkomna." },
      { q: "När är det bäst att spela golf på Cypern?", a: "Banorna har öppet året runt. Mars till maj och oktober till november är skönast och dyrast. December till mitten av februari är milt och billigare: till exempel 80 € i stället för 120 € på Secret Valley. I juli och augusti bokar du helst den tidigaste starttiden eller kvällspriset." },
      { q: "Finns det golf nära Ayia Napa eller Protaras?", a: "Nej, det finns ingen bana som är öppen för gäster på östra delen av ön. Närmast ligger en inomhussimulator i Aradippou, intill Larnaca. De närmaste 18-hålsbanorna som är öppna för gäster är Vikla och Limassol Greens i Limassoldistriktet." },
      { q: "Får besökare spela på de brittiska baserna?", a: "Joint Services Golf Club Dhekelia ligger inne på basen och är inte öppen för allmänheten. Det finns också en bana i Happy Valley vid Episkopi. Vi hittade inga aktuella regler för besökare, så fråga klubben innan du åker dit." },
    ] as QA[],
  },
  /** /golf/how-to-play/ */
  guide: {
    crumb: "Vad du behöver",
    h1: "Det här behöver du för att spela golf på Cypern",
    seoTitle: "Spela golf på Cypern: handicap, klädkod och bokning",
    desc: "Det här behöver du för golf på Cypern: handicapintyg, starttid, klädkod, klubbor och golfbil, priser och avbokning. Med en plan för rena nybörjare.",
    lead: "För att spela 18 hål behöver du ett handicap, en bokad starttid, rätt kläder och klubbor, egna eller hyrda. Har du aldrig spelat behöver du inget av det: börja på en driving range eller med en lektion. Här är varje steg, med reglerna på Cyperns klubbar.",
    steps: [
      { h: "1. Kontrollera ditt handicap", p: [
        "Handicap är ett tal som visar hur bra du spelar: ju lägre, desto bättre. Klubbarna använder det för att spelet ska flyta på. Den vanliga gränsen på Cypern är 28 för herrar och 36 för damer på Aphrodite Hills och Eléa, 36 för alla på Minthis och 36 för herrar och 45 för damer på Limassol Greens. Vikla har ingen gräns. För Secret Valley säger källorna olika, så fråga klubben.",
        "Ta med bevis: ett intyg från din hemmaklubb eller ditt golfförbund, på papper eller i förbundets app. Minthis kräver ett aktuellt intyg av alla som spelar före kl. 11.30. På Aphrodite Hills och Eléa är det en rekommendation och inget krav, men personalen på banan kan flytta en långsam grupp till främre tee eller be den gå av banan utan återbetalning.",
      ] },
      { h: "2. Boka en starttid", p: [
        "Du kan inte bara gå ut på en bana, utan bokar ett klockslag då du börjar: en starttid, på engelska tee time. En grupp på högst fyra spelare går ut var 9:e minut, och är ni två kan ni få spela med ett annat par. Boka på klubbens webbplats, via mejl eller per telefon. På våren och i oktober och november behöver du vara ute i god tid, annars räcker det med några dagar.",
        "Ha alla spelares namn och handicap till hands, och bestäm vad du vill hyra: klubbor, golfbil eller golfvagn. Reservera hyrklubbor och golfbil samtidigt som starttiden, för antalet är begränsat.",
      ] },
      { h: "3. Klä dig rätt", p: [
        "Alla stora banor har en klädkod och kan neka dig att spela. Ha en tröja med krage och ärmar; damer får spela i ärmlöst om tröjan har krage. Shorts, byxor och kjolar ska vara propra och välskurna, och shortsen ungefär knälånga. Jeanstyg, träningsoveraller, fotbollströjor, strandkläder och sandaler är inte tillåtna.",
        "Ha golfskor med mjuka spikar eller utan spikar. Metallspikar är förbjudna. Minthis godtar också rena sneakers, men det gör inte Eléa. På en driving range eller en lektion går det oftast bra med vanliga bekväma kläder och sneakers.",
      ] },
      { h: "4. Klubbor, bollar och golfbil", p: [
        "Varje spelare behöver en egen bag med klubbor: på Aphrodite Hills, Minthis och Limassol Greens får man inte dela på ett set. Ett hyrset kostar 40 till 60 € per runda på de stora banorna och 10 € på Vikla. Köp bollar och peggar i golfshopen, och ta fler än du tror att du behöver.",
        "En plats i golfbil, buggy på prislistorna, ingår i priset på Aphrodite Hills, där golfbil är obligatorisk, och på Limassol Greens. På andra banor kostar en golfbil för två ungefär 45 till 50 €, på Vikla 30 €, och där får du gå med golfvagn för 5 till 20 €. Den som kör måste ha fyllt 18; Minthis kräver också körkort.",
      ] },
      { h: "5. Räkna ut vad det kostar", p: [
        "Avgiften för en runda kallas greenfee. Den beror på säsongen: mars till maj och mitten av september till november är dyrt, vinter och sommar är billigare. År 2027 tar de stora banorna 80 till 250 € för 18 hål.",
        "Vill du betala mindre kan du spela nio hål eller starta sent till så kallat twilightpris, ofta från kl. 14. Juniorer betalar mellan ungefär 30 % och två tredjedelar av vuxenpriset. En del klubbar tar hela betalningen i förskott: på Minthis ska den vara gjord 14 dagar före rundan.",
      ] },
      { h: "6. Läs avbokningsvillkoren", p: [
        "De skiljer sig mycket. Eléa betalar tillbaka fram till 4 dagar före rundan. Minthis vill ha 14 dagar, eller 48 timmar om du bokade mindre än två veckor i förväg. Aphrodite Hills och Limassol Greens vill ha 30 dagar, 7 dagar om du bokade inom en månad före rundan och 24 timmar om du bokade inom en vecka. Dyker du inte upp får du räkna med att betala allt.",
        "Är banan stängd på grund av vädret ger klubbarna oftast ett tillgodokvitto på en ny runda i stället för pengar.",
      ] },
      { h: "7. På speldagen", p: [
        "Kom 45 till 60 minuter i förväg: checka in i golfshopen, hämta klubborna och slå några bollar på rangen. En runda tar ungefär fyra och en halv timme. Ta med vatten, keps eller hatt och solkräm även på våren.",
        "Håll jämna steg med gruppen framför, kratta sanden efter ett bunkerslag och laga märkena som din boll gör på green. Barn spelar med en vuxen: under 12 år på Aphrodite Hills och Limassol Greens, under 15 på Eléa och under 16 på Minthis.",
      ] },
    ],
    packH: "Det här tar du med dig",
    pack: [
      "Handicapintyg, på papper eller i golfförbundets app",
      "Bokningsbekräftelse",
      "Tröja med krage, propra shorts eller långbyxor",
      "Golfskor med mjuka spikar eller utan spikar",
      "Klubbor i egen bag, eller ett hyrset som du har reserverat",
      "Bollar, peggar, golfhandske och greenlagare",
      "Vatten, keps eller hatt, solglasögon och solkräm",
      "Körkort, om du vill ha golfbil på Minthis",
    ],
    firstH: "Aldrig spelat? Börja här",
    firstP: "Till första försöket behöver du varken handicap, klubbor eller särskilda kläder. En enkel ordning som fungerar:",
    /** the numbered plan for beginners; `to`: slug of the page the step links to */
    first: [
      { t: "Slå en hink bollar", p: "På rangen hos Limassol Greens lånar du klubbor gratis och betalar bara för bollarna. På The Range i Peyia hyr du ett bås per timme och kan dela det på upp till sex personer.", to: "limassol-greens" },
      { t: "Ta en lektion", p: "Klubbarna har lektioner för rena nybörjare, på engelska, på Vikla även på ryska. Vikla tar 30 € i timmen för en vuxen, Eléa från 80 €, Minthis 85 € för 45 minuter.", to: "vikla-golf" },
      { t: "Spela en kort bana", p: "Akademibanan med sex hål på Aphrodite Hills och de nio korta hålen på Marios Golf Park är gjorda för just detta. Du behöver inget handicap.", to: "marios-golf-park" },
      { t: "Gå ut på en 18-hålsbana", p: "Vikla tar emot spelare på alla nivåer. På Minthis kan du boka utan intyg från kl. 11.30, men du måste hålla tempot. Fråga din tränare om du är redo.", to: "minthis-golf-club" },
    ],
    termsH: "Golforden på prislistan",
    terms: [
      { t: "Greenfee", d: "priset på en runda för en gäst" },
      { t: "Starttid (tee time)", d: "klockslaget då din grupp startar" },
      { t: "Twilight", d: "en billigare sen start; du spelar tills det blir mörkt" },
      { t: "Golfbil (buggy)", d: "en elbil för två spelare och två bagar" },
      { t: "Golfvagn (trolley)", d: "en liten vagn för en bag, som du drar eller som går på el" },
      { t: "Par", d: "hur många slag en bra spelare behöver på ett hål eller på hela banan" },
      { t: "Driving range", d: "ett fält där du övar långa slag och betalar för bollarna" },
      { t: "Golfshop (pro shop)", d: "klubbens butik och reception, där du checkar in" },
    ],
    faqH: "Inför första rundan: frågor",
    faq: [
      { q: "Behöver jag ett handicapintyg på Cypern?", a: "Ta med ett om du har det. Minthis kräver det före kl. 11.30, Aphrodite Hills och Eléa rekommenderar det, Limassol Greens har gränsen 36 för herrar och 45 för damer, och Vikla frågar inte efter det." },
      { q: "Kan en ren nybörjare spela en 18-hålsbana?", a: "Utan villkor bara på Vikla. De andra klubbarna ber nybörjare att börja med en lektion, en driving range eller en kort bana, så att ingen behöver vänta bakom dem." },
      { q: "Vad händer om jag kommer i jeans eller T-shirt?", a: "Du kanske inte släpps ut på banan. Golfshoparna säljer tröjor och shorts, men det är billigare att packa en pikétröja och ett par enkla shorts." },
      { q: "Måste jag ta med egna klubbor?", a: "Nej. Alla banor hyr ut set. Säg till när du bokar om du behöver herr-, dam- eller juniorklubbor, för höger- eller vänsterhänta." },
      { q: "Kan jag gå i stället för att ta golfbil?", a: "På Eléa, Minthis, Secret Valley och Vikla, ja. På Aphrodite Hills är golfbil obligatorisk, och en plats i den ingår redan i priset." },
    ] as QA[],
    checked: (d: S) => `Regler och priser kontrollerade ${d}. Klubbarna ändrar dem varje säsong, så läs villkoren i din bokning.`,
    note: "Varje klubbs egna regler finns på dess sida.",
    cta: "Alla golfbanor",
  },
  /** home page tile and block */
  portal: {
    /** n: number of places in the section */
    d: (n: S) => `${n} ställen att spela på, från mästerskapsbanor till en simulator: priser, handicapgränser och vad du ska ta med.`,
    k: "Golf",
    h: "Fairways ovanför havet",
    s: (_n: S) => "ställen att spela golf på",
    p: (v: { n: S; courses: S }) => `${v.courses} banor med 18 hål, en driving range, en par 3-bana och två simulatorer: greenfee för 2027, handicapgränser, klädkod och hur du bokar.`,
    cta: "Alla golfbanor",
    alt: "Solljus över en bunker och olivträd på golfbanan Aphrodite Hills",
  },
  ui: {
    factsH: "I korthet",
    /** heading of the checklist on a club's page */
    needH: "Det här behöver du för att spela här",
    /** row labels of that checklist */
    need: { handicap: "Handicap", book: "Bokning", price: "Pris", wear: "Klädsel", clubs: "Klubbor och golfbil", age: "Barn", cancel: "Avbokning" } as Record<S, S>,
    guideLink: "Det här behöver du för att spela golf på Cypern: hela guiden",
    since: "Sedan",
    place: "Var",
    address: "Adress",
    kind: "Typ",
    price: "Pris",
    hours: "Öppettider",
    par: "Par och längd",
    designer: "Banarkitekt",
    extras: "Vad som finns",
    map: "Öppna i Google Maps",
    website: "Webbplats",
    booking: "Boka starttid",
    phone: "Telefon",
    checked: (d: S) => `Kontrollerat ${d}. Priser och regler ändras varje säsong: titta på klubbens webbplats eller ring innan du åker dit.`,
    photosH: (n: S) => `${n} på Instagram`,
    own: "Klubbens inlägg",
    guest: "En besökares inlägg",
    load: "Se inlägg på Instagram",
    frame: (by: S) => `Instagraminlägg av @${by}`,
    faqH: (n: S) => `${n}: frågor`,
    sourcesH: "Källor",
    sourcesNote: "Vi har inte spelat här själva. Sidan bygger på källorna nedan, återgivna med våra egna ord.",
    kindSrc: {
      own: "klubbens egen webbplats eller sidor", official: "officiell källa", map: "karta", site: "webbplats", instagram: "Instagraminlägg",
      review: "recension", guide: "reseguide", listing: "prislista eller katalogpost", news: "nyhetsartikel",
    } as Record<S, S>,
    feature: {
      range: "Driving range", lessons: "Lektioner", "academy-course": "Kort övningsbana", simulator: "Simulator", floodlit: "Hål med belysning", food: "Mat", "mini-golf": "Minigolf",
    } as Record<S, S>,
    /** m: par, l: length in metres */
    parLen: (m: S, l: S) => `Par ${m}, ${l} m`,
    /** men / women */
    hcp: (m: S, w: S) => `${m} herrar, ${w} damer`,
    hcpOpen: "Ingen gräns",
    hcpAsk: "Fråga klubben",
    cert: { required: "Krävs", bring: "Rekommenderas", no: "Behövs inte" } as Record<S, S>,
    included: "Ingår",
    /** chips on the cards; p: price or price range */
    feeChip: (p: S) => `18 hål ${p}`,
    hcpChip: (m: S, w: S) => `Handicap upp till ${m} / ${w}`,
    noHcpChip: "Inget handicap krävs",
    buggyChip: "Golfbil ingår",
    clubsChip: "Klubbor ingår",
    /** what the lowest price of a practice place buys; p: the price */
    unit: { bay: (p: S) => `${p} per bås och timme`, room: (p: S) => `${p} per rum och timme`, nine: (p: S) => `${p} för 9 hål` } as Record<S, (p: S) => S>,
    moreH: "Mer golf på Cypern",
    weatherLink: (n: S) => `Vädret i ${n} månad för månad`,
    rentLink: (n: S) => `Hyrbil i ${n}`,
  },
} satisfies GolfDict;
