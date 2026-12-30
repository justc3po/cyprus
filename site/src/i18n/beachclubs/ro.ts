// Beach clubs, Romanian. Same keys and signatures as en.ts. Terms and tone follow ../beaches/ro.ts and
// ../wineries/ro.ts: the reader is «tu», a sunbed is «șezlong», a cabana is «baldachin» (what Romanian beach clubs call
// a covered bed), a beach bar is «bar de plajă», a minimum spend is «consum minim». «Beach club» stays, plural «beach
// cluburi». Numbers take «de» through nr(). Club, hotel and street names and Instagram handles stay in Latin script;
// place names are never declined («în Paphos»).
import type { ClubsDict, QA, S } from "./en";

/** Romanian puts "de" between a number and its noun when the last two digits are 00 or 20–99: "5 zone", "35 de zone". */
const nr = (s: S, one: S, many: S) => {
  const n = Number(s.replace(/\D/g, "")), r = n % 100;
  return n === 1 ? `${s} ${one}` : `${s}${n !== 0 && (r === 0 || r >= 20) ? " de" : ""} ${many}`;
};

export const clubsRo = {
  nav: "Beach cluburi",
  /** /beach-clubs/: every club by area, one table, how the pages are made, general questions */
  index: {
    h1: "Beach cluburi în Cipru",
    seoTitle: "Beach cluburi în Cipru: prețul șezlongurilor, piscine, DJ-i",
    desc: "Beach cluburi și baruri de plajă din Cipru cu șezlonguri proprii, pe zone: cât costă un loc, piscine, muzică, mâncare, rezervări și ce e deschis iarna.",
    lead: "Câte o pagină pentru fiecare beach club sau bar de plajă care are șezlonguri proprii și primește vizitatori din afară, de la Nissi Bay până la Latchi. Cât costă un șezlong și ce include prețul, dacă există piscină sau DJ, cum rezervi și când se încheie sezonul, cu o dată lângă fiecare preț.",
    areasH: "Zone",
    marksH: "Marcaj",
    listH: "Beach cluburi",
    count: (n: S) => `Beach cluburi: ${n}`,
    tableH: "Toate beach cluburile, comparate",
    /** n: number of clubs in the table */
    tableNote: (n: S) => `${nr(n, "beach club sau bar de plajă", "beach cluburi și baruri de plajă")}. Șezlonguri: ultimul preț găsit, ce primești pentru el și din ce an este; o liniuță înseamnă că nu am găsit niciun preț. Apasă pe un nume ca să-i deschizi pagina.`,
    cols: { club: "Beach club", place: "Unde", kind: "Tip", beds: "Șezlonguri", extras: "Ce găsești acolo", booking: "Rezervare", season: "Sezon" },
    howH: "Cum sunt făcute aceste pagini",
    how: [
      "Nu am vizitat aceste locuri în numele portalului și nu le dăm note. Fiecare pagină adună ce publică clubul despre sine, presa locală și recenzii datate ale clienților, iar toate sursele sunt listate în josul paginii.",
      "Ca să apară aici, un loc trebuie să aibă șezlonguri proprii, să primească și oameni care nu stau la hotel și să dea un semn de viață din sezonul 2026. Hotelurile care vând o zi la piscină sunt în secțiunea de day pass la hoteluri.",
      "Prețurile se schimbă în fiecare sezon și adesea diferă între zilele lucrătoare și weekend. Pentru cam o treime dintre cluburi nu am găsit niciun preț; acolo o spunem, în loc să ghicim. Sună sau scrie înainte să mergi, mai ales în iulie și august.",
      "Fotografiile rămân pe Instagram. Postările apar pe pagină doar când apeși „Vezi postări de pe Instagram”; până atunci pagina nu încarcă nimic de pe Instagram.",
    ],
    faqH: "Beach cluburi în Cipru: întrebări",
    faq: [
      { q: "Cât costă o zi la un beach club din Cipru?", a: "Diferențele sunt mari. În 2026, un șezlong sau o pereche de șezlonguri costa între 3,50 € și 10 € la barurile de plajă simple, 20–30 € de persoană la un club cu servicii complete precum Antasia din Paphos, 50–70 € pentru doi la Riva Beachouse din Ayia Napa și 50 € de persoană la Nammos din Limassol. Mâncarea și băuturile se plătesc aproape peste tot separat." },
      { q: "Trebuie să rezerv din timp un șezlong?", a: "La cluburile din Ayia Napa și Limassol e bine să rezervi în iulie și august și în weekend toată vara. Câteva primesc rezervări online și cer un avans sau plata integrală. La barurile de plajă mai mici, de obicei vii pur și simplu." },
      { q: "Există șezlonguri gratuite în Cipru?", a: "Unele baruri de plajă îi lasă pe clienții care comandă mâncare sau băuturi să folosească gratuit șezlongurile, de exemplu cele două din Argaka, lângă Polis. Pe plajele publice îți poți întinde oricând gratuit prosopul, iar șezlongurile municipale au prețuri maxime oficiale." },
      { q: "Ce beach cluburi sunt deschise iarna?", a: "Cele mai multe se închid din noiembrie până în martie sau aprilie. Câteva din Larnaca și Limassol rămân deschise tot anul ca restaurante, uneori cu câteva șezlonguri în zilele calde. Tabelul arată ce spune fiecare club despre sezonul lui." },
      { q: "Pot veni cu copii?", a: "De obicei da, iar câteva cluburi au loc de joacă sau apă mică în față. Câteva păstrează o piscină sau zona barului doar pentru adulți, iar zilele de petrecere cu DJ sunt zgomotoase, așa că uită-te pe pagina clubului și la evenimentele din ziua respectivă." },
    ] as QA[],
  },
  /** home page tile and block */
  portal: {
    /** n: number of clubs */
    d: (n: S) => `${nr(n, "beach club sau bar de plajă", "beach cluburi și baruri de plajă")}: prețul șezlongurilor, piscine, muzică și sezon.`,
    k: "Beach cluburi",
    h: "Alege-ți locul la mare",
    s: (n: S) => (Number(n.replace(/\D/g, "")) === 1 ? "beach club cu pagină proprie" : "beach cluburi cu pagină proprie"),
    p: (v: { n: S; areas: S }) => `${nr(v.n, "beach club sau bar de plajă", "beach cluburi și baruri de plajă")} în ${nr(v.areas, "zonă", "zone")}: cât costă un șezlong și ce include prețul, unde există piscină sau DJ, cum rezervi și cine rămâne deschis iarna.`,
    cta: "Toate beach cluburile",
    alt: "Umbrele de stuf, șezlonguri și palmieri la malul mării, lângă Paphos",
  },
  ui: {
    factsH: "Pe scurt",
    since: "Din anul",
    place: "Plajă",
    address: "Adresă",
    kind: "Tip",
    hotel: "Hotel",
    beds: "Șezlonguri",
    booking: "Rezervare",
    hours: "Program",
    season: "Sezon",
    minAge: "Vârstă",
    /** n: minimum age */
    minAgeV: (n: S) => `De la ${nr(n, "an", "ani")}`,
    map: "Deschide în Google Maps",
    website: "Site",
    phone: "Telefon",
    checked: (d: S) => `Verificat pe ${d}. Programul și prețurile se schimbă: uită-te pe site-ul sau pe Instagramul clubului ori sună înainte să mergi.`,
    checkedNoIg: (d: S) => `Verificat pe ${d}. Programul și prețurile se schimbă: sună la club înainte să mergi.`,
    photosH: (n: S) => `${n} pe Instagram`,
    own: "Postarea clubului",
    guest: "Postarea unui vizitator",
    load: "Vezi postări de pe Instagram",
    frame: (by: S) => `Postare pe Instagram de la @${by}`,
    faqH: (n: S) => `${n}: întrebări`,
    sourcesH: "Surse",
    sourcesNote: "Nu am fost noi aici. Pagina e alcătuită din sursele de mai jos, cu cuvintele noastre.",
    kindSrc: {
      own: "site-ul sau paginile clubului", official: "sursă oficială", map: "hartă", site: "site", instagram: "postare pe Instagram",
      review: "recenzie", guide: "ghid de călătorie", listing: "fișă în catalog", news: "articol de presă",
    } as Record<S, S>,
    /** short labels for the table and the cards */
    kinds: { "beach-club": "Beach club", "beach-bar": "Bar de plajă" } as Record<S, S>,
    feature: { cabanas: "Baldachine", pool: "Piscină", dj: "DJ-i", events: "Evenimente", watersports: "Sporturi nautice", kids: "Pentru copii", parking: "Parcare" } as Record<S, S>,
    /** what a published price buys; p: the price ("€30" or "€50 – €70") */
    per: {
      bed: (p: S) => `${p} șezlongul`, two: (p: S) => `${p} pentru doi`, set: (p: S) => `${p} setul`,
      person: (p: S) => `${p} de persoană`, group: (p: S) => `${p} pentru 2–4 persoane`,
    },
    bedFree: "Gratuite pentru clienții care comandă",
    /** chip on a card; p: the price with its unit */
    bedChip: (p: S) => `Șezlonguri: ${p}`,
    bookings: { required: "Obligatorie", advised: "Recomandată", "walk-in": "Fără rezervare", unknown: "Întreabă dinainte" } as Record<S, S>,
    allYear: "Deschis tot anul",
    seasonal: "Închis iarna",
    weatherLink: (n: S) => `Vremea în ${n} pe luni`,
    rentLink: (n: S) => `Închirieri auto în ${n}`,
    /** link from a club's page to our page about the beach it stands on; n: beach name */
    beachLink: (n: S) => `Plaja: ${n}`,
    /** link to our restaurant page of the same place; n: its name */
    foodPageLink: (n: S) => `${n} ca restaurant`,
    /** link from our restaurant page to the club page of the same place; n: its name */
    clubPageLink: (n: S) => `${n}: șezlonguri și beach club`,
  },
} satisfies ClubsDict;
