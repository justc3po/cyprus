// Water parks, Romanian. Same keys and signatures as en.ts. Terms and tone follow ../daypass/ro.ts and
// ../beaches/ro.ts: the reader is «tu», a water park is «parc acvatic», a slide is «tobogan», a lazy river «râu leneș»,
// «splash park» and «day pass» stay. Numbers take «de» through nr(). Park, slide and hotel names, street names and
// Instagram handles stay in Latin script; place names are never declined («în Paphos»).
import type { ParksDict, QA, S } from "./en";

/** Romanian puts "de" between a number and its noun when the last two digits are 00 or 20–99: "9 locuri", "20 de locuri". */
const nr = (s: S, one: S, many: S) => {
  const n = Number(s.replace(/\D/g, "")), r = n % 100;
  return n === 1 ? `${s} ${one}` : `${s}${n !== 0 && (r === 0 || r >= 20) ? " de" : ""} ${many}`;
};

export const parksRo = {
  nav: "Parcuri acvatice",
  /** /water-parks/: the parks, the sea parks, hotels with slides, one table, general questions */
  index: {
    h1: "Parcuri acvatice în Cipru",
    seoTitle: "Parcuri acvatice în Cipru: prețuri, tobogane și sezon",
    desc: "Parcuri acvatice în Cipru: WaterWorld, Fasouri Watermania, Aphrodite, parcuri plutitoare și hoteluri cu tobogane. Prețuri, limite de înălțime și sezon.",
    lead: "Cipru are trei parcuri acvatice mari, câte unul lângă Ayia Napa, Limassol și Paphos, plus parcuri plutitoare pe mare și hoteluri care îi lasă pe vizitatorii de o zi să le folosească toboganele. Aici le vezi alături: prețul biletelor, cu dată, limitele de înălțime, lunile în care sunt deschise și ce au pentru copiii mici.",
    groups: { park: "Parcuri acvatice mari", sea: "Parcuri pe mare", hotel: "Hoteluri cu tobogane" },
    hotelP: "Aceste hoteluri vând un day pass și celor care nu sunt cazați acolo. Prețul este pentru întregul day pass, iar ce include diferă de la un hotel la altul.",
    tableH: "Toate parcurile acvatice, comparate",
    /** n: number of rows in the table */
    tableNote: (n: S) => `${nr(n, "loc", "locuri")}. Prețurile sunt pentru un bilet de o zi întreagă sau pentru un day pass la hotel, cu anul din care sunt; o liniuță înseamnă că nu am găsit niciun preț. Apasă pe un nume ca să-i deschizi pagina.`,
    cols: { park: "Parc sau hotel", place: "Unde", kind: "Tip", adult: "Adulți", child: "Copii", extras: "Ce găsești acolo", season: "Sezon" },
    /** a price for less than a day; p: the price */
    halfHour: (p: S) => `${p} pentru o jumătate de oră`,
    howH: "Cum sunt făcute aceste pagini",
    how: [
      "Nu am vizitat aceste parcuri în numele portalului și nu le dăm note. Fiecare pagină adună ce publică parcul despre sine, presa și recenzii datate ale vizitatorilor, iar toate sursele sunt listate în josul paginii.",
      "Prețurile hotelurilor le-am aflat chiar noi, sunând la hoteluri în decembrie 2026. Prețurile parcurilor sunt ultimele publicate de ele; cele mai multe vor stabili altele pentru sezonul 2027.",
      "Fiecare parc își numără toboganele în felul lui, adesea împreună cu piscinele, așa că dăm aceste cifre ca afirmații ale parcului.",
      "Fotografiile rămân pe Instagram. Postările apar pe pagină doar când apeși „Vezi postări de pe Instagram”; până atunci pagina nu încarcă nimic de pe Instagram.",
    ],
    faqH: "Parcuri acvatice în Cipru: întrebări",
    faq: [
      { q: "Cât costă un parc acvatic în Cipru?", a: "În vara lui 2026, un bilet de adult costa 50 € la WaterWorld din Ayia Napa (47 € online) și 36 € la Aphrodite Waterpark din Paphos, unde copiii între 3 și 11 ani plăteau 20 €. Fasouri Watermania din Limassol nu a publicat un preț pentru o zi. Day pass-urile la hoteluri cu tobogane pornesc de la 20 € de adult, la King Evelthon." },
      { q: "Când sunt deschise parcurile acvatice?", a: "În jumătatea caldă a anului. În 2026, Aphrodite s-a deschis la sfârșitul lui martie, WaterWorld pe 2 aprilie, iar Fasouri pe 8 mai; Fasouri s-a închis pe 11 octombrie, celelalte două la sfârșitul lui octombrie. Niciunul dintre cele trei nu funcționează iarna." },
      { q: "Care parc acvatic e cel mai potrivit pentru copiii mici?", a: "Toate cele trei parcuri mari au o zonă separată pentru copii, cu piscine puțin adânci și tobogane mici, iar copiii sub 3 ani intră gratuit la WaterWorld și Aphrodite. Cele mai multe tobogane mari cer o înălțime de circa 1,20 m, așa că pentru cei foarte mici poate fi de ajuns un hotel cu splash park." },
      { q: "Există o limită de înălțime la tobogane?", a: "Da, la cele mai multe dintre cele mari: de obicei 1,20 m, iar la cele mai abrupte de la WaterWorld 1,40 m. Unele au și limite de greutate sau de vârstă. Pagina fiecărui parc le enumeră pe cele pe care le-am găsit." },
      { q: "Pot folosi toboganele unui hotel fără să fiu cazat acolo?", a: "La unele hoteluri da, cu un day pass. King Evelthon și Leonardo Laura Beach & Splash, de lângă Paphos, au parcuri acvatice proprii, iar câteva hoteluri din Limassol au o piscină cu unul sau două tobogane." },
    ] as QA[],
  },
  /** home page tile and block */
  portal: {
    /** n: number of places in the table */
    d: (n: S) => `${nr(n, "loc", "locuri")} cu tobogane: parcuri mari, parcuri pe mare și hoteluri, cu prețuri și sezon.`,
    k: "Parcuri acvatice",
    h: "Tobogane, valuri și râuri leneșe",
    s: (n: S) => (Number(n.replace(/\D/g, "")) === 1 ? "loc cu tobogane de apă sau zonă de joacă cu apă" : "locuri cu tobogane de apă sau zone de joacă cu apă"),
    p: (v: { n: S; hotels: S }) => `Trei parcuri acvatice mari, parcuri plutitoare pe mare și ${nr(v.hotels, "hotel care îi lasă", "hoteluri care îi lasă")} pe vizitatorii de o zi să folosească toboganele sau splash parkul: prețul biletelor, cu dată, limite de înălțime și lunile de funcționare.`,
    cta: "Toate parcurile acvatice",
    alt: "Piscina cu valuri și toboganele de la WaterWorld, în Ayia Napa",
  },
  ui: {
    factsH: "Pe scurt",
    since: "Din anul",
    place: "Unde",
    address: "Adresă",
    kind: "Tip",
    tickets: "Bilete",
    hours: "Program",
    season: "Sezon",
    extras: "Ce găsești acolo",
    map: "Deschide în Google Maps",
    website: "Site",
    phone: "Telefon",
    checked: (d: S) => `Verificat pe ${d}. Prețurile și programul se schimbă în fiecare sezon: uită-te pe site-ul parcului sau sună înainte să mergi.`,
    photosH: (n: S) => `${n} pe Instagram`,
    own: "Postarea parcului",
    guest: "Postarea unui vizitator",
    load: "Vezi postări de pe Instagram",
    frame: (by: S) => `Postare pe Instagram de la @${by}`,
    faqH: (n: S) => `${n}: întrebări`,
    sourcesH: "Surse",
    sourcesNote: "Nu am fost noi aici. Pagina e alcătuită din sursele de mai jos, cu cuvintele noastre.",
    kindSrc: {
      own: "site-ul sau paginile parcului", official: "sursă oficială", map: "hartă", site: "site", instagram: "postare pe Instagram",
      review: "recenzie", guide: "ghid de călătorie", listing: "fișă în catalog", news: "articol de presă",
    } as Record<S, S>,
    /** short labels for the table and the cards */
    kinds: { park: "Parc acvatic", "sea-park": "Parc pe mare", hotel: "Hotel" } as Record<S, S>,
    feature: {
      slides: "Tobogane", "wave-pool": "Piscină cu valuri", "lazy-river": "Râu leneș", "kids-area": "Zonă pentru copii", food: "Mâncare",
      lockers: "Dulapuri", sunbeds: "Șezlonguri", parking: "Parcare", transfer: "Transfer de la hotel",
    } as Record<S, S>,
    /** chips with prices; p: the price ("€36") */
    adultChip: (p: S) => `Adulți ${p}`,
    childChip: (p: S) => `Copii ${p}`,
    allYear: "Deschis tot anul",
    seasonal: "Închis iarna",
    /** chip on a hotel's card; p: the adult price of its day pass */
    dayPass: (p: S) => `Day pass ${p}`,
    moreH: "Alte parcuri acvatice din Cipru",
    weatherLink: (n: S) => `Vremea în ${n} pe luni`,
    rentLink: (n: S) => `Închirieri auto în ${n}`,
    beachLink: (n: S) => `Plaja: ${n}`,
  },
} satisfies ParksDict;
