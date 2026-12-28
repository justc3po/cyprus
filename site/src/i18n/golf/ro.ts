// Golf, Romanian. Same keys and signatures as en.ts. The reader is «tu», as in ../waterparks/ro.ts.
// Terms, as on Romanian and Cypriot price lists: «handicap», «green fee», «tee time» (explained as «oră de start»), «buggy»,
// «driving range» (its bays are «posturi»), «pro shop», «twilight», «tee-uri», «fairway-uri», «green» and «bunker» stay.
// A golf course is «teren de golf», a hole «gaură», a round «rundă», a club «crosă», a trolley «cărucior (trolley)», an
// academy course «teren-școală», a marshal «supraveghetor de teren (marshal)». Numbers take «de» through nr(). Club, hotel,
// designer and street names and Instagram handles stay in Latin script; place names are never declined («în Paphos»).
import type { GolfDict, QA, S } from "./en";

/** Romanian puts "de" between a number and its noun when the last two digits are 00 or 20–99: "9 locuri", "20 de locuri". */
const nr = (s: S, one: S, many: S) => {
  const n = Number(s.replace(/\D/g, "")), r = n % 100;
  return n === 1 ? `${s} ${one}` : `${s}${n !== 0 && (r === 0 || r >= 20) ? " de" : ""} ${many}`;
};

export const golfRo = {
  nav: "Golf",
  /** /golf/: the courses, places to play without a handicap, two tables, general questions */
  index: {
    h1: "Golf în Cipru",
    seoTitle: "Golf în Cipru: terenuri, green fee și limite de handicap",
    desc: "Golf în Cipru: șase terenuri cu 18 găuri și patru locuri unde joci fără handicap. Green fee în 2027, limite de handicap, ținută, crose de închiriat, rezervare.",
    lead: "Șase terenuri cu 18 găuri, cele mai multe lângă Paphos, și patru locuri unde poți lovi mingea fără handicap și fără crose proprii. Pentru fiecare: cât costă, cine e primit pe teren, cum te îmbraci și cum rezervi.",
    groups: { course: "Terenuri cu 18 găuri", practice: "Fără handicap" },
    practiceP: "Un driving range, adică un teren unde exersezi lovituri, un teren mic cu găuri de par 3 și două simulatoare în interior. Aici nu-ți cere nimeni certificat și e un loc bun să afli dacă îți place jocul înainte să plătești o rundă întreagă.",
    /** the card that leads to /golf/how-to-play/ */
    needH: "Ce îți trebuie ca să joci",
    needP: "Pe scurt, pentru un teren cu 18 găuri. Ghidul complet are o listă cu ce să pui în bagaj și un plan pentru cei care n-au ținut niciodată o crosă în mână.",
    need: [
      "Un handicap de cel mult 28 pentru bărbați și 36 pentru femei pe terenurile cele mai stricte, cu un certificat pe care să-l poți arăta.",
      "O oră de start (tee time) rezervată din timp: online, prin e-mail sau la telefon.",
      "Un tricou polo sau o cămașă cu guler, pantaloni scurți sau lungi cu croială clasică, pantofi de golf cu crampoane moi. Fără blugi, fără echipament de fotbal.",
      "Crose: le poți închiria pe toate terenurile, cu 10–60 € pe rundă.",
      "Între 80 și 250 € pentru 18 găuri pe terenurile mari, 50 € la Vikla.",
    ],
    needCta: "Ghidul complet",
    tableH: "Terenurile de golf, comparate",
    /** y: the year of the prices */
    tableNote: (y: S) => `Prețurile sunt tarifele cluburilor pentru un vizitator și 18 găuri în ${y}, de la sezonul cel mai ieftin la cel mai scump. O liniuță înseamnă că informația nu e publicată de club. Apasă pe un nume ca să-i deschizi pagina.`,
    cols: { club: "Teren", fee: "18 găuri", hcp: "Limită de handicap", cert: "Certificat", buggy: "Buggy", clubs: "Închiriere crose", place: "Unde", par: "Par și lungime" },
    table2H: "Unde joci fără handicap",
    table2Note: "Niciunul dintre aceste locuri nu cere certificat de handicap. Prețul este cel mai mic pe care l-am găsit, cu ce primești pentru el.",
    cols2: { club: "Loc", what: "Ce este", from: "Preț de la", clubs: "Crose", place: "Unde" },
    howH: "Cum sunt făcute aceste pagini",
    how: [
      "Nu am jucat pe aceste terenuri în numele portalului și nu le dăm note. Fiecare pagină adună regulile și tarifele clubului, broșura de golf a ministerului turismului și liste de prețuri datate ale agențiilor de turism de golf. Toate sursele sunt trecute în josul paginii.",
      "Acolo unde sursele se contrazic, de exemplu la limita de handicap de la Secret Valley, pagina dă ambele răspunsuri și te sfătuiește să întrebi clubul.",
      "Lista acoperă zonele controlate de Republica Cipru. Agențiile de turism de golf vând aceleași runde mai ieftin decât cluburile, așa că merită să compari înainte să rezervi.",
      "Fotografiile rămân pe Instagram. Postările apar pe pagină doar când apeși „Vezi postări de pe Instagram”; până atunci pagina nu încarcă nimic de pe Instagram.",
    ],
    faqH: "Golf în Cipru: întrebări",
    faq: [
      { q: "Câte terenuri de golf sunt în Cipru?", a: "Șase terenuri cu 18 găuri în zonele controlate de Republică: Aphrodite Hills, Eléa, Minthis și Secret Valley lângă Paphos, Limassol Greens în Limassol și Vikla, mai mic, pe dealurile de deasupra orașului Limassol. Mai există un teren cu 9 găuri de par 3, Marios Golf Park, în Chlorakas." },
      { q: "Cât costă o rundă de golf?", a: "În 2027, un vizitator plătește între 80 și 120 € la Secret Valley, 105–160 € la Minthis, 130–160 € la Eléa, 115–185 € la Limassol Greens și 148–250 € la Aphrodite Hills. La ultimele două, prețul include un loc în buggy, mașinuța electrică de teren. La Vikla runda costa 50 € în 2026." },
      { q: "Pot juca golf în Cipru fără handicap?", a: "La Vikla da, oricând. Minthis îi lasă pe jucătorii fără certificat să rezerve de la 11:30. Celelalte terenuri au o limită de handicap, de obicei între 28 și 45. Driving range-urile, terenul-școală de la Aphrodite Hills, Marios Golf Park și simulatoarele sunt deschise tuturor." },
      { q: "Când e cel mai bine să joci golf în Cipru?", a: "Terenurile sunt deschise tot anul. Din martie până în mai și în octombrie și noiembrie vremea e cea mai plăcută, iar prețurile sunt cele mai mari. Din decembrie până la mijlocul lui februarie e blând afară și mai ieftin: 80 € în loc de 120 € la Secret Valley, de exemplu. În iulie și august rezervă prima oră de start a zilei sau tariful de seară." },
      { q: "Există un teren de golf lângă Ayia Napa sau Protaras?", a: "Nu, în estul insulei nu e niciun teren deschis vizitatorilor. Cel mai apropiat loc e un simulator în interior, în Aradippou, lângă Larnaca. Cele mai apropiate terenuri cu 18 găuri deschise vizitatorilor sunt Vikla și Limassol Greens, în districtul Limassol." },
      { q: "Pot juca vizitatorii în bazele britanice?", a: "Joint Services Golf Club Dhekelia se află în interiorul bazei și nu e deschis publicului larg. Mai există un teren în Happy Valley, la Episkopi. Nu am găsit reguli actuale pentru vizitatori, așa că întreabă clubul înainte să pornești la drum." },
    ] as QA[],
  },
  /** /golf/how-to-play/ */
  guide: {
    crumb: "Ce îți trebuie",
    h1: "Ce îți trebuie ca să joci golf în Cipru",
    seoTitle: "Cum joci golf în Cipru: handicap, ținută și rezervare",
    desc: "Ce îți trebuie ca să joci golf în Cipru: certificat de handicap, tee time, ținută, crose și buggy, prețuri și anulare. Cu un plan pentru cine începe de la zero.",
    lead: "Ca să joci 18 găuri, îți trebuie un handicap, o oră de start rezervată, hainele potrivite și crose, ale tale sau închiriate. Dacă n-ai jucat niciodată, n-ai nevoie de nimic din toate astea: începe pe un driving range, adică pe un teren de exersat lovituri, sau cu o lecție. Iată fiecare pas, cu regulile cluburilor din Cipru.",
    steps: [
      { h: "1. Verifică-ți handicapul", p: [
        "Handicapul e un număr care arată cât de bine joci: cu cât e mai mic, cu atât joci mai bine. Cluburile îl folosesc ca rundele să meargă în ritm. Limita obișnuită în Cipru e de 28 pentru bărbați și 36 pentru femei la Aphrodite Hills și Eléa, de 36 pentru toți la Minthis, iar la Limassol Greens de 36 pentru bărbați și 45 pentru femei. Vikla nu are limită. Despre Secret Valley sursele se contrazic, așa că întreabă clubul.",
        "Adu o dovadă: un certificat de la clubul tău sau de la federație, pe hârtie sau în aplicația lor. Minthis cere un certificat valabil tuturor celor care joacă înainte de 11:30. La Aphrodite Hills și Eléa e recomandat, nu obligatoriu, dar personalul de pe teren poate trimite un grup prea lent la tee-urile din față, adică la un start mai aproape de gaură, sau îi poate cere să plece, fără banii înapoi.",
      ] },
      { h: "2. Rezervă un tee time", p: [
        "Pe un teren de golf nu intri pur și simplu: rezervi o oră de start, numită tee time. Grupurile pornesc la fiecare 9 minute, cel mult patru jucători împreună, iar la o pereche se poate alătura altă pereche. Rezervă pe site-ul clubului, prin e-mail sau la telefon. Primăvara, în octombrie și în noiembrie fă-o cu mult timp înainte, în rest ajung câteva zile.",
        "Ai la îndemână numele tuturor jucătorilor, handicapul fiecăruia și ce vrei să închiriezi: crose, un buggy sau un cărucior. Rezervă crosele și buggy-ul odată cu ora de start, pentru că numărul lor e limitat.",
      ] },
      { h: "3. Îmbracă-te potrivit", p: [
        "Toate terenurile mari au un cod vestimentar și pot să nu te lase să joci. Poartă un tricou polo sau o cămașă, cu guler și mâneci. Femeile pot purta și un model fără mâneci, dacă are guler. Pantalonii scurți, pantalonii lungi și fustele trebuie să aibă croială clasică, iar cei scurți să ajungă cam până la genunchi. Hainele din denim, treningurile, tricourile de fotbal, hainele de plajă și sandalele nu sunt permise.",
        "Poartă pantofi de golf cu crampoane moi sau fără crampoane. Crampoanele metalice sunt interzise. Minthis acceptă și pantofi sport curați, Eléa nu. Pe driving range sau la o lecție sunt de obicei în regulă hainele obișnuite, comode, și pantofii sport.",
      ] },
      { h: "4. Crose, mingi și buggy", p: [
        "Fiecare jucător are nevoie de geanta și de crosele lui: la Aphrodite Hills, Minthis și Limassol Greens nu e voie să împarți un set. Un set închiriat costă între 40 și 60 € pentru o rundă pe terenurile mari și 10 € la Vikla. Cumpără mingi și tee-uri, micile suporturi pe care pui mingea, din pro shop, magazinul clubului. Ia mai multe decât crezi că îți trebuie.",
        "Un loc în buggy, mașinuța electrică de teren, e inclus în preț la Aphrodite Hills, unde e obligatoriu, și la Limassol Greens. În rest, un buggy pentru doi costă cam 45–50 €, la Vikla 30 €, sau poți merge pe jos cu un cărucior, pentru 5–20 €. Șoferul trebuie să aibă cel puțin 18 ani, iar Minthis cere și permis de conducere.",
      ] },
      { h: "5. Află cât vei plăti", p: [
        "Prețul unei runde se numește green fee. Depinde de sezon: din martie până în mai și de la mijlocul lui septembrie până în noiembrie e scump, iarna și vara e mai ieftin. În 2027, terenurile mari cer între 80 și 250 € pentru 18 găuri.",
        "Ca să plătești mai puțin, joacă nouă găuri sau pornește târziu, la așa-numitul tarif twilight, adesea de la ora 14:00. Juniorii plătesc între circa 30% și două treimi din prețul pentru adulți. Unele cluburi cer toată suma în avans: la Minthis trebuie plătită cu 14 zile înainte de rundă.",
      ] },
      { h: "6. Verifică condițiile de anulare", p: [
        "Diferă mult. Eléa îți dă banii înapoi dacă anulezi cu cel puțin 4 zile înainte de rundă. Minthis cere 14 zile, sau 48 de ore dacă ai rezervat cu mai puțin de două săptămâni înainte. Aphrodite Hills și Limassol Greens cer 30 de zile, 7 zile pentru o rezervare făcută cu mai puțin de o lună înainte și 24 de ore pentru una făcută cu mai puțin de o săptămână înainte. Dacă nu apari, așteaptă-te să plătești tot.",
        "Dacă terenul e închis din cauza vremii, cluburile dau de obicei un voucher pentru altă rundă, nu bani.",
      ] },
      { h: "7. În ziua jocului", p: [
        "Vino cu 45–60 de minute mai devreme: anunță-te la pro shop, ia crosele, lovește câteva mingi pe driving range. O rundă durează cam patru ore și jumătate. Ia cu tine apă, pălărie și cremă de soare, chiar și primăvara.",
        "Ține pasul cu grupul din față. După o lovitură din bunker, groapa cu nisip, netezește nisipul cu grebla, iar pe green, iarba scurtă din jurul găurii, repară urmele lăsate de minge. Copiii joacă împreună cu un adult: sub 12 ani la Aphrodite Hills și Limassol Greens, sub 15 ani la Eléa și sub 16 ani la Minthis.",
      ] },
    ],
    packH: "Ce să iei cu tine",
    pack: [
      "Certificatul de handicap, pe hârtie sau în aplicația federației tale",
      "Confirmarea rezervării",
      "Tricou polo sau cămașă cu guler, pantaloni scurți sau lungi cu croială clasică",
      "Pantofi de golf cu crampoane moi sau fără crampoane",
      "Crose în geanta ta sau un set de închiriat, deja rezervat",
      "Mingi, tee-uri, o mănușă și o furculiță pentru urmele de pe green",
      "Apă, pălărie, ochelari de soare și cremă de soare",
      "Permisul de conducere, dacă vrei un buggy la Minthis",
    ],
    firstH: "N-ai jucat niciodată? Începe aici",
    firstP: "Pentru prima încercare n-ai nevoie de handicap, de crose sau de haine speciale. Iată o ordine simplă, care funcționează:",
    /** the numbered plan for beginners; `to`: slug of the page the step links to */
    first: [
      { t: "Lovește un coș de mingi", p: "La Limassol Greens, driving range-ul îți împrumută crose gratuit și plătești doar mingile. La The Range, în Peyia, închiriezi cu ora un post de lovire, pe care îl pot împărți până la șase persoane.", to: "limassol-greens" },
      { t: "Ia o lecție", p: "Cluburile țin lecții pentru cei care încep de la zero, în engleză, iar la Vikla și în rusă. Vikla cere 30 € pe oră pentru un adult, Eléa de la 80 €, Minthis 85 € pentru 45 de minute.", to: "vikla-golf" },
      { t: "Joacă pe un teren mic", p: "Terenul-școală cu șase găuri de la Aphrodite Hills și cele nouă găuri scurte de la Marios Golf Park sunt făcute pentru asta. Nu ai nevoie de handicap.", to: "marios-golf-park" },
      { t: "Treci la un teren mare", p: "Vikla primește jucători de orice nivel. Minthis te lasă să rezervi fără certificat de la 11:30, dar trebuie să ții ritmul. Întreabă-ți antrenorul dacă a venit momentul.", to: "minthis-golf-club" },
    ],
    termsH: "Cuvinte de golf din lista de prețuri",
    terms: [
      { t: "Green fee", d: "prețul unei runde pentru un vizitator" },
      { t: "Tee time", d: "ora la care pornește grupul tău" },
      { t: "Twilight", d: "un start târziu, mai ieftin: joci până se întunecă" },
      { t: "Buggy", d: "o mașinuță electrică pentru doi jucători și două genți" },
      { t: "Trolley", d: "un cărucior mic pentru o geantă, pe care îl tragi sau care merge singur" },
      { t: "Par", d: "de câte lovituri are nevoie un jucător bun pentru o gaură sau pentru tot terenul" },
      { t: "Driving range", d: "un teren pe care exersezi loviturile lungi și plătești mingile" },
      { t: "Pro shop", d: "magazinul și recepția clubului, unde te anunți la sosire" },
    ],
    faqH: "Înainte de prima rundă: întrebări",
    faq: [
      { q: "Am nevoie de certificat de handicap în Cipru?", a: "Ia-l cu tine dacă ai unul. Minthis îl cere înainte de 11:30, Aphrodite Hills și Eléa îl recomandă, Limassol Greens are o limită de 36 pentru bărbați și 45 pentru femei, iar Vikla nu cere nimic." },
      { q: "Poate un începător să joace direct pe un teren cu 18 găuri?", a: "Fără condiții, doar la Vikla. Celelalte cluburi le cer începătorilor să pornească de la o lecție, de la driving range sau de la un teren mic, ca să nu aștepte nimeni în urma lor." },
      { q: "Ce se întâmplă dacă vin în blugi sau în tricou fără guler?", a: "Se poate să nu te lase pe teren. Magazinele cluburilor vând tricouri polo și pantaloni scurți, dar iese mai ieftin să-ți pui în bagaj un tricou polo și niște pantaloni scurți simpli." },
      { q: "Trebuie să-mi aduc crosele?", a: "Nu. Toate terenurile închiriază seturi. Spune la rezervare dacă ai nevoie de crose pentru bărbați, femei sau juniori, pentru dreptaci sau pentru stângaci." },
      { q: "Pot merge pe jos în loc să iau un buggy?", a: "La Eléa, Minthis, Secret Valley și Vikla, da. La Aphrodite Hills buggy-ul e obligatoriu, iar un loc în el e deja inclus în preț." },
    ] as QA[],
    checked: (d: S) => `Reguli și prețuri verificate pe ${d}. Cluburile le schimbă în fiecare sezon, așa că citește condițiile rezervării tale.`,
    note: "Regulile fiecărui club sunt pe pagina lui.",
    cta: "Toate terenurile de golf",
  },
  /** home page tile and block */
  portal: {
    /** n: number of places in the section */
    d: (n: S) => `${nr(n, "loc", "locuri")} unde poți juca, de la terenuri de campionat la simulator: prețuri, limite de handicap și ce să aduci.`,
    k: "Golf",
    h: "Fairway-uri deasupra mării",
    s: (n: S) => (Number(n.replace(/\D/g, "")) === 1 ? "loc unde joci golf" : "locuri unde joci golf"),
    p: (v: { n: S; courses: S }) => `${nr(v.courses, "teren", "terenuri")} cu 18 găuri, un driving range, un teren cu găuri de par 3 și două simulatoare: green fee în 2027, limite de handicap, ținută și cum rezervi.`,
    cta: "Toate terenurile de golf",
    alt: "Lumina soarelui peste un bunker și măslini, pe terenul de golf Aphrodite Hills",
  },
  ui: {
    factsH: "Pe scurt",
    /** heading of the checklist on a club's page */
    needH: "Ce îți trebuie ca să joci aici",
    /** row labels of that checklist */
    need: { handicap: "Handicap", book: "Rezervare", price: "Preț", wear: "Ținută", clubs: "Crose și buggy", age: "Copii", cancel: "Anulare" } as Record<S, S>,
    guideLink: "Ce îți trebuie ca să joci golf în Cipru: ghidul complet",
    since: "Din anul",
    place: "Unde",
    address: "Adresă",
    kind: "Tip",
    price: "Preț",
    hours: "Program",
    par: "Par și lungime",
    designer: "Arhitect",
    extras: "Ce găsești acolo",
    map: "Deschide în Google Maps",
    website: "Site",
    booking: "Rezervă un tee time",
    phone: "Telefon",
    checked: (d: S) => `Verificat pe ${d}. Prețurile și regulile se schimbă în fiecare sezon: uită-te pe site-ul clubului sau sună înainte să mergi.`,
    photosH: (n: S) => `${n} pe Instagram`,
    own: "Postarea clubului",
    guest: "Postarea unui vizitator",
    load: "Vezi postări de pe Instagram",
    frame: (by: S) => `Postare pe Instagram de la @${by}`,
    faqH: (n: S) => `${n}: întrebări`,
    sourcesH: "Surse",
    sourcesNote: "Nu am jucat noi aici. Pagina e alcătuită din sursele de mai jos, cu cuvintele noastre.",
    kindSrc: {
      own: "site-ul sau paginile clubului", official: "sursă oficială", map: "hartă", site: "site", instagram: "postare pe Instagram",
      review: "recenzie", guide: "ghid de călătorie", listing: "listă de prețuri sau fișă în catalog", news: "articol de presă",
    } as Record<S, S>,
    feature: {
      range: "Driving range", lessons: "Lecții", "academy-course": "Teren mic de antrenament", simulator: "Simulator", floodlit: "Găuri iluminate", food: "Mâncare", "mini-golf": "Minigolf",
    } as Record<S, S>,
    /** m: par, l: length in metres */
    parLen: (m: S, l: S) => `Par ${m}, ${l} m`,
    /** men / women */
    hcp: (m: S, w: S) => `${m} bărbați, ${w} femei`,
    hcpOpen: "Fără limită",
    hcpAsk: "Întreabă clubul",
    cert: { required: "Obligatoriu", bring: "Recomandat", no: "Nu e nevoie" } as Record<S, S>,
    included: "În preț",
    /** chips on the cards; p: price or price range */
    feeChip: (p: S) => `18 găuri ${p}`,
    hcpChip: (m: S, w: S) => `Handicap până la ${m} / ${w}`,
    noHcpChip: "Fără handicap",
    buggyChip: "Buggy inclus",
    clubsChip: "Crose incluse",
    /** what the lowest price of a practice place buys; p: the price */
    unit: { bay: (p: S) => `${p} pe oră pentru un post`, room: (p: S) => `${p} pe oră pentru cameră`, nine: (p: S) => `${p} pentru 9 găuri` } as Record<S, (p: S) => S>,
    moreH: "Alte locuri de golf din Cipru",
    weatherLink: (n: S) => `Vremea în ${n} pe luni`,
    rentLink: (n: S) => `Închirieri auto în ${n}`,
  },
} satisfies GolfDict;
