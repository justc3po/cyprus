// Rooftop bars, Romanian: keys and signatures as in en.ts.
// As in ../diving/ro.ts and ../beachclubs/ro.ts: the reader is «tu», place names are never declined («în Paphos», «la
// Capul Greco»), a cabana is «baldachin», «day pass» stays. A rooftop bar is «bar pe acoperiș», shisha «narghilea», dress
// code «ținută». Numbers take «de» through nr(); `count` puts the number after a colon, so that it also works for 1.
import type { RoofDict, S } from "./en";

/** Romanian puts "de" between a number and its noun when the last two digits are 00 or 20–99: "17 baruri", "24 de baruri". */
const nr = (s: S, one: S, many: S) => {
  const n = Number(s.replace(/\D/g, "")), r = n % 100;
  return n === 1 ? `${s} ${one}` : `${s}${n !== 0 && (r === 0 || r >= 20) ? " de" : ""} ${many}`;
};
const bars = (n: S) => nr(n, "bar pe acoperiș", "baruri pe acoperiș");

export const rooftopsRo = {
  nav: "Baruri cu vedere",
  index: {
    h1: "Baruri pe acoperiș și baruri cu vedere în Cipru",
    seoTitle: "Baruri pe acoperiș și baruri cu vedere în Cipru",
    desc: (n: S) => `Baruri cu vedere în Cipru (${n}), aproape toate pe acoperiș, din Nicosia și Limassol până în Ayia Napa și Paphos: ore, mâncare, ținută, care sunt deschise iarna.`,
    lead: (n: S) => `Un pahar, apusul, iar jos orașul, marea sau dealurile. Aici găsești baruri cu vedere, ${n} la număr, aproape toate pe un acoperiș. Pentru fiecare: la ce înălțime e, când se deschide, ce se mănâncă, cum te îmbraci și dacă e deschis iarna.`,
    pickH: "Ce bar ți se potrivește",
    picks: [
      { t: "Cele mai înalte", p: "Sky Bar din Larnaca e la etajul 16, iar Ethers din Limassol la etajul 13.", to: ["sky-bar-radisson-larnaca", "ethers-nyx-limassol"] },
      { t: "Iarna", p: "Șase baruri sunt deschise și iarna: două în Larnaca, câte unul în Limassol, Ayia Napa și Peyia și unul pe dealurile de deasupra orașului Paphos.", to: ["memories", "sky-bar-radisson-larnaca", "ethers-nyx-limassol", "glasshouse", "neos-roof-garden", "bar-m-minthis"] },
      { t: "Cu piscină", p: "În Ayia Napa poți petrece ziua la piscina de pe acoperiș și poți rămâne și seara.", to: ["napa-view-sky-lounge", "ethers-nyx-limassol"] },
      { t: "Sushi cu priveliște", p: "Bucătării japoneze și asiatice pe acoperișurile din Nicosia și Protaras.", to: ["seline", "7-skies", "hippocampus"] },
      { t: "Ceva neobișnuit", p: "La REVO, în Protaras, podeaua se rotește încet, așa că priveliștea se schimbă cât stai la masă.", to: ["revo"] },
      { t: "Priveliște fără acoperiș", p: "BAR-M din resortul Minthis dă spre dealurile de deasupra orașului Paphos. Cliff Bar stă pe faleza de deasupra golfului Konnos și e deschis din aprilie până în noiembrie.", to: ["bar-m-minthis", "food:ayia-napa/cliff-bar"] },
    ],
    filterH: "Arată barurile",
    count: (n: S) => `Baruri: ${n}`,
    all: "Toate",
    areaLabel: "Zonă",
    tagLabel: "Ce cauți",
    none: "Încă nu avem baruri de acest fel aici.",
    tableH: "Barurile, comparate",
    tableNote: "Orele sunt de pe site-urile barurilor, de pe Google Maps sau din știrile din vara lui 2026. Se schimbă în funcție de sezon, așa că sună înainte să mergi. Apasă pe un nume ca să deschizi pagina barului.",
    cols: { bar: "Bar", town: "Localitate", floor: "Etaj", hours: "Program", winter: "Iarna", food: "Mâncare și băuturi" },
    faqH: "Baruri pe acoperiș și cu vedere în Cipru: întrebări",
    faq: [
      { q: "Când e sezonul barurilor pe acoperiș în Cipru?", a: "Cele mai multe sunt deschise din mai până în octombrie. AMARA din Limassol funcționează din mai până în noiembrie, iar barul hotelului Asterias din Ayia Napa din 15 mai până în 15 octombrie. Iarna multe se închid de tot." },
      { q: "Ce baruri pe acoperiș sunt deschise iarna?", a: "Memories și Sky Bar în Larnaca, Ethers în Limassol, GlassHouse în Ayia Napa, Neo's în Peyia și BAR-M în Tsada. Memories are o sală închisă cu geamuri, Sky Bar are mese lângă ferestre mari, Neo's pune la dispoziție încălzitoare și pături, iar BAR-M are o sală interioară și o vatră cu foc." },
      { q: "Pot merge la barul de pe acoperișul unui hotel dacă nu stau acolo?", a: "Da, toate barurile de pe această pagină primesc clienți din afară. Vara e mai bine să rezervi, iar pentru cină la Ouranos, în Paphos, rezervarea e obligatorie." },
      { q: "Cum mă îmbrac?", a: "Hotelurile sunt cele mai stricte. La AMARA nu poți intra în șlapi, costum de baie, tricou fără mâneci sau blugi rupți. Ouranos te roagă să nu vii în haine de plajă, dar pantalonii scurți îngrijiți și sandalele sunt în regulă. GlassHouse și Balza cer o ținută smart casual." },
      { q: "Pot veni cu copii?", a: "Nu peste tot. AMARA primește clienți de la 16 ani, Napa View e doar pentru adulți, iar la Balza, în 2025, se intra de la 21 de ani. Neo's din Peyia spune că e un loc și pentru familii." },
      { q: "La ce oră să vin pentru apus?", a: "În iunie soarele apune puțin după opt seara, la începutul lui octombrie pe la șase și jumătate, iar în decembrie înainte de cinci. Unele baruri se deschid abia la șapte, așa că toamna poți rata apusul. Uită-te la orele din tabel." },
    ],
    howH: "Cum sunt făcute aceste pagini",
    how: [
      "Nu am încercat aceste baruri în numele portalului și nu le dăm note. Fiecare pagină adună ce scrie pe site-ul barului, știri din ultimul sezon și ce arată Google Maps. Toate sursele sunt trecute în josul fiecărei pagini.",
      "Am verificat fiecare bar în decembrie 2026. Am lăsat deoparte barurile care s-au închis și locurile unde nu am putut confirma priveliștea sau faptul că barul primește clienți care nu stau la hotel. Dacă un bar nu e pe acoperiș, scrie pe pagina lui.",
      "Lista acoperă zonele controlate de Republica Cipru.",
      "Fotografiile rămân pe Instagram. Postările apar pe pagină doar când apeși „Vezi postări de pe Instagram”; până atunci pagina nu încarcă nimic de pe Instagram.",
    ],
  },
  portal: {
    d: (n: S) => `Baruri cu vedere, ${n} la număr: etaj, program, mâncare și care sunt deschise iarna.`,
    k: "Baruri cu vedere",
    h: "Apusul de pe acoperiș",
    s: (_n: S) => "baruri cu vedere",
    p: (v: { n: S; winter: S }) => `Baruri deasupra orașului, a mării și a dealurilor: ${v.n} în total, dintre care ${v.winter} deschise tot anul. Pentru fiecare: la ce etaj e, când se deschide, ce se mănâncă și cum te îmbraci.`,
    cta: "Toate barurile cu vedere",
    alt: "Marea lângă portul din Limassol, după apus",
  },
  ui: {
    factsH: "Pe scurt",
    f: { floor: "Etaj", hours: "Program", season: "Sezon", food: "Mâncare și băuturi", dress: "Ținută și vârstă", phone: "Telefon", address: "Adresă", hotel: "Hotel" },
    floor: (n: S) => `Etajul ${n}`,
    daily: "zilnic",
    slot: { drinks: "Băuturi", dinner: "Cină", brunch: "Brunch", pool: "Piscină", bar: "Bar" } as Record<S, S>,
    hoursFrom: { site: "de pe site-ul barului", maps: "de pe Google Maps", summer26: "în vara lui 2026" } as Record<S, S>,
    askHours: "Programul nu e publicat, sună înainte",
    ground: "Nu e pe acoperiș",
    winter: { open: "Deschis tot anul", closed: "Închis iarna", ask: "Iarna: sună înainte" } as Record<S, S>,
    winter1: { open: "Deschis", closed: "Închis", ask: "Sună înainte" } as Record<S, S>,
    season: (m: S) => `Sezon: ${m}`,
    checked: (d: S) => `Verificat pe ${d}. Programul se schimbă în funcție de sezon, așa că sună înainte să mergi.`,
    photosH: (n: S) => `${n} pe Instagram`,
    load: "Vezi postări de pe Instagram",
    own: "Postarea barului",
    guest: "Postarea unui client",
    frame: (by: S) => `Postare pe Instagram de la @${by}`,
    faqH: (n: S) => `${n}: întrebări`,
    sourcesH: "Surse",
    sourcesNote: "Nu am fost noi aici. Pagina e alcătuită din sursele de mai jos, cu cuvintele noastre.",
    kindSrc: {
      own: "pagina barului sau a hotelului", official: "sursă oficială", map: "hartă", site: "site", instagram: "postare pe Instagram",
      review: "recenzie", guide: "ghid de călătorie", listing: "fișă în catalog", news: "articol de presă",
    } as Record<S, S>,
    areas: { nicosia: "Nicosia", limassol: "Limassol", larnaca: "Larnaca", "ayia-napa": "Ayia Napa și Protaras", paphos: "Paphos" } as Record<S, S>,
    tags: { winter: "Deschis iarna", dinner: "Cină", sea: "Vedere la mare", pool: "Cu piscină", music: "DJ sau muzică live", shisha: "Narghilea" } as Record<S, S>,
    map: "Deschide în Google Maps",
    moreH: "Alte baruri cu vedere",
    allCta: "Toate barurile cu vedere",
    weatherLink: (n: S) => `Vremea în ${n} pe luni`,
  },
} satisfies RoofDict;
