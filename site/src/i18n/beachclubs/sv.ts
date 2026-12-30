// Beach clubs, Swedish. Same keys and signatures as en.ts.
// A beach club is «strandklubb» (as in ../places/sv.ts), a beach bar «strandbar», a sunbed «solstol» (as in
// ../beaches/sv.ts), a daybed «dagbädd», a DJ «dj» (flera «dj:ar»). As in ../sv.ts, Paphos is «Pafos» and the reader is
// «du»; clock times as 10.00, prices as 3,50 €. Club, hotel and street names and Instagram handles stay in Latin script.
import type { ClubsDict, QA, S } from "./en";

const one = (s: S) => Number(s.replace(/\D/g, "")) === 1;

export const clubsSv = {
  nav: "Strandklubbar",
  /** /beach-clubs/: every club by area, one table, how the pages are made, general questions */
  index: {
    h1: "Strandklubbar på Cypern",
    seoTitle: "Strandklubbar på Cypern: solstolspriser, pooler och dj:ar",
    desc: "Strandklubbar och strandbarer på Cypern med egna solstolar, område för område: vad en solstol kostar, pool, musik, mat, bokning och vilka som har vinteröppet.",
    lead: "En sida per strandklubb eller strandbar som har egna solstolar och tar emot gäster utifrån, från Nissi Bay till Latchi. Vad en solstol kostar och vad som ingår, om det finns pool eller dj, hur du bokar och när säsongen tar slut, med datum på varje pris.",
    areasH: "Områden",
    marksH: "Märkning",
    listH: "Strandklubbar",
    count: (n: S) => `Strandklubbar: ${n}`,
    tableH: "Alla strandklubbar i jämförelse",
    /** n: number of clubs in the table */
    tableNote: (n: S) => `Strandklubbar och strandbarer i tabellen: ${n}. Solstolar: det senaste priset vi hittade, vad du får för det och vilket år det gäller; ett streck betyder att vi inte hittade något pris. Tryck på ett namn för att öppna dess sida.`,
    cols: { club: "Strandklubb", place: "Var", kind: "Typ", beds: "Solstolar", extras: "Vad som finns", booking: "Bokning", season: "Säsong" },
    howH: "Så görs de här sidorna",
    how: [
      "Vi har inte besökt de här ställena för portalens räkning, och vi betygsätter dem inte. Varje sida samlar det klubben publicerar om sig själv, lokalpressen och daterade gästomdömen, och alla källor listas längst ner på sidan.",
      "För att komma med ska ett ställe ha egna solstolar, ta emot gäster som inte bor på hotellet och ha visat livstecken under säsongen 2026. Hotell som säljer en dag vid poolen finns i avdelningen om dagspass på hotell.",
      "Priserna ändras varje säsong och skiljer sig ofta mellan vardagar och helger. För ungefär en tredjedel av klubbarna hittade vi inget pris alls; då säger vi det i stället för att gissa. Ring eller skicka ett meddelande innan du åker, särskilt i juli och augusti.",
      "Bilderna ligger kvar på Instagram. Inläggen visas på sidan först när du trycker på ”Se inlägg på Instagram”; fram till dess laddar sidan ingenting från Instagram.",
    ],
    faqH: "Strandklubbar på Cypern: frågor",
    faq: [
      { q: "Vad kostar en dag på en strandklubb på Cypern?", a: "Det varierar mycket. År 2026 kostade en solstol eller ett par solstolar 3,50–10 € på enkla strandbarer, 20–30 € per person på en klubb med full service som Antasia i Pafos, 50–70 € för två på Riva Beachouse i Ayia Napa och 50 € per person på Nammos i Limassol. Mat och dryck tillkommer nästan överallt." },
      { q: "Måste jag boka solstol i förväg?", a: "På klubbarna i Ayia Napa och Limassol är det klokt i juli och augusti och på helger hela sommaren. Flera tar emot bokningar online och vill ha en handpenning eller full betalning. På mindre strandbarer räcker det oftast att bara dyka upp." },
      { q: "Finns det gratis solstolar på Cypern?", a: "På en del strandbarer använder gäster som beställer mat eller dryck solstolarna gratis, till exempel på de två i Argaka nära Polis. På allmänna stränder får du alltid lägga ut din egen handduk gratis, och för kommunens solstolar finns officiella maxpriser." },
      { q: "Vilka strandklubbar har öppet på vintern?", a: "De flesta stänger från november till mars eller april. Flera i Larnaca och Limassol har öppet året runt som restauranger, ibland med några solstolar framme varma dagar. Tabellen visar vad varje klubb säger om sin säsong." },
      { q: "Kan jag ta med barn?", a: "Oftast ja, och flera klubbar har en lekplats eller grunt vatten framför. Några reserverar en pool eller ett barområde för vuxna, och festdagar med dj:ar är högljudda, så titta på klubbens sida och på vad som händer den dagen." },
    ] as QA[],
  },
  /** home page tile and block */
  portal: {
    /** n: number of clubs */
    d: (n: S) => `Strandklubbar och strandbarer: ${n}. Priser på solstolar, pooler, musik och säsong.`,
    k: "Strandklubbar",
    h: "Välj din plats vid havet",
    s: (n: S) => (one(n) ? "strandklubb med egen sida" : "strandklubbar med egen sida"),
    p: (v: { n: S; areas: S }) => `Strandklubbar och strandbarer i ${v.areas} ${one(v.areas) ? "område" : "områden"}, sammanlagt ${v.n}: vad en solstol kostar och vad som ingår, var det finns pool eller dj, hur du bokar och vilka som har öppet på vintern.`,
    cta: "Alla strandklubbar",
    alt: "Halmtäckta parasoll, solstolar och palmer vid havet nära Pafos",
  },
  ui: {
    factsH: "I korthet",
    since: "Sedan",
    place: "Strand",
    address: "Adress",
    kind: "Typ",
    hotel: "Hotell",
    beds: "Solstolar",
    booking: "Bokning",
    hours: "Öppettider",
    season: "Säsong",
    minAge: "Ålder",
    /** n: minimum age */
    minAgeV: (n: S) => `Från ${n} år`,
    map: "Öppna i Google Maps",
    website: "Webbplats",
    phone: "Telefon",
    checked: (d: S) => `Kontrollerat ${d}. Öppettider och priser ändras: titta på klubbens webbplats eller Instagram, eller ring, innan du åker dit.`,
    checkedNoIg: (d: S) => `Kontrollerat ${d}. Öppettider och priser ändras: ring klubben innan du åker dit.`,
    photosH: (n: S) => `${n} på Instagram`,
    own: "Klubbens inlägg",
    guest: "En besökares inlägg",
    load: "Se inlägg på Instagram",
    frame: (by: S) => `Instagraminlägg av @${by}`,
    faqH: (n: S) => `${n}: frågor`,
    sourcesH: "Källor",
    sourcesNote: "Vi har inte varit här själva. Sidan bygger på källorna nedan, återgivna med våra egna ord.",
    kindSrc: {
      own: "klubbens egen webbplats eller sidor", official: "officiell källa", map: "karta", site: "webbplats", instagram: "Instagraminlägg",
      review: "recension", guide: "reseguide", listing: "katalogpost", news: "nyhetsartikel",
    } as Record<S, S>,
    /** short labels for the table and the cards */
    kinds: { "beach-club": "Strandklubb", "beach-bar": "Strandbar" } as Record<S, S>,
    feature: { cabanas: "Cabanas", pool: "Pool", dj: "Dj:ar", events: "Evenemang", watersports: "Vattensporter", kids: "För barn", parking: "Parkering" } as Record<S, S>,
    /** what a published price buys; p: the price ("€30" or "€50 – €70") */
    per: {
      bed: (p: S) => `${p} per solstol`, two: (p: S) => `${p} för två`, set: (p: S) => `${p} per set`,
      person: (p: S) => `${p} per person`, group: (p: S) => `${p} för 2–4 personer`,
    },
    bedFree: "Gratis för gäster som beställer",
    /** chip on a card; p: the price with its unit */
    bedChip: (p: S) => `Solstolar: ${p}`,
    bookings: { required: "Krävs", advised: "Rekommenderas", "walk-in": "Utan bokning", unknown: "Fråga i förväg" } as Record<S, S>,
    allYear: "Öppet året runt",
    seasonal: "Stängt på vintern",
    weatherLink: (n: S) => `Vädret i ${n} månad för månad`,
    rentLink: (n: S) => `Hyrbil i ${n}`,
    /** link from a club's page to our page about the beach it stands on; n: beach name */
    beachLink: (n: S) => `Stranden: ${n}`,
    /** link to our restaurant page of the same place; n: its name */
    foodPageLink: (n: S) => `${n} som restaurang`,
    /** link from our restaurant page to the club page of the same place; n: its name */
    clubPageLink: (n: S) => `${n}: solstolar och strandklubb`,
  },
} satisfies ClubsDict;
