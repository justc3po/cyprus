// Restaurants section, Swedish. Same keys and signatures as en.ts.
import type { FoodDict, RestaurantText, S } from "./en";

export const foodSv = {
  nav: "Restauranger",
  /** /restaurants/: the section's front page (towns); `how` is also shown on every town hub */
  index: {
    h1: "Restauranger på Cypern",
    seoTitle: "Restauranger på Cypern: tavernor, meze och fisk per ort",
    desc: "Restauranger på Cypern ort för ort: Ayia Napa, Pafos, Limassol, Larnaca, Latchi, Nicosia och Troodosbyarna. Vad man beställer, vinteröppet, Instagrambilder.",
    lead: "En sida per restaurang, ordnade efter ort: hur länge stället har funnits, vad folk beställer, om det har öppet på vintern, och bilder från dess Instagram och från gäster.",
    listH: "Restauranger",
    townsH: "Orter",
    count: (n: S) => `Restauranger: ${n}`,
    howH: "Så görs de här sidorna",
    how: [
      "Vi har inte ätit på de här ställena för portalens räkning, och vi betygsätter dem inte. Varje sida samlar det restaurangen säger om sig själv, det som gäster och matbloggare har lagt upp och publicerade recensioner, och alla källor listas längst ned på sidan.",
      "Bilderna ligger kvar på Instagram. Inläggen visas på sidan först när du trycker på ”Visa bilderna”; fram till dess laddar sidan ingenting från Instagram.",
      "Många ställen vid havet stänger över vintern. Det anger vi på varje sida, tillsammans med datumet då vi senast kontrollerade.",
    ],
  },
  top: {
    label: "Topp 10",
    note: (d: S) => `Upp till tio restauranger per ort: de högsta betygen på Google Maps den ${d} bland ställen som har Instagrambilder här på sajten.`,
    fact: (d: S) => `efter betyg på Google Maps, ${d}`,
    how: (d: S, n: S) => `Märket ”Topp 10” går till upp till tio restauranger per ort. Vi utgår från ställen som har Instagrambilder på sin sida och minst ${n} recensioner på Google Maps, och väljer dem som hade högst betyg där den ${d}. Betygen kommer från användarna av Google Maps, inte från oss, och de ändras med tiden.`,
  },
  ui: {
    factsH: "I korthet",
    since: "Sedan",
    cuisine: "Mat",
    season: "Öppet",
    address: "Adress",
    map: "Öppna i Google Maps",
    website: "Webbplats",
    phone: "Telefon",
    checked: (d: S) => `Kontrollerat ${d}. Öppettiderna ändras: titta på restaurangens Instagram innan du går dit.`,
    /** the same, for a place without Instagram */
    checkedNoIg: (d: S) => `Kontrollerat ${d}. Öppettiderna ändras: ring restaurangen innan du går dit.`,
    photosH: (n: S) => `${n} på Instagram`,
    own: "Restaurangens inlägg",
    guest: "En gästs inlägg",
    load: "Visa bilderna",
    frame: (by: S) => `Instagraminlägg av @${by}`,
    faqH: (n: S) => `${n}: frågor`,
    sourcesH: "Källor",
    sourcesNote: "Vi har inte ätit här själva. Sidan bygger på källorna nedan, återgivna med våra egna ord.",
    kind: { own: "restaurangens Instagram", site: "restaurangens webbplats", instagram: "en gästs Instagraminlägg", review: "restaurangrecension", guide: "restaurangguide", listing: "katalogpost" } as Record<S, S>,
    weatherLink: (n: S) => `Vädret i ${n} månad för månad`,
    rentLink: (n: S) => `Hyrbil i ${n}`,
    allYear: "Öppet året runt",
    seasonal: "Stängt på vintern",
  },
  /** HTML fragment added to the privacy page. */
  privacy: `<h2>Instagraminlägg</h2>
<p>Ingenting laddas från Instagram förrän du trycker på ”Visa bilderna”. Då laddas inläggen från Instagrams servrar i ramar: Instagram (Meta Platforms) ser din IP-adress och kan lagra cookies i din webbläsare enligt sin egen integritetspolicy. Länkar till Instagram öppnar inlägget på Instagrams webbplats.</p>`,
} satisfies FoodDict;
