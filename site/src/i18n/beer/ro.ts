// Beer bars, Romanian: keys and signatures as in en.ts.
// As in ../rooftops/ro.ts: the reader is «tu», place names are never declined («în Paphos», «la Kiti»). Draught is «la halbă»,
// a tap «robinet», a pint «pintă», craft beer «bere craft», a sports bar «bar sportiv», pool «biliard», shisha «narghilea».
// Numbers take «de» through nr(); `count` and `portal.d` put the number where it needs no agreement.
import type { BeerDict, S } from "./en";

/** Romanian puts "de" between a number and its noun when the last two digits are 00 or 20–99: "17 robinete", "24 de robinete". */
const nr = (s: S, one: S, many: S) => {
  const n = Number(s.replace(/\D/g, "")), r = n % 100;
  return n === 1 ? `${s} ${one}` : `${s}${n !== 0 && (r === 0 || r >= 20) ? " de" : ""} ${many}`;
};

export const beerRo = {
  nav: "Baruri de bere",
  index: {
    h1: "Baruri de bere și puburi în Cipru",
    seoTitle: "Baruri de bere, puburi și baruri sportive în Cipru",
    desc: (n: S) => `${nr(n, "bar", "baruri")} de bere, puburi și berării din Cipru, cu filtru pentru sport în direct la TV: ce e la halbă, mâncare, program și care sunt deschise iarna.`,
    lead: (n: S) => `Bere craft de la berăriile cipriote, un pub irlandez cu meciul pe toate ecranele sau o pintă lângă mare. Aici găsești ${nr(n, "bar de bere sau pub", "baruri de bere și puburi")}. Pentru fiecare: ce e la halbă, dacă are bucătărie, dacă transmite sport și când e deschis.`,
    pickH: "Ce bar ți se potrivește",
    picks: [
      { t: "Bere făcută pe loc", p: "Golem Brewhouse din Nicosia veche își face singur berea: un pilsner ceh, un stout și IPA-uri. The Brewery din Larnaca toarnă bere la halbă sub numele propriu.", to: ["golem-brewhouse", "the-brewery-larnaca"] },
      { t: "Bere craft la multe robinete", p: "Beri craft care se schimbă mereu: 12 robinete la BrewFellas din Nicosia, 10 la Beeroom din Paphos și vreo 9 la The Brewing Hand din Larnaca.", to: ["brewfellas", "beeroom", "the-brewing-hand"] },
      { t: "Meciul cel mare", p: "Baruri care își construiesc serile în jurul fotbalului, rugby-ului și Formulei 1: multe ecrane, iar în serile mari e bine să rezervi.", to: ["nags-head-limassol", "moondogs", "oneills-paphos", "tamala-kitchen-bar"] },
      { t: "Muzică irlandeză în fiecare seară", p: "Paddy's din Ayia Napa are muzică irlandeză live în fiecare seară din sezon, de la sfârșitul lui martie până la începutul lui noiembrie.", to: ["paddys-ayia-napa"] },
      { t: "Deschise iarna, lângă mare", p: "În Protaras și Pernera multe baruri se închid iarna. Pig n' Whistle din Kapparis și Tipsy O'Turtle din Pernera rămân deschise.", to: ["pig-n-whistle-kapparis", "tipsy-o-turtle"] },
    ],
    filterH: "Arată barurile",
    count: (n: S) => `Baruri: ${n}`,
    all: "Toate",
    areaLabel: "Zonă",
    tagLabel: "Ce cauți",
    none: "Încă nu avem baruri de acest fel aici.",
    tableH: "Barurile, comparate",
    tableNote: "Orele sunt de pe site-urile barurilor, de pe Google Maps sau din fișele verificate în decembrie 2026. Meciurile mari schimbă programul, așa că sună înainte să mergi. Apasă pe un nume ca să deschizi pagina barului.",
    cols: { bar: "Bar", town: "Localitate", kind: "Tip", sport: "Sport în direct", hours: "Program", beer: "Bere" },
    faqH: "Baruri de bere și puburi în Cipru: întrebări",
    faq: [
      { q: "Unde pot urmări fotbal la o bere în Cipru?", a: "În fiecare oraș sunt baruri care transmit sport în direct: bifează „Sport în direct” în filtrul de mai sus. The Nags Head din Limassol spune că are 50 de ecrane, O'Neills din Paphos 12, iar Tamala din Kiti, lângă Larnaca, 16. Pentru un meci mare, rezervă o masă." },
      { q: "Ce beri cipriote găsesc la halbă?", a: "KEO, Carlsberg și Leon apar în aproape toate meniurile pe care le-am citit. Barurile de bere craft adaugă producători mici din Cipru, precum Pivo, Octo sau Sandy, alături de beri din alte țări." },
      { q: "Cât costă o pintă?", a: "În meniurile pe care le-am citit în 2026, o pintă sau 50 cl de KEO costa între aproximativ 3,90 € și 5,20 €, iar Guinness între 6,50 € și 7,50 €. Pagina fiecărui bar dă prețurile lui, cu dată." },
      { q: "Sunt barurile deschise iarna?", a: "În Nicosia, Limassol, Larnaca și Paphos cele mai multe baruri sunt deschise tot anul. În Ayia Napa și Protaras mai multe se închid din noiembrie până în primăvară: bifează „Deschis iarna” în filtru." },
      { q: "Pot veni cu copii?", a: "Multe puburi de aici servesc mâncare și primesc familii în timpul zilei, iar unele au meniu pentru copii. Seara târziu, în serile cu meci și în barurile cu muzică live e zgomot și aglomerație." },
    ],
    howH: "Cum sunt făcute aceste pagini",
    how: [
      "Nu am încercat aceste baruri în numele portalului și nu le dăm note. Fiecare pagină adună ce scrie pe site-ul sau în meniul barului, știri, baze de date despre bere și ce arată Google Maps. Toate sursele sunt trecute în josul fiecărei pagini.",
      "Un bar e marcat cu „Sport în direct” doar când barul însuși sau o altă sursă spune că transmite meciuri. Ce meciuri se dau depinde de seară: întreabă la bar înainte de un meci mare.",
      "Am verificat fiecare bar în decembrie 2026 și am lăsat deoparte locurile care s-au închis. Lista acoperă zonele controlate de Republica Cipru.",
      "Fotografiile rămân pe Instagram. Postările apar pe pagină doar când apeși „Vezi postări de pe Instagram”; până atunci pagina nu încarcă nimic de pe Instagram.",
    ],
  },
  portal: {
    d: (n: S) => `Baruri de bere și puburi, ${n} la număr: ce e la halbă, sport în direct la TV, program.`,
    k: "Baruri de bere",
    h: "O pintă și meciul",
    s: (_n: S) => "baruri de bere și puburi",
    p: (v: { n: S; sport: S }) => `Berării, baruri de bere craft și puburi: ${v.n} în total, dintre care ${v.sport} cu sport pe ecrane. Pentru fiecare: ce e la halbă, ce se mănâncă și când e deschis.`,
    cta: "Toate barurile de bere",
    alt: "Pahare de bere pe o masă de bar",
  },
  ui: {
    factsH: "Pe scurt",
    f: { kind: "Tip", beer: "La halbă", food: "Mâncare", sport: "Sport în direct", hours: "Program", season: "Sezon", phone: "Telefon", address: "Adresă" },
    kind: { brewery: "Microberărie cu bar", craft: "Bar de bere craft", pub: "Pub", sports: "Bar sportiv" } as Record<S, S>,
    taps: (n: S) => nr(n, "robinet", "robinete"),
    daily: "zilnic",
    slot: { bar: "Bar", kitchen: "Bucătărie", happy: "Happy hour" } as Record<S, S>,
    hoursFrom: { site: "de pe site-ul barului", maps: "de pe Google Maps", listing: "din fișe, decembrie 2026" } as Record<S, S>,
    askHours: "Programul nu e publicat, sună înainte",
    winter: { open: "Deschis tot anul", closed: "Închis iarna", ask: "Iarna: sună înainte" } as Record<S, S>,
    winter1: { open: "Deschis", closed: "Închis", ask: "Sună înainte" } as Record<S, S>,
    yes: "Da",
    season: (m: S) => `Sezon: ${m}`,
    checked: (d: S) => `Verificat pe ${d}. Programul se schimbă în zilele cu meci și de la un sezon la altul, așa că sună înainte să mergi.`,
    photosH: (n: S) => `${n} pe Instagram`,
    load: "Vezi postări de pe Instagram",
    own: "Postarea barului",
    guest: "Postarea unui client",
    frame: (by: S) => `Postare pe Instagram de la @${by}`,
    faqH: (n: S) => `${n}: întrebări`,
    sourcesH: "Surse",
    sourcesNote: "Nu am fost noi aici. Pagina e alcătuită din sursele de mai jos, cu cuvintele noastre.",
    kindSrc: {
      own: "pagina barului", official: "sursă oficială", map: "hartă", site: "site", instagram: "postare pe Instagram",
      review: "recenzie", guide: "ghid", listing: "fișă în catalog", news: "articol de presă",
    } as Record<S, S>,
    areas: { nicosia: "Nicosia", limassol: "Limassol", larnaca: "Larnaca", "ayia-napa": "Ayia Napa și Protaras", paphos: "Paphos" } as Record<S, S>,
    tags: { sport: "Sport în direct", own: "Bere proprie", winter: "Deschis iarna", food: "Bucătărie", terrace: "Terasă sau grădină", music: "Muzică live", quiz: "Seri de quiz", games: "Biliard sau darts" } as Record<S, S>,
    map: "Deschide în Google Maps",
    moreH: "Alte baruri de bere",
    allCta: "Toate barurile de bere",
    weatherLink: (n: S) => `Vremea în ${n} pe luni`,
  },
} satisfies BeerDict;
