// Clubs and parties, Romanian: keys and signatures as in en.ts; «tu», place names never declined («în Ayia Napa»), «DJ» (pl. «DJ-i»), hours 01:30–06:00, prices 10–25 €.
import type { NightDict, S, QA } from "./en";

/** Romanian puts "de" between a number and its noun when the last two digits are 00 or 20–99: "17 cluburi", "24 de cluburi". */
const nr = (s: S, one: S, many: S) => {
  const n = Number(s.replace(/\D/g, "")), r = n % 100;
  return n === 1 ? `${s} ${one}` : `${s}${n !== 0 && (r === 0 || r >= 20) ? " de" : ""} ${many}`;
};

export const nightRo = {
  nav: "Cluburi și petreceri",
  index: {
    h1: "Cluburi de noapte și locuri de petrecere în Cipru",
    seoTitle: "Cluburi de noapte în Cipru: Ayia Napa, Limassol și altele",
    desc: (n: S) => `${nr(n, "club sau loc de petrecere", "cluburi, baruri cu muzică electronică și locuri de petrecere în aer liber")} în Cipru: muzica, serile, intrarea și care rămân deschise iarna.`,
    lead: (n: S) => `Piața cluburilor din Ayia Napa vara, techno într-un bar din Limassol, o petrecere pe plajă la apus. Aici găsești ${nr(n, "club sau loc de petrecere", "cluburi și locuri de petrecere")}. Pentru fiecare: muzica, serile în care e deschis, cum intri și dacă merge și iarna.`,
    pickH: "Ce loc pentru ce",
    picks: [
      { t: "Piața din Ayia Napa, vara", p: "Din aprilie până în octombrie, cluburile și barurile de dans stau unul lângă altul în jurul pieței: Castle Club cu mai multe săli, Black n White pentru hip hop și RnB, Encore în aer liber și Pirates Inn. Cele mai multe se animă după miezul nopții.", to: ["castle-club", "black-n-white-ayia-napa", "encore-ayia-napa", "pirates-inn-ayia-napa"] },
      { t: "House și techno în oraș, tot anul", p: "Baruri mici cu DJ în orașul vechi din Limassol și un club de techno în Nicosia. Merg și iarna, iar în multe weekenduri vin DJ-i invitați din străinătate.", to: ["mason-limassol", "dusty-munky", "sousami-limassol", "maze-limassol", "sllip-nicosia"] },
      { t: "Nume mari și festivaluri", p: "Vechea cramă ETKO din Limassol găzduiește iarna seri cu DJ în Hangar, iar primăvara și toamna festivaluri în aer liber.", to: ["etko-limassol"] },
      { t: "Dans ziua, pe plajă", p: "Petreceri de duminică la Guaba în Limassol, petreceri cu spumă după-amiaza la Nissi Bay, house la apus la Tulum, lângă Protaras, și zile de techno în aer liber la Sandy Beach în Lempa.", to: ["guaba-limassol", "nissi-bay-beach-bar", "tulum-beach-bar", "sandy-beach-lempa"] },
      { t: "Rave-uri în aer liber", p: "Sacred Garden, lângă Pyrgos, ține rave-uri cu psytrance și techno de-a lungul anului, unele cu camping. Ghidul nostru despre anul petrecerilor trece în revistă seriile care se mută dintr-un loc în altul.", to: ["sacred-garden"] },
    ] as { t: S; p: S; to: S[] }[],
    filterH: "Arată locurile",
    count: (n: S) => `Locuri: ${n}`,
    all: "Toate",
    areaLabel: "Zonă",
    tagLabel: "Muzică și sezon",
    none: "Încă nu avem locuri de acest fel aici.",
    tableH: "Locurile, comparate",
    tableNote: "Serile și orele sunt de pe site-urile locurilor, de pe Google Maps sau din fișe verificate în decembrie 2026. Cluburile își schimbă serile după sezon și după eveniment, așa că verifică pe Instagram înainte să mergi. Apasă pe un nume ca să deschizi pagina locului.",
    cols: { name: "Loc", town: "Localitate", kind: "Tip", season: "Sezon", hours: "Seri și program", music: "Muzică" },
    faqH: "Cluburi de noapte în Cipru: întrebări",
    faq: [
      { q: "Când e sezonul petrecerilor în Cipru?", a: "Ayia Napa și cluburile de pe plajă merg din aprilie sau mai până în octombrie. Iarna petrecerile se mută în cluburile din Limassol și Nicosia, iar sezonul serilor mari cu DJ de la ETKO ține din noiembrie până în februarie." },
      { q: "Unde pot ieși iarna?", a: "În Limassol și Nicosia: Mason, Dusty Munky, Sousami, Maze, TZAR, S//IP și Hangarul de la ETKO. În Ayia Napa, Black n White și Encore sunt deschise în weekend. Bifează „Deschis iarna” în filtru." },
      { q: "Cât costă intrarea?", a: "La barurile cu DJ intrarea e adesea gratuită. Pentru serile cu DJ invitați, site-urile pe care le-am citit vindeau în 2026 bilete de la aproximativ 10 € la 30 €, iar la festivaluri mai scump. Fiecare pagină dă prețurile pe care le-am găsit, cu anul." },
      { q: "Ce vârstă trebuie să am?", a: "Cele mai multe evenimente cer 18+, iar The Castle Club cere 20+. Ia cu tine un act de identitate cu fotografie." },
      { q: "Sunt aici și cluburi din nordul Ciprului?", a: "Nu. Lista acoperă zonele controlate de Republica Cipru." },
    ] as QA[],
    howH: "Cum sunt făcute aceste pagini",
    how: [
      "Nu am fost în aceste locuri în numele portalului și nu le dăm note. Fiecare pagină adună ce scrie pe site-ul locului, pe site-urile de bilete, în știri și ce arată Google Maps. Toate sursele sunt trecute în josul fiecărei pagini.",
      "Includem cluburi de noapte, baruri cu muzică electronică și DJ, locuri în aer liber și cluburi de plajă cunoscute pentru petreceri. Barurile fără dans sunt în celelalte secțiuni de baruri. Cluburile de striptease și cabaretele nu sunt incluse.",
      "Am verificat fiecare loc în decembrie 2026 și am lăsat deoparte locurile care s-au închis. Lista acoperă zonele controlate de Republica Cipru.",
      "Fotografiile rămân pe Instagram. Postările apar pe pagină doar când apeși „Vezi postări de pe Instagram”; până atunci pagina nu încarcă nimic de pe Instagram.",
    ],
  },
  portal: {
    d: (n: S) => `Cluburi de noapte și locuri de petrecere, ${n} la număr: muzică, seri, intrare și sezonul de vară.`,
    k: "Cluburi și petreceri",
    h: "Unde să dansezi",
    s: (_n: S) => "cluburi și locuri de petrecere",
    p: (v: { n: S; year: S }) => `Cluburi de noapte, baruri cu muzică electronică și locuri în aer liber: ${v.n} în total, dintre care ${v.year} deschise tot anul. Pentru fiecare: muzica, serile în care e deschis și cum intri.`,
    cta: "Toate cluburile și petrecerile",
    alt: "Un bar luminat noaptea în Ayia Napa",
  },
  ui: {
    factsH: "Pe scurt",
    f: { kind: "Tip", music: "Muzică", entry: "Intrare", door: "Vârstă și ținută", hours: "Seri și program", season: "Sezon", phone: "Telefon", address: "Adresă" },
    kind: { club: "Club de noapte", electronic: "Bar cu muzică electronică", openair: "Loc în aer liber", beach: "Club de plajă cu petreceri", live: "Club cu muzică live" } as Record<S, S>,
    daily: "zilnic",
    hoursFrom: { site: "de pe site-ul locului", maps: "de pe Google Maps", listing: "din fișe, decembrie 2026" } as Record<S, S>,
    askHours: "Programul nu e publicat, verifică pe Instagram",
    season: { year: "Deschis tot anul", summer: "Doar în sezonul de vară", ask: "Sezon: verifică înainte" } as Record<S, S>,
    season1: { year: "Tot anul", summer: "Vara", ask: "Verifică înainte" } as Record<S, S>,
    yes: "Da",
    checked: (d: S) => `Verificat pe ${d}. Serile și line-up-urile se schimbă de la un sezon la altul, așa că verifică pe Instagram înainte să mergi.`,
    photosH: (n: S) => `${n} pe Instagram`,
    load: "Vezi postări de pe Instagram",
    own: "Postarea localului",
    guest: "Postarea unui client",
    frame: (by: S) => `Postare pe Instagram de la @${by}`,
    faqH: (n: S) => `${n}: întrebări`,
    sourcesH: "Surse",
    sourcesNote: "Nu am fost noi aici. Pagina e alcătuită din sursele de mai jos, cu cuvintele noastre.",
    kindSrc: {
      own: "pagina localului", official: "sursă oficială", map: "hartă", site: "site", instagram: "postare pe Instagram",
      review: "recenzie", guide: "ghid", listing: "fișă în catalog", news: "articol de presă",
    } as Record<S, S>,
    areas: { "ayia-napa": "Ayia Napa și Protaras", limassol: "Limassol", nicosia: "Nicosia", larnaca: "Larnaca", paphos: "Paphos" } as Record<S, S>,
    tags: { year: "Deschis iarna" } as Record<S, S>,
    music: { house: "House", techno: "Techno", rnb: "Hip hop și RnB", commercial: "Pop și hituri de dans", greek: "Muzică grecească", live: "Trupe live" } as Record<S, S>,
    map: "Deschide în Google Maps",
    moreH: "Alte cluburi și locuri de petrecere",
    allCta: "Toate cluburile și petrecerile",
    weatherLink: (n: S) => `Vremea în ${n} pe luni`,
  },
} satisfies NightDict;
