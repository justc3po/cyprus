// Car rental section, Romanian. Same keys and signatures as en.ts. As in ../ro.ts, place names are never declined:
// they only follow prepositions («în Larnaca», «la Aeroportul Paphos»), so they keep the form they arrive in.
// Months are lowercase inside sentences; prices are written "12,59 €". "Car rental" is «închirieri auto».
import type { RentDict, St, S, QA, Mt, Dp } from "./en";

const MN = ["Ianuarie", "Februarie", "Martie", "Aprilie", "Mai", "Iunie", "Iulie", "August", "Septembrie", "Octombrie", "Noiembrie", "Decembrie"];
const LC = MN.map((x) => x.toLowerCase());
const inM = (m: number) => `în ${LC[m]}`;
/** Romanian puts "de" between a number and its noun when the last two digits are 00 or 20–99: "504 mașini", "510 de mașini". */
const de = (x: number | string) => {
  const s = String(x);
  if (!/^\d+$/.test(s)) return s;
  const r = Number(s) % 100;
  return Number(s) !== 0 && (r === 0 || r >= 20) ? `${s} de` : s;
};
const zile = (x: number | string) => (String(x) === "1" ? "1 zi" : `${de(x)} zile`);
/** Count of cars: "1 mașină", "18 mașini", "510 de mașini". */
const cars = (x: number) => (x === 1 ? "1 mașină" : `${de(x)} mașini`);
/** "in X": airports take «la» («la Aeroportul Larnaca»), everything else «în». */
const at = (p: S) => (/^Aeroportul/.test(p) ? `la ${p}` : `în ${p}`);

/** `de` for numbers that arrive formatted ("1.234"). */
const deS = (s: S) => (de(s.replace(/[.\s]/g, "")).endsWith(" de") ? `${s} de` : s);

export const rentRo = {
  nav: "Închirieri auto",
  look: {
    navHub: "Închirieri auto",
    short: { "no-deposit": "Fără garanție", "no-credit-card": "Fără card de credit", automatic: "Automată" } as Record<string, S>,
    k: { towns: "Orașe", steps: "Cum funcționează", numbers: "În cifre", prices: "Prețuri", month: "Pe luni", supply: "Disponibilitate", terms: "Condiții", docs: "Documente", weather: "Vremea", faq: "Întrebări", rules: "Reguli" },
    carsMonthH: (place: S) => `Câte mașini sunt disponibile ${at(place)} în fiecare lună`,
    carsMonthNote: "Mașini în căutare pentru o închiriere de 7 zile care începe pe 15 ale fiecărei luni. Mai puține mașini pentru datele îndepărtate înseamnă că firmele nu le-au deschis încă.",
    about: "Un ghid al Ciprului: vremea pe orașe și luni și închirieri auto cu prețuri actuale de la firme locale prin Localrent.",
  },
  crumb: "Închirieri auto",
  /** HTML fragment added to the privacy page. */
  privacy: `<h2>Căutarea de închirieri auto</h2>
<p>Paginile de închirieri auto includ motorul de căutare <a href="https://www.localrent.com/" rel="noopener">Localrent</a>, încărcat de pe serverele Localrent. Cât timp îl folosești, Localrent îți vede adresa IP și poate stoca date în browserul tău, iar rezervările se fac la Localrent, conform propriilor condiții și propriei politici de confidențialitate. Celelalte pagini ale site-ului nu îl încarcă. Fotografiile mașinilor de pe aceste pagini se încarcă tot de pe serverele Localrent.</p>`,

  /* ---------- shared blocks ---------- */
  ui: {
    /** H1 of a town page */
    cityH1: (n: S) => `Închirieri auto în ${n}`,
    widgetH: "Caută și rezervă",
    widgetNote: "Prețuri și disponibilitate în timp real de la Localrent, care reunește firme locale de închirieri auto din Cipru. Plătești online 15–20% ca să rezervi, iar restul la preluarea mașinii.",
    fleetH: (place: S) => `Cele mai ieftine mașini ${at(place)}`,
    fleetNote: (date: S, days: number) => `Exemple dintr-o căutare pentru ${zile(days)}, începând cu ${date}. Căutarea de mai sus arată mereu prețurile de azi.`,
    perDay: "pe zi", from: "de la",
    seats: (n: number) => `${de(n)} locuri`, auto: "Automată", manual: "Manuală",
    deposit: (v: S) => `Garanție ${v} €`, noDeposit: "Fără garanție", noCard: "Fără card de credit", freeCancel: "Anulare gratuită", delivery: "Livrare gratuită",
    toSearch: "Verifică datele",
    statsH: (place: S) => `Închirieri auto ${at(place)} în cifre`,
    stats: { cars: "mașini în căutare", from: "cel mai mic preț pe zi", noDeposit: "fără garanție", noCard: "fără card de credit", automatic: "automate", freeCancel: "anulare gratuită" },
    classesH: "Prețuri pe clase de mașini",
    classes: { compact: "Economic", family: "Standard", suv: "SUV", premium: "Premium", minivan: "Monovolum", cabriolet: "Decapotabilă" },
    classCols: ["Clasa", "Mașini", "De la, € pe zi"],
    classCap: (place: S) => `${place}: numărul de mașini de închiriat și cel mai mic preț pe zi, pe clase`,
    monthsH: (place: S) => `Prețuri la închirieri auto ${at(place)} pe luni`,
    monthsNote: "Cel mai mic preț pe zi și numărul de mașini pentru o închiriere de 7 zile care începe pe 15 ale fiecărei luni. O liniuță înseamnă că prea puține firme au publicat deja prețuri pentru perioada respectivă.",
    monthCols: ["Luna", "Mașini", "De la, € pe zi"],
    monthCap: (place: S) => `${place}: cel mai mic preț de închiriere pe zi și numărul de mașini, pe luni`,
    weatherH: (place: S) => `Vremea ${at(place)}`,
    weatherLink: (place: S) => `Vremea ${at(place)} pe luni`,
    bestLink: "Cea mai bună perioadă pentru Cipru",
    citiesH: "Închirieri auto pe orașe",
    airportsH: "Aeroporturi",
    moreH: "Căutări populare",
    guidesH: "Înainte să pornești la drum",
    termsH: "Condiții de închiriere în Cipru",
    docsH: "Ce îți trebuie la preluare",
    stepsH: "Cum funcționează rezervarea",
    rulesH: "Condusul în Cipru: ce trebuie să știi",
    faqTitle: (place: S) => `Închirieri auto ${at(place)}: întrebări frecvente`,
    source: (date: S) => `Datele despre mașini: căutare Localrent din ${date}. Prețurile se schimbă zilnic; căutarea de pe această pagină le arată pe cele actuale.`,
    rentNear: (place: S) => `Închirieri auto în zona ${place}`,
    rentFrom: (town: S, from: S) => `${town}: mașini de la ${from} € pe zi`,
    /** The sample under every numbers block. `count` only for the whole island (largest single town search). */
    sample: (o: { date: S; pickup: S; days: number; offers: S; where: S; count?: S }) => `Căutare Localrent din ${o.date} pentru o închiriere de ${zile(o.days)} cu preluare pe ${o.pickup}: ${deS(o.offers)} oferte ${at(o.where)}. Procentele sunt calculate din aceste oferte.${o.count ? ` Numărul de mașini este cel al celei mai mari căutări dintr-un singur oraș (${o.count}), pentru că aceleași mașini sunt oferite în mai multe orașe.` : ""}`,
    methodLink: "Cum sunt calculate aceste cifre",
    dataLink: "Descarcă cifrele (CSV)",
    compareH: "Orașele din Cipru, comparate",
    compareNote: "Fiecare oraș este o căutare separată. Firmele livrează în toată insula, așa că aceeași mașină poate apărea în mai multe orașe.",
    compareSort: { cars: "Sortat după numărul de mașini.", noDeposit: "Sortat după ponderea mașinilor fără garanție.", noCard: "Sortat după ponderea mașinilor fără card de credit.", automatic: "Sortat după ponderea mașinilor automate." } as Record<string, S>,
    compareCols: ["Oraș", "Mașini", "De la, € pe zi", "Tipic, € pe zi", "Garanție, jumătate dintre mașini", "Fără garanție", "Fără card de credit", "Automate", "Anulare gratuită"],
    compareCap: (date: S) => `Închirieri auto în Cipru pe orașe: mașini în căutare, cel mai mic preț și prețul tipic (median) pe zi, garanția în care se încadrează jumătate dintre mașini și ponderea mașinilor cu fiecare condiție. Căutare Localrent din ${date}.`,
    deepH: (place: S) => `Cât costă de fapt o mașină închiriată ${at(place)}`,
    /** One paragraph an answer engine can quote. Leave out every clause whose value is null. */
    deep: (o: Dp) => [
      `Cea mai ieftină mașină ${at(o.place)} costă ${o.from} pe zi, dar oferta tipică (mediana) costă ${o.median} pe zi${o.p25 && o.p75 ? `, iar jumătate dintre oferte costă între ${o.p25} și ${o.p75}` : ""}.`,
      o.under30 && `${o.under30} dintre oferte costă cel mult ${o.thirty} pe zi.`,
      o.depositHalf && `La jumătate dintre mașini garanția este de cel mult ${o.depositHalf}${o.noDeposit ? `, iar ${o.noDeposit} nu cer deloc garanție` : ""}.`,
      o.yearHalf && `Jumătate dintre mașini sunt modele din ${o.yearHalf} sau mai noi.`,
      o.automatic && o.manual && `Prețul tipic al unei mașini automate este de ${o.automatic} pe zi, al uneia manuale de ${o.manual}.`,
      o.august && `Pentru o săptămână la jumătatea lui august, prețul tipic este de ${o.august} pe zi${o.ratio ? ` (×${o.ratio})` : ""}.`,
      o.full && `${o.full} dintre oferte includ în preț asigurarea completă.`,
      o.other && o.otherName && (o.airport ? `În orașul ${o.otherName} prețul tipic este de ${o.other}.` : `La ${o.otherName} prețul tipic este de ${o.other}.`),
    ].filter(Boolean).join(" "),
    deepCards: { median: "preț tipic pe zi", middle: "jumătatea din mijloc a ofertelor", deposit: "garanție, jumătate dintre mașini", year: "jumătate dintre mașini sunt din", august: "tipic în august", manual: "manuală, preț tipic" },
    deepNote: "Tipic = mediana: jumătate dintre oferte costă mai puțin, jumătate mai mult. Aceeași căutare ca mai sus.",
    atMost: (v: S) => `cel mult ${v}`,
    orNewer: (y: S) => `${y} sau mai noi`,
  },
  /** Country-wide rental terms (Localrent terms for Cyprus). */
  terms: [
    "În Cipru se circulă pe partea stângă; mașinile de închiriat au volanul pe dreapta.",
    "Perioada minimă de închiriere este de 24 de ore; o zi începută se plătește ca zi întreagă.",
    "Politica de carburant: returnezi mașina cu același nivel de combustibil ca la preluare.",
    "Asigurarea standard nu acoperă roțile, partea inferioară a mașinii, parbrizul și interiorul.",
    "După un accident, sună imediat firma de închiriere și cere un raport al poliției; altfel asigurarea nu mai este valabilă.",
    "Mașinile închiriate pot circula doar pe drumuri asfaltate. Drumurile de pământ sunt interzise, inclusiv în peninsula Akamas, defileul Avakas, golful Lara, Laguna Albastră, Băile lui Adonis și pe pistele din parcul național Capul Greco.",
    "Mașina închiriată nu poate fi dusă în nordul Ciprului.",
    "Amenzile, parcarea și carburantul sunt plătite de șofer.",
  ],
  docs: [
    "Un permis de conducere național cu datele scrise în caractere latine, valabil până la sfârșitul închirierii. Nu se acceptă copii sau permise digitale.",
    "Un permis de conducere internațional, dacă permisul tău este valabil doar în țara care l-a emis.",
    "Un card de credit fizic pe numele șoferului principal, dacă mașina rezervată îl cere; unele firme acceptă card de debit sau garanție în numerar, după cum scrie în ofertă.",
    "Vârsta minimă și vechimea minimă a permisului sunt stabilite pentru fiecare mașină și apar în fiecare ofertă.",
  ],
  steps: [
    "Alege datele și locul de preluare: aeroportul, un birou de închirieri sau livrarea la hotel.",
    "Compară mașinile după prețul total, garanție, asigurare și după cum e nevoie sau nu de card de credit.",
    "Rezervă online și plătește 15–20% din preț; restul îl plătești firmei de închiriere la preluare.",
    "Anulare gratuită cu până la 7 zile înainte de preluare (30 de zile pentru mașinile de lux și decapotabile) sau cu până la 24 de ore înainte, dacă alegi opțiunea de anulare gratuită.",
  ],
  rules: [
    "Circulă pe stânga. Sensurile giratorii se parcurg în sensul acelor de ceasornic, iar mașinile aflate deja în giratoriu au prioritate.",
    "Limite de viteză: 100 km/h pe autostradă (minimum 65), 80 km/h pe celelalte drumuri, 50 km/h în localități, dacă indicatoarele nu arată altfel. Camerele de viteză sunt frecvente.",
    "Centura de siguranță este obligatorie în față și în spate; copiii mici au nevoie de scaun auto. Telefonul la volan se poate folosi doar cu sistem hands-free.",
    "Limitele de alcool la volan sunt stricte, iar controalele în trafic sunt frecvente.",
    "Indicatoarele rutiere sunt în greacă și engleză. Mașinile închiriate au numere de înmatriculare roșii.",
    "Multe benzinării trec noaptea și duminica pe automate care acceptă card și numerar.",
  ],

  /* ---------- pages ---------- */
  hub: {
    seoTitle: "Închirieri auto Cipru: prețuri pe orașe și luni",
    h1: "Închirieri auto în Cipru",
    desc: (o: St) => `Închirieri auto în Cipru de la ${o.from} €/zi: ${cars(o.count)} de la firme locale, preluare la aeroportul Larnaca sau Paphos, fără garanție și automate, prețuri pe luni.`,
    lead: (o: St) => `${cars(o.count)} de la firme locale de închirieri din tot Ciprul, de la ${o.from} € pe zi. Le poți prelua la aeroportul Larnaca sau Paphos, de la un birou de închirieri sau cu livrare la hotel.`,
    body: `
<h2>De ce să închiriezi o mașină în Cipru</h2>
<p>Autobuzele leagă principalele orașe, dar la plaje, în satele de munte și la siturile arheologice ajungi mult mai ușor cu propria mașină. Autostrăzile leagă Paphos, Limassol, Larnaca, Nicosia și Ayia Napa, așa că tot sudul insulei e la cel mult două ore de mers cu mașina, iar munții Troodos sunt la mai puțin de o oră de Limassol.</p>
<h2>Unde preiei mașina</h2>
<p>Cei mai mulți turiști preiau mașina la aeroport: Larnaca (LCA) deservește estul și Nicosia, iar Paphos (PFO) vestul. La Larnaca găsești mai multe mașini. Limassol nu are aeroport, dar se află între cele două, așa că oricare variantă e bună. În stațiuni precum Ayia Napa, Protaras și Coral Bay, multe firme livrează mașina la hotel.</p>
<h2>Ce să verifici înainte de rezervare</h2>
<p>Compară prețul total, nu tariful pe zi, și uită-te la garanție, la nivelul asigurării și la cerința de card de credit. Mașinile de aici au volanul pe dreapta, așa că, dacă nu ești obișnuit să conduci pe stânga, o mașină automată îți ușurează mult primele zile.</p>`,
    faq: (o: St): QA[] => [
      { q: "Cât costă să închiriezi o mașină în Cipru?", a: `Cele mai ieftine mașini pornesc de la circa ${o.from} € pe zi, la o închiriere de o săptămână.${o.low && o.high ? ` Prețurile sunt cele mai mici ${inM(o.low.m)} (de la ${o.low.from} €) și cele mai mari ${inM(o.high.m)} (de la ${o.high.from} €).` : ""} Pentru iulie și august, rezervă din timp.` },
      { q: "Pot închiria o mașină în Cipru fără card de credit?", a: `Da: ${o.noCard} dintre mașinile din căutare nu necesită card de credit, iar ${o.noDeposit} nu cer deloc garanție. Oferta arată cum se poate plăti garanția.` },
      { q: "Pe ce parte a drumului se circulă în Cipru?", a: "Pe stânga, ca în Marea Britanie, iar mașinile de închiriat au volanul pe dreapta. Dacă nu ești obișnuit, alege o mașină automată, ca să nu schimbi vitezele cu mâna stângă." },
      { q: "Pot merge cu mașina închiriată în nordul Ciprului?", a: "Nu cu o mașină rezervată prin Localrent: condițiile de închiriere nu permit trecerea în nord. Poți traversa pe jos în Nicosia sau poți închiria separat o mașină în nord." },
      { q: "Ce îmi trebuie ca să închiriez o mașină în Cipru?", a: "Un permis de conducere valabil, cu caractere latine, un permis de conducere internațional dacă permisul tău e valabil doar în țara ta și cardul de plată cerut în ofertă. Limitele de vârstă și de vechime a permisului sunt indicate pentru fiecare mașină." },
    ],
  },

  /** Town pages. Each body is unique: what the town is like to drive in and where to go from it. */
  city: {
    larnaca: {
      seoTitle: "Închirieri auto Larnaca: aeroport și oraș, prețuri",
      desc: (o: St) => `Închirieri auto în Larnaca de la ${o.from} € pe zi: ${cars(o.count)}, preluare la aeroportul Larnaca sau în oraș, fără garanție și automate, prețuri pe luni.`,
      lead: (o: St) => `Larnaca are cea mai mare ofertă de mașini de închiriat din Cipru: ${cars(o.count)}, de la ${o.from} € pe zi. Cele mai multe se preiau la aeroport, la 5 km de centrul orașului.`,
      body: `
<h2>Cum se conduce în Larnaca și împrejurimi</h2>
<p>Larnaca e un oraș compact, în care se conduce ușor: aeroportul se află la 5 km sud-vest de faleză, iar autostrada A3 trece pe la nord de oraș. În centru, străzile din jurul promenadei Finikoudes și al Bisericii Sfântul Lazăr sunt înguste, iar seara locurile de parcare se ocupă repede, așa că folosește parcările municipale de pe faleză.</p>
<h2>Unde poți merge din Larnaca</h2>
<p>Ayia Napa și Protaras sunt la circa 45 de minute spre est pe A3, Nicosia la circa 40 de minute spre nord pe A2, iar Limassol la circa 50 de minute spre vest. Mai aproape sunt Lacul Sărat și Hala Sultan Tekke, pe drumul spre aeroport, unde flamingii iernează din noiembrie până în martie, satul dantelelor Lefkara, pe dealuri, și plajele din Mazotos și Kiti, spre sud-vest.</p>`,
      faq: (o: St): QA[] => [
        { q: "Cât costă închirierea unei mașini în Larnaca?", a: `De la circa ${o.from} € pe zi, la o închiriere de o săptămână; în căutarea noastră erau disponibile ${cars(o.count)}.${o.high ? ` Prețurile ating maximul ${inM(o.high.m)} (de la ${o.high.from} € pe zi).` : ""}` },
        { q: "E mai bine să preiau mașina la aeroportul Larnaca sau în oraș?", a: "La aeroport sunt mai multe mașini și scapi de taxiul până în oraș; multe firme livrează gratuit mașina și la hotelurile din Larnaca. Compară în căutare prețul total pentru ambele puncte de preluare." },
        { q: "Cât durează drumul din Larnaca până la Ayia Napa, Limassol sau Paphos?", a: "Circa 45 de minute până la Ayia Napa, 40 de minute până la Nicosia, 50 de minute până la Limassol și aproximativ 1 oră și 40 de minute până la Paphos, totul pe autostradă." },
      ],
    },
    paphos: {
      seoTitle: "Închirieri auto Paphos: aeroport, Coral Bay, prețuri",
      desc: (o: St) => `Închirieri auto în Paphos de la ${o.from} € pe zi: ${cars(o.count)}, preluare la aeroportul Paphos, în oraș sau livrare în Coral Bay, fără garanție, automate.`,
      lead: (o: St) => `${cars(o.count)} de închiriat în Paphos, de la ${o.from} € pe zi, cu preluare la aeroportul Paphos, la 15 km de oraș, sau cu livrare la hotel în Kato Paphos, Coral Bay ori Peyia.`,
      body: `
<h2>Cum se conduce în Paphos și împrejurimi</h2>
<p>Paphos se întinde de-a lungul coastei: portul și Kato Paphos, cu mozaicurile și Mormintele Regilor, sunt lângă mare, orașul vechi e sus, pe deal, iar hotelurile se înșiră spre nord, până la Coral Bay. Cu o mașină economisești multe drumuri cu taxiul. Autostrada A6 începe la est de oraș și ajunge la Limassol în circa 45 de minute.</p>
<h2>Unde poți merge din Paphos</h2>
<p>Stânca Afroditei e la 25 km spre est, pe vechiul drum de coastă, Coral Bay la 12 km spre nord, iar Polis și Latchi la circa 45 de minute spre nord, peste dealuri. În peninsula Akamas, în defileul Avakas și în golful Lara se ajunge doar pe drumuri de pământ, pe care mașinile închiriate nu au voie să circule: parchează unde se termină asfaltul sau mergi într-un tur cu jeepul. Podgoriile de pe dealurile din jurul orașului Paphos și munții Troodos sunt la cel mult o oră.</p>`,
      faq: (o: St): QA[] => [
        { q: "Cât costă închirierea unei mașini în Paphos?", a: `De la circa ${o.from} € pe zi, la o închiriere de o săptămână, cu ${cars(o.count)} în căutarea noastră.${o.low ? ` Cea mai ieftină lună este ${LC[o.low.m]} (de la ${o.low.from} € pe zi).` : ""}` },
        { q: "Pot merge cu mașina închiriată în peninsula Akamas sau la Laguna Albastră?", a: "Doar până unde se termină drumul asfaltat. Condițiile de închiriere interzic drumurile de pământ, inclusiv Akamas, defileul Avakas, golful Lara și Laguna Albastră; daunele produse acolo nu sunt asigurate." },
        { q: "La ce distanță e aeroportul Paphos de orașul Paphos și de Coral Bay?", a: "La circa 15 km de orașul Paphos și la 25 km de Coral Bay: între 20 și 30 de minute cu mașina." },
      ],
    },
    limassol: {
      seoTitle: "Închirieri auto Limassol: prețuri, livrare, sfaturi",
      desc: (o: St) => `Închirieri auto în Limassol de la ${o.from} € pe zi: ${cars(o.count)} cu livrare la hotel sau preluare de la birou, între aeroporturile Larnaca și Paphos.`,
      lead: (o: St) => `${cars(o.count)} de închiriat în Limassol, de la ${o.from} € pe zi. Orașul nu are aeroport, așa că majoritatea firmelor livrează mașina la hotel sau la marina orașului.`,
      body: `
<h2>Cum se conduce în Limassol și împrejurimi</h2>
<p>Limassol este cel mai aglomerat oraș al insulei, iar la orele de vârf se circulă greu pe drumul de pe faleză și prin centru. Hotelurile se înșiră pe 15 km de coastă, așa că mașina e utilă ca să ajungi în orașul vechi, la castel și la marina. Aeroportul Larnaca e la circa 50 de minute pe A1 și A5, iar aeroportul Paphos la circa 45 de minute pe A6.</p>
<h2>Unde poți merge din Limassol</h2>
<p>Situl antic Kourion și plaja de sub el sunt la 20 de minute spre vest, iar munții Troodos la mai puțin de o oră spre nord: Platres, Kakopetria și bisericile pictate sunt o excursie de o zi foarte reușită, iar vara e simțitor mai răcoare acolo. Pe drum se află satele viticole din jurul Omodos și din regiunea Commandaria. Nicosia e la circa 50 de minute pe A1.</p>`,
      faq: (o: St): QA[] => [
        { q: "Cât costă închirierea unei mașini în Limassol?", a: `De la circa ${o.from} € pe zi, la o închiriere de o săptămână; căutarea noastră a găsit ${cars(o.count)}.` },
        { q: "Care aeroport e mai aproape de Limassol, Larnaca sau Paphos?", a: "Distanțele sunt asemănătoare: circa 45 de minute până la Paphos și 50 de minute până la Larnaca. Larnaca are mai multe zboruri și mai multe mașini de închiriat; poți cere și livrarea mașinii la hotelul din Limassol." },
        { q: "Pot merge din Limassol în munții Troodos cu o mașină mică?", a: "Da. Drumurile spre Platres, piața Troodos și Kakopetria sunt asfaltate și pline de serpentine; merge orice mașină, dar un motor mai puternic ajută la urcare." },
      ],
    },
    "ayia-napa": {
      seoTitle: "Închirieri auto Ayia Napa: prețuri, livrare la hotel",
      desc: (o: St) => `Închirieri auto în Ayia Napa de la ${o.from} € pe zi: ${cars(o.count)} cu livrare la hotel sau preluare la aeroportul Larnaca, aflat la 45 de minute.`,
      lead: (o: St) => `${cars(o.count)} de închiriat în Ayia Napa, de la ${o.from} € pe zi, de obicei cu livrare la hotel. Aeroportul Larnaca e la circa 45 de minute pe A3.`,
      body: `
<h2>Cum se conduce în Ayia Napa și împrejurimi</h2>
<p>Ayia Napa e mică, iar seara centrul din jurul pieței mănăstirii e plin de pietoni, așa că e mai bine să lași mașina la hotel. Mașina merită pentru plaje: Nissi, Makronissos, Konnos și golfulețele spre Protaras sunt împrăștiate de-a lungul coastei.</p>
<h2>Unde poți merge din Ayia Napa</h2>
<p>Capul Greco e la 15 minute spre est, cu peșteri marine și puncte de belvedere la care ajungi pe drumuri asfaltate; pistele de pământ de acolo sunt interzise mașinilor închiriate. Protaras și Fig Tree Bay sunt la 20 de minute, Larnaca la 45 de minute, iar Nicosia la circa o oră. Dacă ieși seara în oraș, ține minte că poliția face des controale pentru alcool la volan.</p>`,
      faq: (o: St): QA[] => [
        { q: "Cât costă închirierea unei mașini în Ayia Napa?", a: `De la circa ${o.from} € pe zi, la o închiriere de o săptămână, cu ${cars(o.count)} în căutarea noastră. Multe firme livrează gratuit mașina la hotelurile din Ayia Napa.` },
        { q: "Pot explora Capul Greco cu o mașină închiriată?", a: "Da, pe drumurile asfaltate spre punctele de belvedere și peșterile marine. Pistele de pământ din parcul național Capul Greco sunt interzise prin condițiile de închiriere." },
        { q: "Să preiau mașina la aeroportul Larnaca sau s-o primesc la hotel în Ayia Napa?", a: "Dacă ai nevoie de mașină din prima zi, preia-o de la aeroport, aflat la 45 de minute. Dacă o vrei doar pentru câteva zile, livrarea la hotel pentru acele zile te scutește de costul transferului." },
      ],
    },
    protaras: {
      seoTitle: "Închirieri auto Protaras: prețuri, livrare la hotel",
      desc: (o: St) => `Închirieri auto în Protaras de la ${o.from} € pe zi: ${cars(o.count)} livrate la hotelurile din Protaras și Paralimni sau preluate la aeroportul Larnaca.`,
      lead: (o: St) => `${cars(o.count)} de închiriat în Protaras, de la ${o.from} € pe zi, livrate la hotelurile din Protaras, Pernera și Kapparis sau preluate la aeroportul Larnaca, aflat la circa 50 de minute.`,
      body: `
<h2>Cum se conduce în Protaras și împrejurimi</h2>
<p>Protaras este o stațiune liniștită, pentru familii, întinsă de-a lungul coastei la nord de Capul Greco, cu Paralimni puțin mai spre interior. Hotelurile și plajele se înșiră de-a lungul unui singur drum lung, așa că te deplasezi ușor; doar vara, lângă Fig Tree Bay, e greu de găsit loc de parcare.</p>
<h2>Unde poți merge din Protaras</h2>
<p>Golful Konnos și punctele de belvedere de la Capul Greco sunt la 10 minute spre sud, iar Ayia Napa la 20 de minute. La nord de Protaras se vede, dincolo de linia de demarcație, cartierul împrejmuit Varosha din Famagusta; o mașină închiriată în sud nu poate trece în nord, așa că acolo se ajunge pe jos sau cu un tur organizat. Larnaca e la circa 50 de minute, iar Nicosia la circa o oră.</p>`,
      faq: (o: St): QA[] => [
        { q: "Cât costă închirierea unei mașini în Protaras?", a: `De la circa ${o.from} € pe zi, la o închiriere de o săptămână; căutarea noastră a găsit ${cars(o.count)}.` },
        { q: "Pot merge cu mașina din Protaras la Famagusta?", a: "Nu cu o mașină închiriată în sud prin Localrent: condițiile de închiriere nu permit trecerea în nordul Ciprului." },
        { q: "Merită o mașină în Protaras?", a: "Pentru plaja de lângă hotel, nu. Pentru Capul Greco, Ayia Napa, Larnaca sau munte, da, iar de multe ori ajung câteva zile de închiriere cu livrare la hotel." },
      ],
    },
    nicosia: {
      seoTitle: "Închirieri auto Nicosia: prețuri, parcare, sfaturi",
      desc: (o: St) => `Închirieri auto în Nicosia de la ${o.from} € pe zi: ${cars(o.count)} la birouri sau cu livrare, la 40 de minute de aeroportul Larnaca. Parcare, orașul vechi, excursii.`,
      lead: (o: St) => `${cars(o.count)} de închiriat în Nicosia, de la ${o.from} € pe zi. Capitala se află în interiorul insulei, la 40 de minute de aeroportul Larnaca pe A2.`,
      body: `
<h2>Cum se conduce în Nicosia</h2>
<p>Orașul vechi din interiorul zidurilor venețiene se vizitează cel mai bine pe jos: lasă mașina într-una dintre parcările de lângă ziduri și intră pe jos. Strada Ledra duce la punctul de trecere pietonal spre partea de nord a orașului. În afara zidurilor, Nicosia este un oraș modern și întins, cu șosele de centură și trafic intens la orele de vârf. Vara este cel mai cald loc de pe insulă, așa că verifică dacă merge aerul condiționat când preiei mașina.</p>
<h2>Unde poți merge din Nicosia</h2>
<p>Toate autostrăzile pornesc de aici: Larnaca e la 40 de minute, Limassol la 50 de minute, iar Ayia Napa la circa o oră. Munții Troodos, cu Kakopetria și bisericile pictate din valea Solea, sunt la circa o oră spre vest, iar mănăstirea Machairas la circa 45 de minute spre sud-vest.</p>`,
      faq: (o: St): QA[] => [
        { q: "Cât costă închirierea unei mașini în Nicosia?", a: `De la circa ${o.from} € pe zi, la o închiriere de o săptămână, cu ${cars(o.count)} în căutarea noastră.` },
        { q: "Unde pot parca în orașul vechi din Nicosia?", a: "În parcările de-a lungul zidurilor venețiene; străzile din interiorul zidurilor sunt înguste, iar multe sunt pietonale." },
        { q: "Pot merge cu mașina închiriată în Nicosia de Nord?", a: "Nu: condițiile de închiriere Localrent nu permit ieșirea cu mașina în nordul Ciprului. Treci în schimb pe jos, pe strada Ledra." },
      ],
    },
  } as Record<string, { seoTitle: S; desc: (o: St) => S; lead: (o: St) => S; body: S; faq: (o: St) => QA[] }>,

  airport: {
    "larnaca-airport": {
      name: "Aeroportul Larnaca",
      seoTitle: "Închirieri auto Aeroportul Larnaca (LCA): prețuri",
      desc: (o: St) => `Închirieri auto la Aeroportul Larnaca (LCA) de la ${o.from} € pe zi: ${cars(o.count)} de la firme locale, întâmpinare la sosiri, fără garanție, automate.`,
      lead: (o: St) => `${cars(o.count)} la Aeroportul Internațional Larnaca (LCA), de la ${o.from} € pe zi. Majoritatea firmelor locale te întâmpină la sosiri sau te așteaptă la biroul de lângă parcările terminalului.`,
      body: `
<h2>Preluarea mașinii la aeroportul Larnaca</h2>
<p>Larnaca este principalul aeroport al insulei, la 5 km de orașul Larnaca. Firmele locale fie te întâmpină în sala de sosiri cu o pancartă cu numele tău, fie au un birou lângă parcările terminalului; voucherul de rezervare îți spune care variantă se aplică. Pregătește permisul, pașaportul și cardul de plată cerut în ofertă și verifică împreună cu agentul dacă mașina are zgârieturi înainte să pleci.</p>
<h2>De la aeroport</h2>
<p>Drumul de ieșire din aeroport se leagă de autostrada A3: Ayia Napa și Protaras sunt la circa 45–50 de minute spre est, Limassol la 50 de minute spre vest, Nicosia la 40 de minute spre nord pe A2, iar Paphos la circa 1 oră și 40 de minute. Orașul Larnaca e la 10 minute.</p>`,
      faq: (o: St): QA[] => [
        { q: "Cât costă închirierea unei mașini la aeroportul Larnaca?", a: `De la circa ${o.from} € pe zi, la o închiriere de o săptămână; în căutarea noastră erau disponibile la aeroport ${cars(o.count)}.` },
        { q: "Unde mă întâlnesc cu firma de închiriere la aeroportul Larnaca?", a: "Fie în sala de sosiri, unde agentul te așteaptă cu o pancartă cu numele tău, fie la biroul firmei de lângă parcările terminalului. Voucherul primit după rezervare îți spune unde și îți dă numărul de telefon." },
        { q: "Pot returna mașina la aeroportul Paphos?", a: "Unele firme permit returnarea la celălalt aeroport, contra unei taxe; alege în căutare alt punct de returnare ca să vezi ce mașini permit asta." },
      ],
    },
    "paphos-airport": {
      name: "Aeroportul Paphos",
      seoTitle: "Închirieri auto Aeroportul Paphos (PFO): prețuri",
      desc: (o: St) => `Închirieri auto la Aeroportul Paphos (PFO) de la ${o.from} € pe zi: ${cars(o.count)} de la firme locale, preluare la sosiri, fără garanție, automate.`,
      lead: (o: St) => `${cars(o.count)} la Aeroportul Internațional Paphos (PFO), de la ${o.from} € pe zi, cu preluare la sosiri, la 15 km de orașul Paphos.`,
      body: `
<h2>Preluarea mașinii la aeroportul Paphos</h2>
<p>Aeroportul Paphos e mic, iar agenții firmelor de închiriere te întâmpină în sala de sosiri sau la ghișeele de lângă ieșire; voucherul îți spune unde. Zborurile charter aterizează adesea târziu, așa că trece numărul zborului la rezervare, ca agentul să te aștepte dacă zborul întârzie.</p>
<h2>De la aeroport</h2>
<p>Orașul Paphos e la circa 20 de minute, Coral Bay și Peyia la 30 de minute, iar Polis și Latchi la circa o oră. Limassol e la 45 de minute spre est pe A6, Larnaca la circa 1 oră și 40 de minute, iar munții Troodos la aproximativ 1 oră și 15 minute.</p>`,
      faq: (o: St): QA[] => [
        { q: "Cât costă închirierea unei mașini la aeroportul Paphos?", a: `De la circa ${o.from} € pe zi, la o închiriere de o săptămână; în căutarea noastră erau disponibile la aeroport ${cars(o.count)}.` },
        { q: "Ce se întâmplă dacă zborul meu spre Paphos are întârziere?", a: "Trece numărul zborului în rezervare. Agenții urmăresc sosirile, iar pe voucher găsești numărul de telefon al firmei, dacă aterizezi foarte târziu." },
        { q: "La ce distanță e aeroportul Paphos de Coral Bay și Polis?", a: "Circa 30 de minute până la Coral Bay și o oră până la Polis și Latchi." },
      ],
    },
  } as Record<string, { name: S; seoTitle: S; desc: (o: St) => S; lead: (o: St) => S; body: S; faq: (o: St) => QA[] }>,

  landing: {
    "no-deposit": {
      name: "Închirieri auto fără garanție",
      seoTitle: "Închirieri auto fără garanție în Cipru: prețuri",
      desc: (o: St) => `Închirieri auto în Cipru fără garanție: ${o.noDeposit} din cele ${cars(o.count)} nu cer deloc garanție. Prețuri, ce să verifici și cum funcționează asigurarea.`,
      lead: (o: St) => `${o.noDeposit} dintre mașinile de închiriat din Cipru nu cer deloc garanție. Căutarea de mai jos arată doar aceste mașini.`,
      body: `
<h2>Cum funcționează închirierea fără garanție</h2>
<p>De obicei, firma de închiriere blochează o garanție pe cardul tău la preluare și o deblochează după ce mașina e returnată fără daune. La o ofertă fără garanție nu se blochează nimic, ceea ce ajută dacă ai doar un card de debit sau o limită mică pe card. Firma își acoperă riscul prin asigurarea inclusă în preț, așa că aceste mașini sunt de obicei puțin mai scumpe pe zi.</p>
<h2>Ce să verifici</h2>
<p>Citește ce acoperă asigurarea: în Cipru, asigurarea standard nu include roțile, partea inferioară a mașinii, parbrizul și interiorul, iar drumurile de pământ sunt complet interzise. Returnează mașina cu același nivel de combustibil și fă fotografii la preluare și la predare.</p>`,
      faq: (o: St): QA[] => [
        { q: "Pot închiria o mașină în Cipru fără garanție?", a: `Da: ${o.noDeposit} din cele ${cars(o.count)} din căutarea noastră nu cer deloc garanție.` },
        { q: "De ce unele oferte au garanție zero și altele nu?", a: "Firmele care renunță la garanție includ riscul în asigurare și în preț. Altele cer o garanție blocată pe un card de credit și deblocată după închiriere." },
      ],
    },
    "no-credit-card": {
      name: "Închirieri auto fără card de credit",
      seoTitle: "Închirieri auto în Cipru fără card de credit",
      desc: (o: St) => `Închiriază o mașină în Cipru fără card de credit: ${o.noCard} din cele ${cars(o.count)} acceptă card de debit sau garanție cash. Prețuri și ce să iei cu tine.`,
      lead: (o: St) => `${o.noCard} dintre mașinile de închiriat din Cipru pot fi preluate fără card de credit. Căutarea de mai jos arată doar aceste mașini.`,
      body: `
<h2>Închirierea fără card de credit</h2>
<p>Multe lanțuri internaționale de închirieri cer neapărat un card de credit cu cifre în relief pe numele șoferului principal. Firmele locale din Cipru sunt adesea mai flexibile: oferta arată dacă acceptă card de debit sau iau garanția în numerar. Indiferent de metodă, cardul sau banii trebuie să fie ai șoferului principal, iar cardul trebuie să fie fizic.</p>
<h2>Ce să iei cu tine</h2>
<p>Permisul de conducere cu caractere latine, pașaportul sau cartea de identitate și cardul sau numerarul pentru garanția indicată în ofertă. Dacă oferta spune „fără garanție”, la preluare plătești doar restul prețului de închiriere.</p>`,
      faq: (o: St): QA[] => [
        { q: "Pot închiria o mașină în Cipru cu card de debit?", a: `Adesea, da: ${o.noCard} din cele ${cars(o.count)} din căutarea noastră nu necesită card de credit. Oferta arată dacă se acceptă card de debit sau garanție în numerar.` },
        { q: "Cardul trebuie să fie pe numele meu?", a: "Da, pe numele șoferului principal, și trebuie să fie fizic: cardurile digitale din telefon nu sunt acceptate." },
      ],
    },
    automatic: {
      name: "Închirieri auto cu cutie automată",
      seoTitle: "Închirieri auto cu cutie automată în Cipru: prețuri",
      desc: (o: St) => `Mașini cu cutie automată de închiriat în Cipru: ${o.automatic} din cele ${cars(o.count)}, de la mașini mici de oraș la SUV-uri. De ce ajută la circulația pe stânga.`,
      lead: (o: St) => `${o.automatic} dintre mașinile de închiriat din Cipru au cutie automată. Căutarea de mai jos arată doar mașini automate.`,
      body: `
<h2>De ce o mașină automată în Cipru</h2>
<p>În Cipru se circulă pe stânga, iar mașinile de închiriat au volanul pe dreapta. Dacă ești obișnuit să conduci pe dreapta, cutia automată te scapă de partea cea mai grea, schimbatul vitezelor cu mâna stângă, și te lasă să te concentrezi pe circulația pe stânga și pe sensurile giratorii parcurse în sensul acelor de ceasornic. Pe drumurile de munte din Troodos și pe dealurile din jurul orașului Paphos ai și multe porniri din rampă.</p>
<h2>Sfaturi pentru rezervare</h2>
<p>În Cipru, mașinile automate sunt majoritare, dar vara cele mai ieftine modele mici se rezervă primele. Verifică tipul cutiei de viteze în ofertă: căutarea de mai jos arată deja doar mașini automate.</p>`,
      faq: (o: St): QA[] => [
        { q: "Sunt frecvente mașinile automate de închiriat în Cipru?", a: `Da: ${o.automatic} din cele ${cars(o.count)} din căutarea noastră au cutie automată.` },
        { q: "E greu să conduci pe stânga?", a: "Prima oră cere concentrare, mai ales în sensurile giratorii, care se parcurg în sensul acelor de ceasornic. O mașină automată și un prim drum scurt în afara orașului fac lucrurile mai ușoare." },
      ],
    },
  } as Record<string, { name: S; seoTitle: S; desc: (o: St) => S; lead: (o: St) => S; body: S; faq: (o: St) => QA[] }>,

  guide: {
    "driving-in-cyprus": {
      name: "Condusul în Cipru",
      seoTitle: "Condusul în Cipru: reguli de circulație, drumuri, sfaturi",
      desc: "Condusul în Cipru: circulația pe stânga, limite de viteză, giratorii, parcare, carburant, drumuri interzise mașinilor închiriate și ce faci după un accident.",
      lead: "În Cipru se conduce ușor după ce te obișnuiești cu circulația pe stânga. Iată regulile, drumurile și condițiile de închiriere care contează.",
      body: `
<h2>Circulația pe stânga</h2>
<p>În Cipru se circulă pe stânga, iar mașinile au volanul pe dreapta. Sensurile giratorii se parcurg în sensul acelor de ceasornic; mașinile aflate deja în giratoriu au prioritate. Pe autostradă, banda din stânga este pentru mers, iar cea din dreapta pentru depășire.</p>
<h2>Limite de viteză și controale</h2>
<p>Limitele sunt de 100 km/h pe autostradă, cu un minimum de 65 km/h, 80 km/h pe celelalte drumuri și 50 km/h în localități, dacă indicatoarele nu arată altfel. Camerele de viteză fixe și mobile sunt frecvente, la fel și controalele poliției pentru alcool, centura de siguranță și folosirea telefonului.</p>
<h2>Drumurile</h2>
<p>Autostrăzile leagă Paphos, Limassol, Nicosia, Larnaca și Ayia Napa. Drumurile de munte din Troodos sunt asfaltate, dar înguste și cu multe serpentine. Mașinile închiriate pot circula doar pe drumuri asfaltate: peninsula Akamas, defileul Avakas, golful Lara, Laguna Albastră, Băile lui Adonis și pistele din parcul Capul Greco sunt interzise, iar asigurarea nu acoperă daunele produse acolo.</p>
<h2>Parcare și carburant</h2>
<p>În centrele orașelor folosește parcările municipale; liniile galbene de la marginea trotuarului înseamnă că parcarea e interzisă. Multe benzinării funcționează noaptea și duminica cu automate care acceptă card și numerar.</p>
<h2>După un accident</h2>
<p>Sună imediat firma de închiriere și cere un raport al poliției: fără el, asigurarea nu se aplică. Nu muta mașina înainte să vină poliția, decât dacă blochează periculos traficul.</p>`,
      faq: [
        { q: "E greu să conduci în Cipru?", a: "Nu, după ce te obișnuiești cu circulația pe stânga. Autostrăzile sunt bune, indicatoarele sunt în greacă și engleză, iar o mașină automată face primele zile mai ușoare." },
        { q: "Care sunt limitele de viteză în Cipru?", a: "100 km/h pe autostradă (minimum 65 km/h), 80 km/h pe celelalte drumuri și 50 km/h în localități, dacă indicatoarele nu arată altfel." },
        { q: "Pot merge cu mașina închiriată pe drumuri de pământ în Cipru?", a: "Nu. Condițiile de închiriere permit doar drumurile asfaltate și numesc explicit peninsula Akamas, defileul Avakas, golful Lara, Laguna Albastră, Băile lui Adonis și pistele de la Capul Greco." },
      ],
    },
    "north-cyprus": {
      name: "Mașina închiriată și nordul Ciprului",
      seoTitle: "Poți trece cu mașina închiriată în nordul Ciprului?",
      desc: "Poți merge cu o mașină închiriată din Republica Cipru în nordul Ciprului? Ce spun condițiile de închiriere, unde treci pe jos și cum poți vizita nordul.",
      lead: "Mașinile închiriate în Republica Cipru prin Localrent nu pot fi duse în nordul Ciprului. Iată cum poți vizita totuși nordul.",
      body: `
<h2>Ce spun condițiile de închiriere</h2>
<p>Condițiile de închiriere Localrent pentru Cipru nu permit trecerea cu mașina în nordul Ciprului, iar asigurarea nu acoperă acest lucru. Dacă treci totuși, răspunzi pentru întreaga valoare a mașinii în cazul în care se întâmplă ceva.</p>
<h2>Cum vizitezi nordul</h2>
<p>În Nicosia, parchează în afara zidurilor și treci pe jos prin punctul de trecere de pe strada Ledra, în partea de nord a orașului vechi; ia cu tine pașaportul sau cartea de identitate. Pentru Kyrenia, Bellapais sau Famagusta, alege o excursie de o zi sau ia un taxi din partea de nord a punctului de trecere. Dacă vrei să stai mai multe zile în nord, închiriază acolo o altă mașină.</p>
<h2>Înapoi în sud</h2>
<p>Îți iei mașina închiriată de unde ai parcat-o. Pentru produsele cumpărate în nord există limite când le aduci înapoi peste linia de demarcație.</p>`,
      faq: [
        { q: "Pot merge cu mașina închiriată din Larnaca sau Paphos în nordul Ciprului?", a: "Nu cu o mașină rezervată prin Localrent: condițiile de închiriere interzic acest lucru, iar asigurarea nu ar acoperi mașina acolo." },
        { q: "Cum pot vizita Kyrenia sau Famagusta fără mașină?", a: "Treci pe jos în Nicosia, pe strada Ledra, și ia un taxi sau un autobuz din partea de nord ori alege o excursie de o zi care trece linia cu autocarul." },
      ],
    },
  } as Record<string, { name: S; seoTitle: S; desc: S; lead: S; body: S; faq: QA[] }>,

  /** Methodology: how the car numbers are made. Facts only from scripts/rental/README.md and src/lib/rental.ts. */
  method: {
    name: "Cum sunt calculate cifrele despre mașini",
    seoTitle: "Închirieri auto în Cipru: cum numărăm mașinile și prețurile",
    desc: (m: Mt) => `Cum calculăm cifrele despre închirieri auto în Cipru: căutare Localrent din ${m.date} în ${de(m.n)} orașe și 2 aeroporturi, ce înseamnă procentele, ce omitem.`,
    lead: (m: Mt) => `Fiecare cifră despre mașini de pe aceste pagini provine dintr-o singură căutare Localrent din ${m.date}: ${de(m.n)} orașe și 2 aeroporturi, o închiriere de ${zile(m.days)} cu preluare pe ${m.pickup}. Iată cum numărăm.`,
    /** HTML fragment. Keep the tags and links; translate the text. */
    body: (m: Mt) => `
<h2>De unde vin cifrele</h2>
<p>Localrent listează mașinile firmelor locale de închirieri auto din Cipru. Colectăm rezultatele căutării sale prin conectorul oficial de date al Localrent, pe ${m.date} pentru cifrele actuale.</p>
<ul>
<li><strong>Orașe.</strong> Pentru fiecare dintre cele ${de(m.n)} orașe (${m.towns}) facem o căutare pentru ${zile(m.days)}, cu preluare pe ${m.pickup}, la aproximativ șase săptămâni după colectarea datelor. Aeroporturile Larnaca (LCA) și Paphos (PFO) sunt căutate separat, cu preluare la aeroport.</li>
<li><strong>Ce numărăm.</strong> Numărăm toate ofertele returnate de căutare și, cu filtrele căutării înseși, câte dintre ele nu cer garanție, nu cer card de credit, au cutie de viteze automată, oferă anulare gratuită sau livrare în oraș și câte intră în fiecare clasă de mașini.</li>
<li><strong>Cele mai ieftine mașini.</strong> Fișele mașinilor arată cele mai ieftine oferte din fiecare oraș, câte o fișă pentru fiecare model.</li>
<li><strong>Prețuri tipice, garanții și vechimea mașinilor.</strong> Căutarea poate număra ofertele sub un anumit preț, sub o anumită garanție sau începând cu un an de fabricație. Numărăm la pași ficși (15 €, 20 €, 25 € … 150 € pe zi; garanții de la 0 la 2.000 €; ani începând cu 2015) și restrângem prețul până la un euro, așa că mediana și jumătatea din mijloc a ofertelor sunt exacte pentru fiecare oraș și aeroport. Pentru toată insula le citim din numărătorile tuturor orașelor la un loc, între cei mai apropiați doi pași. La fel procedăm pentru o săptămână începând cu 15 august, precum și separat pentru mașinile automate și cele manuale.</li>
<li><strong>Prețuri pe luni.</strong> Încă douăsprezece căutări pentru fiecare oraș, fiecare pentru o închiriere de ${zile(m.days)} care începe pe 15 ale lunii. O lună apare cu liniuță atunci când căutarea a returnat mai puțin de un sfert din numărul obișnuit de oferte al orașului: puține firme deschid datele atât de îndepărtate, iar prețul lor minim nu este reprezentativ.</li>
</ul>
<h2>Cifrele pentru toată insula</h2>
<p>Procentele pentru tot Ciprul numără împreună toate ofertele din orașe (${deS(m.offers)} oferte). Numărul de mașini pentru insulă este cel al celei mai mari căutări dintr-un singur oraș (${m.count}), nu suma: multe firme livrează în toată insula, așa că aceeași mașină apare în mai multe orașe.</p>
<h2>Ce înseamnă fiecare procent</h2>
<ul>
<li><strong>Fără garanție:</strong> firma nu blochează nicio garanție la preluare. Plătești totuși online 15–20% din preț când rezervi.</li>
<li><strong>Fără card de credit:</strong> firma nu cere card de credit; oferta arată cum se poate plăti garanția, dacă există.</li>
<li><strong>Anulare gratuită:</strong> oferta este marcată cu anulare gratuită în căutare; termenul limită este indicat în ofertă.</li>
<li><strong>Automată:</strong> cutie de viteze automată.</li>
</ul>
<h2>Ce lăsăm deoparte</h2>
<p>Nu evaluăm firmele și nu publicăm recenzii. Nu facem media garanțiilor: câteva garanții foarte mari ar denatura media, așa că spunem în ce sumă se încadrează jumătate dintre mașini. Limitele de vârstă și franșiza diferă de la o mașină la alta; fiecare ofertă le arată pe ale sale. Prețurile se schimbă zilnic; căutarea de pe fiecare pagină le arată pe cele de azi.</p>
<h2>Cine plătește acest site</h2>
<p>Localrent plătește acestui site un comision pentru rezervările făcute prin căutarea de pe aceste pagini. Comisionul nu schimbă cifrele, care vin direct din căutare.</p>
<h2>Date</h2>
<p>Cifrele pe orașe sunt disponibile și ca tabel: <a href="${m.csv}">cyprus-car-rental.csv</a> (UTF-8, câte un rând pentru fiecare oraș și aeroport, cu prețurile tipice, garanțiile și vechimea mașinilor).</p>`,
    faq: (m: Mt) => [
      { q: "Cât de recente sunt cifrele despre închirieri auto?", a: `Provin dintr-o căutare Localrent din ${m.date}. Prețurile se schimbă zilnic; căutarea de pe fiecare pagină arată prețurile și mașinile de azi.` },
      { q: "De ce are Ciprul mai puține mașini decât toate orașele adunate?", a: `Fiecare oraș este o căutare separată, iar multe firme livrează în toată insula, așa că aceeași mașină apare în mai multe orașe. Pentru Cipru arătăm cea mai mare căutare dintr-un oraș (${deS(m.count)} mașini); procentele numără împreună toate cele ${deS(m.offers)} oferte din orașe.` },
      { q: "Evaluați firmele de închirieri sau publicați recenzii?", a: "Nu. Publicăm doar numărători din căutare și condițiile de închiriere. Fiecare ofertă arată regulile proprii ale firmei privind garanția, asigurarea și anularea." },
    ],
  },
} satisfies RentDict;
