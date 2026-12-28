// Wineries, Romanian. Same keys and signatures as en.ts.
// A winery is «cramă» (plural «crame»), a tasting «degustare», the wine villages «satele viticole», a grape variety
// «soi». Numbers take «de» through nr() (as in ../spa/ro.ts). Place names are never declined: they only follow
// prepositions («în Omodos»). Winery, village and grape names, Instagram handles and street names stay in Latin
// script. The reader is «tu».
import type { WineriesDict, QA, S } from "./en";

/** Romanian puts "de" between a number and its noun when the last two digits are 00 or 20–99: "5 crame", "20 de crame". */
const nr = (s: S, one: S, many: S) => {
  const n = Number(s.replace(/\D/g, "")), r = n % 100;
  return n === 1 ? `${s} ${one}` : `${s}${n !== 0 && (r === 0 || r >= 20) ? " de" : ""} ${many}`;
};

export const wineriesRo = {
  nav: "Crame",
  /** /wineries/: wine areas, every winery in one table, how the pages are made, general questions */
  index: {
    h1: "Crame în Cipru",
    seoTitle: "Crame în Cipru: degustări, vizite și sate viticole",
    desc: "Cramele din Cipru care primesc vizitatori, zonă cu zonă: degustări și tururi, rezervări, program și prețuri cu dată, soiuri locale și drumul până acolo.",
    lead: "Câte o pagină pentru fiecare cramă care își deschide porțile pentru vizitatori, grupate pe zone viticole: satele viticole de deasupra orașului Limassol, dealurile Pitsilia din Troodos, zona deluroasă din Paphos și dealurile din Larnaca. Ce include o vizită, dacă trebuie să rezervi, programul și prețurile degustărilor așa cum sunt publicate și soiurile locale cu care lucrează fiecare cramă.",
    areasH: "Zone viticole",
    listH: "Crame",
    count: (n: S) => `Crame: ${n}`,
    tableH: "Toate cramele, pe scurt",
    /** n: number of wineries in the table */
    tableNote: (n: S) => `${nr(n, "cramă", "crame")}. Preț: nivelul unei degustări standard, acolo unde crama îl publică (€ sub 10 €, €€ 10–25 €, €€€ peste 25 €). Apasă pe o cramă ca să-i deschizi pagina.`,
    cols: { winery: "Cramă", village: "Sat", visits: "Vizite", booking: "Rezervare", price: "Degustare", season: "Sezon" },
    howH: "Cum sunt făcute aceste pagini",
    how: [
      "Nu am vizitat aceste crame în numele portalului și nu dăm note vinurilor lor. Fiecare pagină adună ce publică crama despre sine, rutele oficiale ale vinului, cataloagele și presa de specialitate, iar toate sursele sunt listate în josul paginii.",
      "Programul și prețurile se schimbă, iar multe crame mici primesc vizitatori doar cu programare. Fiecare oră și fiecare preț de pe aceste pagini poartă data sursei lui; sună sau scrie-i cramei înainte să pornești la drum.",
      "Butonul Google Maps deschide locația cramei, acolo unde o dă o hartă sau crama însăși, iar altfel o căutare după nume și sat.",
      "Fotografiile rămân pe Instagram. Postările apar pe pagină doar când apeși „Vezi postări de pe Instagram”; până atunci pagina nu încarcă nimic de pe Instagram.",
    ],
    faqH: "Crame în Cipru: întrebări",
    faq: [
      { q: "Trebuie să rezerv o vizită la cramă?", a: "Multe crame din Cipru sunt mici afaceri de familie: unele au program fix pentru degustări, altele primesc vizitatori doar cu programare. Tabelul arată ce spune fiecare cramă; scrie sau sună dinainte, mai ales dacă veniți în grup, în weekend sau de sărbători." },
      { q: "Ce soiuri de struguri sunt locale în Cipru?", a: "Xynisteri este principalul soi alb al insulei, iar Mavro, soiul ei roșu tradițional. Maratheftiko, Giannoudi, Promara și Spourtiko sunt alte soiuri autohtone pe care cramele mici le-au readus la viață; pagina fiecărei crame enumeră soiurile pomenite de sursele ei." },
      { q: "Ce este Commandaria?", a: "Commandaria este un vin dulce făcut din struguri Xynisteri și Mavro uscați la soare, într-un grup protejat de sate de pe versanții sudici ai munților Troodos, la nord de Limassol. Este adesea numit unul dintre cele mai vechi vinuri cu nume propriu care se mai fac și azi." },
      { q: "Ce sunt rutele vinului din Cipru?", a: "Cyprus Tourism a marcat mai multe rute ale vinului prin satele viticole, cu indicatoare rutiere și o listă a cramelor de pe fiecare traseu. Zonele de pe această pagină urmează aceeași regiune viticolă." },
      { q: "Pot conduce după o degustare?", a: "Plănuiește ziua astfel încât șoferul să nu bea: alege un șofer desemnat sau rezervă un taxi ori un tur pentru o zi de degustări. Drumurile de munte spre satele viticole sunt înguste și șerpuite." },
    ] as QA[],
  },
  /** home page tile and block */
  portal: {
    /** n: number of wineries */
    d: (n: S) => `${nr(n, "cramă", "crame")} care primesc vizitatori: degustări, tururi, rezervări și soiuri locale.`,
    k: "Crame",
    h: "Degustări în satele viticole",
    s: (n: S) => (Number(n.replace(/\D/g, "")) === 1 ? "cramă cu pagină proprie" : "crame cu pagină proprie"),
    p: (v: { n: S; areas: S }) => `${nr(v.n, "cramă", "crame")} din ${nr(v.areas, "zonă viticolă", "zone viticole")} care își deschid porțile pentru vizitatori: ce include o degustare sau un tur, dacă trebuie să rezervi, program și prețuri cu data lor și soiurile autohtone pe care le cultivă.`,
    cta: "Toate cramele",
    alt: "Rânduri de viță tânără sub un deal verde, la crama Zenon din Cipru",
  },
  ui: {
    factsH: "Pe scurt",
    since: "Din anul",
    village: "Sat",
    address: "Adresă",
    visits: "Vizite",
    booking: "Rezervare",
    hours: "Program",
    price: "Degustare",
    season: "Sezon",
    grapes: "Soiuri",
    map: "Deschide în Google Maps",
    website: "Site",
    phone: "Telefon",
    checked: (d: S) => `Verificat pe ${d}. Programul și prețurile se schimbă: uită-te pe site-ul sau pe Instagramul cramei ori sună înainte să mergi.`,
    checkedNoIg: (d: S) => `Verificat pe ${d}. Programul și prețurile se schimbă: sună la cramă înainte să mergi.`,
    photosH: (n: S) => `${n} pe Instagram`,
    own: "Postarea cramei",
    guest: "Postarea unui vizitator",
    load: "Vezi postări de pe Instagram",
    frame: (by: S) => `Postare pe Instagram de la @${by}`,
    faqH: (n: S) => `${n}: întrebări`,
    sourcesH: "Surse",
    sourcesNote: "Nu am fost noi aici. Pagina e alcătuită din sursele de mai jos, cu cuvintele noastre.",
    kindSrc: {
      own: "site-ul sau paginile cramei", official: "sursă oficială", map: "hartă", site: "site", instagram: "postare pe Instagram",
      review: "recenzie", guide: "ghid de călătorie", listing: "fișă în catalog", news: "articol de presă",
    } as Record<S, S>,
    /** short labels for the table and the cards */
    visit: { tastings: "Degustări", tours: "Tururi", shop: "Magazin", food: "Mâncare", events: "Evenimente", stay: "Camere" } as Record<S, S>,
    bookings: { required: "Obligatorie", advised: "Recomandată", "walk-in": "Fără rezervare", unknown: "Întreabă dinainte" } as Record<S, S>,
    /** chip on a card for the booking rule ("unknown" shows no chip) */
    bookingChip: { required: "Rezervare obligatorie", advised: "Rezervare recomandată", "walk-in": "Poți veni fără rezervare" } as Record<S, S>,
    allYear: "Deschis tot anul",
    seasonal: "Închis iarna",
    weatherLink: (n: S) => `Vremea în ${n} pe luni`,
    rentLink: (n: S) => `Închirieri auto în ${n}`,
    foodLink: (n: S) => `Restaurante în ${n}`,
  },
} satisfies WineriesDict;
