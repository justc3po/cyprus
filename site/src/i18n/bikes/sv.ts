// Motorbike, scooter and quad rental, Swedish. Same keys and signatures as en.ts.
// A motor scooter is "scooter" (not "skoter", which is a snowmobile); a quad is "fyrhjuling".
// Company names, Instagram handles and street names stay in Latin script.
import type { BikesDict, S } from "./en";

export const bikesSv = {
  nav: "MC & fyrhjulingar",
  /** /bike-and-quad-rental/: towns, a pointer to the rules page and how the pages are made */
  index: {
    h1: "Hyr motorcykel och fyrhjuling på Cypern",
    seoTitle: "Hyr scooter, motorcykel och fyrhjuling på Cypern, per ort",
    desc: "Hyra scooter, motorcykel, fyrhjuling eller buggy på Cypern, ort för ort: priser, depositioner, vilket körkort varje firma kräver och reglerna.",
    lead: "En sida per uthyrningsfirma, ordnade efter ort: vad den hyr ut, priser och depositioner så som den publicerar dem, vilket körkort den kräver och om den har öppet på vintern. Reglerna för förare finns på en egen sida.",
    listH: "Uthyrningsfirmor",
    townsH: "Orter",
    count: (n: S) => `Firmor: ${n}`,
    rulesCta: "Körkort, hjälm och var fyrhjulingar får köra: reglerna",
    howH: "Så görs de här sidorna",
    how: [
      "Vi har inte hyrt något av de här firmorna för portalens räkning, och vi betygsätter dem inte. Varje sida samlar det firman publicerar om sig själv, det som kunder har lagt upp och publicerade recensioner, och alla källor listas längst ner på sidan.",
      "Priserna ändras med säsongen. Varje pris på de här sidorna har datum och källa; kontrollera firmans egen webbplats innan du bokar.",
      "Bilderna ligger kvar på Instagram. Inläggen visas på sidan först när du trycker på ”Se inlägg på Instagram”; fram till dess laddar sidan ingenting från Instagram.",
    ],
  },
  rules: {
    crumb: "Regler",
    statsH: "I siffror",
    faqH: "Regler: frågor",
    checked: (d: S) => `Kontrollerat ${d}.`,
    note: "Det här är en sammanfattning av vad lagen, myndigheterna och försäkringsbolagen säger, inte juridisk rådgivning. Reglerna ändras: kontrollera källorna innan du kör.",
  },
  ui: {
    factsH: "I korthet",
    since: "Sedan",
    vehicles: "Hyr ut",
    prices: "Priser",
    licence: "Körkort",
    season: "Öppet",
    address: "Adress",
    map: "Öppna i Google Maps",
    website: "Webbplats",
    phone: "Telefon",
    checked: (d: S) => `Kontrollerat ${d}. Priser och öppettider ändras: titta på firmans webbplats eller Instagram innan du går dit.`,
    checkedNoIg: (d: S) => `Kontrollerat ${d}. Priser och öppettider ändras: ring firman innan du går dit.`,
    photosH: (n: S) => `${n} på Instagram`,
    own: "Firmans inlägg",
    guest: "En kunds inlägg",
    load: "Se inlägg på Instagram",
    frame: (by: S) => `Instagraminlägg av @${by}`,
    faqH: (n: S) => `${n}: frågor`,
    sourcesH: "Källor",
    notesH: "Bra att veta",
    sourcesNote: "Vi har inte hyrt något här själva. Sidan bygger på källorna nedan, återgivna med våra egna ord.",
    kind: {
      own: "firmans Instagram eller Facebook", site: "firmans webbplats", instagram: "en kunds Instagraminlägg", review: "recension",
      guide: "reseguide", listing: "katalogpost", news: "nyhetsartikel", law: "lag", authority: "myndighetssida", insurer: "försäkringsbolag", stats: "statistik",
    } as Record<S, S>,
    veh: { scooter: "Scootrar", motorbike: "Motorcyklar", quad: "Fyrhjulingar", buggy: "Buggyar", "e-bike": "Elcyklar", bicycle: "Cyklar" } as Record<S, S>,
    weatherLink: (n: S) => `Vädret i ${n} månad för månad`,
    rentLink: (n: S) => `Hyrbil i ${n}`,
    foodLink: (n: S) => `Restauranger i ${n}`,
    rulesLink: "Regler för MC- och fyrhjulingsförare på Cypern: körkort, hjälm, fyrhjulingar",
    allYear: "Öppet året runt",
    seasonal: "Stängt på vintern",
  },
} satisfies BikesDict;
