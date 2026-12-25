// Hikes, Romanian. Same keys and signatures as en.ts. Terms and tone follow ../places/ro.ts and ../portal/ro.ts: the
// reader is «tu», Cypriot towns keep their English spellings and are never declined («în Paphos», «la Capul Greco»),
// the Department of Forests is «Departamentul Silvic». `count` is also filled in on the client with "{n}", so the number
// goes after a colon, as in ../places/ro.ts; elsewhere `de` adds "de" for 20 and more. Trail names keep the Latin
// transliteration of en.ts; only their English words are translated.
import type { HikeText, HikesDict, IndexV, QA, S } from "./en";

/** Romanian puts "de" between a number and its noun when the last two digits are 00 or 20–99: "15 trasee", "45 de trasee". */
const de = (x: S) => {
  if (!/^\d+$/.test(x)) return x;
  const r = Number(x) % 100;
  return Number(x) !== 0 && (r === 0 || r >= 20) ? `${x} de` : x;
};

const WINTER = "Închis de Departamentul Silvic din 17 decembrie 2026, pe timpul iernii.";

export const hikesRo = {
  nav: "Drumeții",
  index: {
    h1: "Trasee de drumeție în Cipru",
    seoTitle: "Trasee de drumeție în Cipru: Troodos, Akamas, Capul Greco",
    desc: (v: IndexV) => `${de(v.n)} trasee de drumeție în Cipru, după Departamentul Silvic și Cyprus Tourism: lungime, durată, dificultate, închideri, start pe Google Maps.`,
    lead: (v: IndexV) => `${de(v.n)} trasee prin natură, de la pădurile de pin din Troodos la peninsula Akamas și peșterile marine de la Capul Greco. Fiecare card arată lungimea oficială, timpul de mers și dificultatea, spune dacă traseul e deschis și deschide punctul de plecare pe Google Maps.`,
    filterH: "Arată traseele",
    regionLabel: "Zonă",
    levelLabel: "Dificultate",
    all: "Toate",
    count: (n: S) => `Trasee: ${n}`,
    none: "Încă nu avem trasee de acest tip aici.",
    closedNote: "Majoritatea traseelor din Troodos se închid în fiecare iarnă din cauza zăpezii, a gheții și a alunecărilor de teren; Departamentul Silvic le redeschide primăvara.",
    howH: "Cum a fost făcută această listă",
    how: [
      "Am pornit de la lista traseelor de natură a Departamentului Silvic, circa 115 trasee în pădurile de stat și în afara lor, și de la cele 32 de trasee pe care Cyprus Tourism le prezintă pe visitcyprus.com. La acestea am adăugat traseele care apar cel mai des în aplicațiile de drumeție și în comunitățile de drumeți ale insulei.",
      "Lungimea, durata, dificultatea, punctul de plecare și închiderile provin în primul rând din paginile și datele cartografice ale Departamentului Silvic, apoi de la Cyprus Tourism. Unde sursele nu se potrivesc, dăm cifra Departamentului Silvic. Toate informațiile au fost verificate pe 25 decembrie 2026; traseele se pot închide de la o zi la alta, așa că verifică ultimul anunț al Departamentului Silvic înainte să pleci.",
      "Nu desenăm traseele întregi: pinul de pe hartă arată doar unde începe fiecare traseu. Nu dăm note traseelor; dificultatea este cea oficială.",
    ],
    faqH: "Drumeții în Cipru: întrebări",
    faq: (v: IndexV): QA[] => [
      { q: "Când e cel mai bine să faci drumeții în Cipru?", a: "Traseele de pe coastă din Akamas și de la Capul Greco se pot parcurge tot anul, deși vara, la prânz, e foarte cald. În Troodos, Departamentul Silvic recomandă perioada martie–noiembrie, iar pentru traseul accesibil cu scaunul cu rotile de la Livadi, aprilie–octombrie. Primăvara apar orhideele sălbatice la Capul Greco." },
      { q: "Sunt deschise iarna traseele din Troodos?", a: "De obicei nu toate. Pe 17 decembrie 2026, Departamentul Silvic a închis până la noi dispoziții 15 trasee din zona Troodos din cauza zăpezii, a înghețului, a eroziunii și a alunecărilor de teren, printre ele Artemis, Atalanti, Persephone, Kalidonia, Psilo Dentro – Pouziaris, Teisia tis Madaris și porțiunea din Troodos a traseului E4. La fel se întâmplă în majoritatea iernilor, iar traseele se redeschid primăvara." },
      { q: "Care sunt cele mai ușoare trasee?", a: "Printre cele pe care Departamentul Silvic le consideră ușoare: Artemis, o buclă aproape plată la circa 1.850 m; Persephone și Livadi, lângă piața Troodos; potecile de pe coasta Capului Greco, ca Peșterile marine – Agioi Anargyroi și Konnoi – Peștera Ciclopului; Petra tou Romiou; și Oroklini, lângă Larnaca." },
      { q: "Sunt deschise cheile Avakas?", a: "Nu. Departamentul Silvic le-a închis pe 6 decembrie 2025 după căderi de pietre și ape mari, iar Cyprus Tourism le listează în continuare ca închise temporar. În martie 2026, 31 de drumeți au trebuit salvați acolo." },
      { q: "Am nevoie de ghid, bilet sau permis?", a: "Nu. Traseele de natură ale Departamentului Silvic și traseele comunitare sunt gratuite și deschise tuturor, iar la intersecții sunt indicatoare din lemn. Mergi pe poteca marcată, spune cuiva unde pleci, iar în caz de urgență sună la 112." },
      { q: "Există apă potabilă pe trasee?", a: "Rar. Majoritatea traseelor din Troodos nu au deloc. Există robinete cu apă potabilă pe traseul Atalanti, la 3 km de start, la Doxa soi o Theos, pe creasta Madari, la locul de picnic Kionia și la locul de picnic Petra tou Romiou. Robinetele de pe traseele Aphrodite și Adonis din Akamas nu au apă potabilă. Ia cu tine cel puțin un litru sau doi, vara mai mult." },
      { q: "Pot să-mi iau câinele?", a: "Niciunul dintre traseele de pe această pagină nu este marcat ca potrivit pentru câini în datele Departamentului Silvic. Departamentul are poteci dedicate câinilor în parcurile forestiere naționale Athalassa (Nicosia) și Polemidia (Limassol)." },
      { q: `Cum au fost alese aceste ${de(v.n)} trasee?`, a: "Am luat traseele pe care le prezintă Cyprus Tourism, le-am adăugat pe cele parcurse cel mai des de drumeți, după aplicațiile de drumeție și grupurile de drumeți de pe insulă, și le-am păstrat doar pe cele cu date oficiale. Traseele închise rămân pe listă, cu starea lor, pentru că oamenii încă le caută." },
    ],
    sourcesH: "Surse",
    credit: "Date despre trasee: Departamentul Silvic, Republica Cipru; Ministerul Adjunct al Turismului din Cipru.",
  },
  ui: {
    regions: { paphos: "Paphos", latchi: "Akamas și Polis", limassol: "Limassol", troodos: "Troodos", nicosia: "Nicosia", larnaca: "Larnaca", "ayia-napa": "Ayia Napa și Capul Greco" } as Record<S, S>,
    levels: { easy: "Ușor", moderate: "Mediu", hard: "Dificil" } as Record<S, S>,
    km: (n: S) => `${n} km`,
    time: (a: S, b: S) => (a === b ? (a === "1" ? "1 oră" : `${a} ore`) : `${a}–${b} ore`),
    loop: "Buclă",
    linear: "Într-un sens",
    alt: (a: S, b: S) => `${a}–${b} m`,
    water: "Apă potabilă pe traseu",
    start: "Startul pe Google Maps",
    startLabel: (n: S) => `${n}: startul pe Google Maps`,
    open: "Deschis",
    closed: (d: S) => `Închis din ${d}`,
    partly: (d: S, u?: S) => (u ? `Închis parțial între ${d} și ${u}` : `Închis parțial din ${d}`),
    seeH: "Pe drum",
    popular: "Popular",
  },
  hikes: {
    // ───── Troodos ─────
    "kalidonia-caledonia-waterfall": {
      name: "Traseul Cascada Kalidonia (Caledonia)",
      kicker: "Plimbare prin pădure, de-a lungul pârâului, până la o cascadă deasupra localității Platres",
      desc: "Una dintre cele mai cunoscute drumeții din Cipru: o potecă de 3 km care coboară pe valea râului Kryos Potamos, Râul Rece, care curge tot anul, între vechiul drum Troodos – Platres și Psilo Dentro, deasupra localității Pano Platres. Pe drum trece pe lângă cascada Kalidonia. De la startul de sus până la cascadă face parte din traseul european E4.",
      see: ["Pârâul Kryos Potamos", "Cascada Kalidonia (Caledonia)", "Pădure deasă într-o vale îngustă", "Treceri peste pârâu pe pietre"],
      tip: `${WINTER} Când e deschis: pornești de sus, la 2–3 km de piața Troodos, pe drumul vechi, sub reședința de vară a președintelui, sau de jos, de la Psilo Dentro, lângă Pano Platres. Nu există apă potabilă, iar pietrele din pârâu sunt alunecoase; cel mai bine între martie și noiembrie.`,
    },
    atalanti: {
      name: "Traseul Atalanti",
      kicker: "Buclă lungă în jurul muntelui Olimp, cu start în piața Troodos",
      desc: "O buclă de 14 km în jurul vârfului Chionistra, cel mai înalt punct al muntelui Olimp, la circa 1.700–1.800 m, cu start și sosire în piața Troodos. Trece prin păduri de pin negru și ienupăr de Troodos, cu priveliști peste o mare parte a insulei, și este unul dintre geotraseele Geoparcului Troodos.",
      see: ["Un ienupăr de circa 800 de ani, unul dintre cei mai mari de pe insulă", "Intrarea în galeria unei mine de crom, închisă din 1982", "Pădure de pin negru", "Priveliști în aproape toate direcțiile"],
      tip: `${WINTER} Când e deschis, cele mai bune luni sunt martie–noiembrie. Există un robinet cu apă potabilă la 3 km de start. După circa 9 km poteca ajunge la drumul Troodos – Prodromos: traversează-l și mergi circa 200 m pe drumul forestier spre Agios Nikolaos tis Stegis, unde un indicator din lemn arată drumul înapoi spre piață.`,
    },
    artemis: {
      name: "Traseul Artemis",
      kicker: "Buclă ușoară, la mare altitudine, în jurul vârfului Olimp",
      desc: "Cel mai înalt traseu din Cipru: o buclă de 7 km în jurul vârfului Chionistra, punctul cel mai înalt al muntelui Olimp, la circa 1.850 m. Rămâne aproape plat și trece prin pădure de pin negru, deasupra traseului Atalanti, iar cele două se pot lega acolo unde se apropie. Este un geotraseu al Geoparcului Troodos.",
      see: ["Doi pini negri de circa 500 de ani", "Rămășițele unor fortificații improvizate ridicate de ofițeri venețieni în 1571", "Plante și roci montane rare", "Priveliști în toate direcțiile"],
      tip: `${WINTER} Startul este pe drumul spre Chionistra, la 300 m de drumul Troodos – Prodromos. Fără apă potabilă pe traseu; cel mai bine între martie și noiembrie.`,
    },
    persephone: {
      name: "Traseul Persephone",
      kicker: "Plimbare scurtă prin pădure până la un punct de belvedere lângă piața Troodos",
      desc: "O potecă de 3 km care pornește la 150 m sud de piața Troodos, spre secția de poliție, și se termină la un punct de belvedere numit Makria Kontarka. Primii 2 km trec prin pădure deasă de pin negru. Face parte din traseul european E4.",
      see: ["Pădure de pin negru", "Priveliști largi spre sud și sud-vest de la capăt", "Legături cu traseele Pouziaris și Kalidonia"],
      tip: `${WINTER} Este într-un singur sens, așa că socotește circa 2 ore dus-întors. Pante line, fără apă potabilă; cel mai bine între martie și noiembrie.`,
    },
    "millomeris-waterfall": {
      name: "Traseul Cascada Millomeris",
      kicker: "Coborâre scurtă și abruptă până la o cascadă sub Pano Platres",
      desc: "O potecă comunitară de 1,2 km din Pano Platres până jos, la cascada Millomeris. Prima jumătate urmează râul Kryos Potamos prin vegetație deasă; a doua traversează un versant deschis, cu tufișuri joase și priveliști spre sud.",
      see: ["Cascada Millomeris", "Vegetație bogată pe malul pârâului", "Tufărișuri montane deschise, cu priveliști spre sud"],
      tip: "Startul e între biserica Faneromeni și centrul localității Pano Platres, mai aproape de biserică. Un drum de pământ de pe șoseaua Platres – Limassol duce și el până aproape de cascadă. Abrupt, cu treceri peste pârâu și pietre alunecoase, fără apă potabilă. Nu se află pe lista închiderilor de iarnă din 17 decembrie 2026.",
    },
    "psilo-dentro-pouziaris": {
      name: "Traseul Psilo Dentro – Pouziaris",
      kicker: "Buclă abruptă prin pădure deasupra localității Platres",
      desc: "O buclă de 9 km de la Psilo Dentro, deasupra localității Pano Platres, până sus pe creasta Pouziaris și înapoi, cu circa 500 m diferență între punctul cel mai jos și cel mai înalt. Primul kilometru trece prin pădure de pin de Calabria; mai sus, traseul traversează o pădure deasă și înaltă de pin negru.",
      see: ["Păduri de pin de Calabria și pin negru", "Priveliști panoramice spre coasta de sud din punctele cele mai înalte", "Legătura cu traseul Kalidonia lângă Psilo Dentro"],
      tip: `${WINTER} Startul e acolo unde drumul forestier Platres – Mesa Potamos întâlnește drumul Moniatis – Platres – Troodos. Urcări și coborâri abrupte, fără apă potabilă; cel mai bine între martie și noiembrie.`,
    },
    "madari-ridge-loop": {
      name: "Bucla de pe creasta Madari",
      kicker: "Drumeție pe creastă în jurul vârfului Adelfoi, în Pitsilia",
      desc: "Patru trasee legate între ele formează o buclă de 13 km pe creasta Madari, mai ales la 1.400–1.600 m, cu priveliști spre Troodos, lanțul Pentadaktylos, golful Morphou și coasta de sud. Trece prin stejar auriu, cedru de Cipru și pin de Calabria în Mavra Dasi, Pădurile Negre, una dintre cele mai puțin atinse păduri de pe insulă. Două dintre traseele sale fac parte din E4.",
      see: ["Priveliști de jur împrejur de pe creastă", "Vârful Adelfoi (1.613 m) și foișorul de pază contra incendiilor de pe Madari", "Stejarul auriu, un arbore care crește doar în Cipru, și cedrul de Cipru", "Un stejar kermes uriaș, pe o potecă laterală scurtă"],
      tip: "Porțiunea Doxa soi o Theos – foișorul Madari este închisă din 17 decembrie 2026 pe timpul iernii, așa că bucla completă nu se poate face până la redeschidere. Puncte de start: Doxa soi o Theos, pe drumul Kyperounta – Spilia, cu robinet de apă potabilă; Moutti tis Choras, deasupra localității Spilia; Selladi tou Karamanli; sau foișorul. Dificil, circa 5,5 ore pentru toată bucla.",
    },
    "teisia-tis-madaris": {
      name: "Traseul Teisia tis Madaris",
      kicker: "Buclă pe marginea stâncilor, sub foișorul de pază de pe Madari",
      desc: "O buclă de 3 km care pornește chiar de sub foișorul de pază contra incendiilor de pe vârful Adelfoi (1.613 m). Trece pe lângă stânci înalte și roci neobișnuite și este un geotraseu al Geoparcului Troodos.",
      see: ["Stânci înalte de-a lungul potecii", "Roci de interes geologic", "Priveliști spre câmpia Mesaoria și golful Morphou", "Foișorul de pază contra incendiilor de pe Madari"],
      tip: `${WINTER} Cu mașina, ia drumul Chandria – Polystypos spre vârful Adelfoi, 3 km; ultimii 800 m până la start sunt pe drum de pământ. Departamentul Silvic îl consideră mediu, Cyprus Tourism dificil.`,
    },
    "doxa-soi-o-theos-madari": {
      name: "Doxa soi o Theos – foișorul Madari",
      kicker: "Urcare la foișorul de pază de pe Madari, de pe drumul spre Kyperounta",
      desc: "O potecă de 3,8 km care urcă circa 270 m de la Doxa soi o Theos, între Kyperounta și Spilia, până la foișorul de pază contra incendiilor de pe Madari. Este unul dintre cele patru trasee ale buclei de pe creasta Madari și face parte din E4.",
      see: ["Creasta Madari și priveliștile ei", "Pădure de stejar auriu și pin", "Foișorul de pază de lângă vârful Adelfoi"],
      tip: `${WINTER} Doxa soi o Theos se află la 2 km de Kyperounta și la 5 km de Spilia și are un robinet cu apă potabilă. Traseul e într-un singur sens: întoarce-te pe aceeași potecă sau aranjează să fii luat cu mașina de lângă foișor.`,
    },
    livadi: {
      name: "Traseul Livadi",
      kicker: "Buclă scurtă, accesibilă cu scaunul cu rotile, lângă piața Troodos",
      desc: "O buclă de 1,5 km pe o suprafață plană de pietriș, amenajată pentru ca persoanele în scaun cu rotile să poată ajunge la un punct de belvedere asupra văii Solea. Pornește la circa 300 m pe drumul îngust asfaltat spre locul de picnic Kampos tou Livadiou.",
      see: ["Pădure de pin negru și ienupăr", "Un punct de belvedere asupra văii Solea", "Locul de picnic Kampos tou Livadiou"],
      tip: `${WINTER} Cel mai bine între aprilie și octombrie. Ca să închizi bucla, întoarce-te de la punctul de belvedere, mergi circa 100 m pe același drum și fă dreapta la indicator. Fără apă potabilă.`,
    },
    "kampos-tou-livadiou": {
      name: "Traseul Kampos tou Livadiou",
      kicker: "Buclă scurtă prin pădure, lângă un loc de picnic din Troodos",
      desc: "O buclă de 3 km care pornește din drumul spre locul de picnic Kampos tou Livadiou, la 1,5 km de piața Troodos în direcția Karvounas. Trece pe lângă mulți pini negri foarte bătrâni și se leagă de traseele Livadi și Mnimata Piskopon.",
      see: ["Pini negri seculari", "Desișuri de ienupăr", "Priveliști spre valea Solea", "Locul de picnic Kampos tou Livadiou"],
      tip: `${WINTER} La început poteca traversează drumuri forestiere, așa că urmează indicatoarele. Fără apă potabilă; cel mai bine între martie și noiembrie.`,
    },
    "mnimata-piskopon": {
      name: "Traseul Mnimata Piskopon",
      kicker: "Coborâre lungă din Troodos spre Agios Nikolaos tis Stegis",
      desc: "O potecă de 8 km care pornește pe teren plat lângă locul de picnic Kampos tou Livadiou și apoi coboară circa 900 m pe marginea stâncilor de deasupra râului Chromio. Se termină pe drumul de pământ dintre Platania și biserica Agios Nikolaos tis Stegis.",
      see: ["Pădure de pin negru", "Priveliști de pe marginea stâncilor spre valea Solea, golful Morphou și Chionistra", "Biserica Agios Nikolaos tis Stegis, din secolul al XI-lea, monument UNESCO, la capăt"],
      tip: `${WINTER} Este într-un singur sens și se termină departe de start: de pe drumul de pământ poți merge mai departe pe jos la Agios Nikolaos tis Stegis, Kakopetria sau Platania, așa că aranjează transportul înapoi. Primul kilometru e comun cu traseul Kampos tou Livadiou. Fără apă potabilă.`,
    },
    "kannoures-agios-nikolaos-tis-stegis": {
      name: "Traseul Kannoures – Agios Nikolaos tis Stegis",
      kicker: "Coborâre pe vale din Troodos spre Kakopetria",
      desc: "O coborâre de 9 km și de aproape 800 m diferență de nivel de la izvorul râului Karkotis, cu 1 km înainte de piața Troodos pe drumul spre Karvounas, în josul văii până la biserica Agios Nikolaos tis Stegis. De acolo poți merge pe jos încă circa 3 km pe șosea până la Kakopetria.",
      see: ["Izvorul râului Karkotis", "Pădure neatinsă în valea Karkotis", "Mina de crom închisă", "Biserica pictată Agios Nikolaos tis Stegis, din secolul al XI-lea, monument UNESCO"],
      tip: `${WINTER} Coborâre abruptă, într-un singur sens, cu treceri dese peste pârâu, așa că aranjează să fii luat cu mașina jos. Fără apă potabilă.`,
    },
    "prodromos-dam-stavroulia": {
      name: "Traseul Barajul Prodromos – Stavroulia",
      kicker: "Coborâre abruptă prin pădure sub barajul Prodromos",
      desc: "O potecă ce pornește de pe drumul Troodos – Prodromos, chiar deasupra barajului Prodromos, la 8 km de piața Troodos, și coboară circa 300 m prin pădure deasă de pin negru. Are două puncte de sosire, la 4,5 km sau 5,5 km de start, ambele pe drumul care coboară pe versantul nordic al muntelui.",
      see: ["Priveliști spre golful Morphou și masivul Troodos", "Tuneluri abandonate ale minelor de crom, spre est", "Pădure de pin negru", "Barajul Prodromos și locul lui de picnic"],
      tip: `${WINTER} Coborârea este foarte abruptă. Ambele sosiri sunt pe drumul Pedoulas – Kakopetria, așa că plănuiește transportul înapoi. Fără apă potabilă.`,
    },
    "prodromos-zoumi": {
      name: "Traseul Prodromos – Zoumi",
      kicker: "Potecă prin pădure din Prodromos, cu priveliști spre vale",
      desc: "O potecă de 3 km de la locul de joacă din Prodromos, prin pădure de pin negru, până în zona Zoumi, unde se unește cu traseul Barajul Prodromos – Stavroulia. Punctele de belvedere de pe drum privesc spre valea Marathasa și golful Morphou.",
      see: ["Pădure de pin negru", "Priveliști spre valea Marathasa, golful Morphou, Mănăstirea Kykkos și Tripylos", "Vouni Panagias în depărtare"],
      tip: `${WINTER} Ca să faci o buclă, întoarce-te pe drumul Prodromos – Troodos, încă 2,7 km. Sursele oficiale nu se potrivesc în privința lungimii, între 3 și 12 km, așa că urmează indicatoarele. Fără apă potabilă.`,
    },
    "trooditissa-foini": {
      name: "Traseul Trooditissa – Foini",
      kicker: "Coborâre pe lângă o cascadă până în satul Foini",
      desc: "O coborâre de 4,3 km de lângă Mănăstirea Trooditissa până în satul Foini, cu circa 400 m mai jos, mai ales pe un drum forestier. La circa 3 km de mănăstire trece pe lângă cascada Chantara.",
      see: ["Cascada Chantara", "Vegetație montană bogată", "Priveliști asupra satului Foini"],
      tip: "Startul e pe drumul Platres – Prodromos, lângă Mănăstirea Trooditissa, dar îl poți face și la urcare, din Foini. Drumul forestier e deschis mașinilor, așa că fii atent la trafic. Fără apă potabilă; cel mai bine între martie și noiembrie. Nu se află pe lista închiderilor de iarnă din 17 decembrie 2026.",
    },
    chrysovrysi: {
      name: "Traseul Chrysovrysi",
      kicker: "Coborâre scurtă de la un izvor de munte, pe drumul Karvounas – Troodos",
      desc: "O potecă de 1,5 km care pornește la 300 m de izvorul Chrysovrysi, pe drumul Karvounas – Troodos, și coboară circa 250 m prin pădure spre Amiantos.",
      see: ["Izvorul Chrysovrysi, lângă start", "Pădure pe versanții de deasupra localității Amiantos", "O coborâre scurtă și constantă"],
      tip: "Apă potabilă la izvorul de lângă start. Traseul e într-un singur sens și la vale, așa că întoarcerea e la deal. Nu se află pe lista închiderilor de iarnă din 17 decembrie 2026.",
    },
    "loumata-ton-aeton": {
      name: "Traseul Loumata ton Aeton",
      kicker: "Plimbare pe malul râului la Kato Amiantos",
      desc: "O potecă de 2,5 km care traversează un versant la vest de Kato Amiantos și urmează râul prin vegetație deasă până la parcul din Amiantos. Trece pe lângă o ascunzătoare restaurată a luptătorilor EOKA.",
      see: ["Pârâul Loumata ton Aeton", "O ascunzătoare EOKA restaurată", "Vegetație bogată pe malul pârâului"],
      tip: `${WINTER} Startul e pe drumul dintre Kato Amiantos și tabăra de vacanță SEK; drumurile din sat îți permit să faci o buclă. Traseul traversează râul, care iarna are ape mari; cel mai bine între aprilie și noiembrie.`,
    },
    "panagia-tou-araka-stavros-tou-agiasmati": {
      name: "Traseul Panagia tou Araka – Stavros tou Agiasmati",
      kicker: "Drumeție între două biserici pictate UNESCO din Pitsilia",
      desc: "O potecă de 7 km între două dintre bisericile pictate din situl UNESCO din Troodos: Panagia tou Araka de la Lagoudera, din 1192, și Stavros tou Agiasmati, din 1494. Trece prin pădure de pin, vii și livezi de migdali, de-a lungul unor vechi ziduri din piatră seacă.",
      see: ["Panagia tou Araka și frescele ei din secolul al XII-lea", "Un stejar de circa 700 de ani la intrarea în biserică", "Stavros tou Agiasmati, la 8 km de Platanistasa", "Priveliști spre Kionia, câmpia Morphou, Pentadaktylos, Olimp și Madari"],
      tip: "Într-un singur sens, circa 3 ore; poți porni de la oricare dintre biserici. Stavros tou Agiasmati e deschisă zilnic între 10:00 și 17:00, potrivit Departamentului Silvic. Poteca se leagă de traseele Lagoudera – Agros – Madari.",
    },
    "agia-eirini-limeria": {
      name: "Traseul Agia Eirini – Limeria",
      kicker: "Urcare abruptă la ascunzătorile de la Limeria, deasupra satului Agia Eirini",
      desc: "O potecă de 5 km care urcă circa 300 m din satul Agia Eirini, prin pădure de pin de Calabria, până la Limeria, unde luptătorii din perioada 1955–1959 își aveau ascunzătorile. Priveliștile se deschid spre golful Morphou.",
      see: ["Ascunzători din lupta din 1955–1959", "Pădure de pin de Calabria", "Priveliști spre golful Morphou"],
      tip: "Urcare abruptă. Pentru o drumeție mai scurtă, mergi cu mașina circa 2 km pe drumul de pământ de la Spilia până la Selladi tis Straorouthkias și parcurge pe jos ultimii 2 km până la Limeria, comuni cu traseul Kourdali – Limeria.",
    },
    "xyliatos-dam": {
      name: "Traseul Barajul Xyliatos",
      kicker: "Buclă în jurul unui lac de acumulare la poalele munților Troodos",
      desc: "O buclă de 3,8 km în jurul barajului Xyliatos, la circa 2 km sud de sat, care urmează cel mai înalt nivel al apei din lacul de acumulare.",
      see: ["Lacul de acumulare văzut din toate părțile", "Locul de picnic al barajului, la care se ajunge pe trepte"],
      tip: "Startul e deasupra deversorului barajului sau la locul de picnic. Nu se află pe lista închiderilor de iarnă din 17 decembrie 2026.",
    },

    // ───── Akamas & Polis ─────
    "aphrodite-akamas": {
      name: "Traseul Aphrodite (Akamas)",
      kicker: "Buclă pe dealurile de lângă coastă, de la Băile Afroditei",
      desc: "O buclă de 7,5 km de la Băile Afroditei, la vest de Latchi, sus în pădurea Akamas și înapoi. Urcă circa 300 m, trece pe la Moutti tis Sotiras și pe lângă ruinele Pyrgos tis Rigainas, Turnul Reginei, și are priveliști peste golful Chrysochou.",
      see: ["Băile Afroditei și grădina botanică Akamas, la start", "Pyrgos tis Rigainas, ruine care ar putea fi ale unei mănăstiri medievale", "Un stejar secular lângă ruine", "Priveliști spre Capul Arnaoutis, Polis și pădurea Paphos"],
      tip: "Între 9 noiembrie și 31 decembrie 2026, porțiunea de la Moutti tis Sotiras prin Kakoskali până la Băi e închisă pentru lucrări la drumul forestier; în ianuarie, verifică dacă a apărut un anunț nou înainte să pleci. Robinetele de pe drum nu au apă potabilă, așa că ia-ți apă. Stâncos pe alocuri; se poate parcurge tot anul.",
    },
    adonis: {
      name: "Traseul Adonis",
      kicker: "Buclă prin pădure de la Băile Afroditei la Turnul Reginei",
      desc: "O buclă de 7,5 km care pornește cu 400 m înainte de Băile Afroditei, pe drumul dinspre Latchi, și urcă circa 280 m în pădurea Akamas. Porțiunea până la Pyrgos tis Rigainas e comună cu traseul Aphrodite, iar traseul face parte din E4.",
      see: ["Pyrgos tis Rigainas, ruinele Turnului Reginei", "Un stejar secular lângă ruine", "Izvorul Kefalovrysia", "Priveliști spre Polis, pădurea Paphos și Akamas"],
      tip: "Ultimii 400 m urmează șoseaua înapoi la start. Robinetul de la Kefalovrysia nu are apă potabilă. Stâncos și alunecos pe alocuri. Traseul vecin Aphrodite e închis parțial până pe 31 decembrie 2026.",
    },
    "avakas-gorge": {
      name: "Traseul Cheile Avakas",
      kicker: "Chei de calcar pe coasta de vest a peninsulei Akamas",
      desc: "Chei săpate de pârâul Avgas în calcarul din sud-vestul peninsulei Akamas, lângă golful Toxeftra. Traseul marcat intră circa 1,1 km în chei, acolo unde pereții se strâng deasupra capului.",
      see: ["Pereți abrupți de calcar", "Albia pârâului, pe care mergi", "Centaureea de Akamas, o plantă rară care crește doar aici", "Golful Toxeftra, lângă start"],
      tip: "Închis din 6 decembrie 2025 după căderi de pietre și ape mari, și încă închis. Cine intră o face pe propriul risc: în martie 2026, 31 de drumeți au trebuit salvați acolo. Când se redeschide, verifică mai întâi vremea, pentru că apa crește repede la furtună.",
    },
    smigies: {
      name: "Traseul Smigies",
      kicker: "Bucle pe creastă deasupra satului Neo Chorio, cu priveliști spre ambele coaste ale Akamasului",
      desc: "Două bucle de la locul de picnic Smigies, la 2,5 km vest de Neo Chorio: una scurtă, de 2,5 km, și una lungă, de 7,5 km. Ambele trec pe la foișorul de pază contra incendiilor Piana și privesc spre golful Lara la vest și golful Chrysochou la est. Traseul face parte din E4.",
      see: ["Priveliști spre golful Lara, Latchi, Polis și pădurea Paphos", "Mine vechi și cuptoare abandonate pe bucla lungă", "Pădurea deasă din Akamas", "Foișorul de pază Piana"],
      tip: "Apă potabilă la locul de picnic; robinetul de la Kefalovrysia, pe bucla lungă, nu e potabil. Sursele dau pentru bucla lungă 6 sau 7,5 km și 2–3 ore. Stâncos și alunecos pe alocuri; se poate parcurge tot anul.",
    },
    pissouromoutti: {
      name: "Traseul Pissouromoutti",
      kicker: "Buclă scurtă pe deal, de la locul de picnic Smigies",
      desc: "O buclă de 3 km în jurul și peste dealul Pissouromoutti, cu start la locul de picnic Smigies, lângă Neo Chorio. Urcă prin pin, ienupăr și fistic de mastic până la un vârf cu priveliști de jur împrejur.",
      see: ["Priveliști spre golful Chrysochou la nord-est și plajele din Akamas la vest", "Pădure de pin, parțial umbrită", "Un vârf panoramic"],
      tip: "Apă potabilă la locul de picnic. Urcări și coborâri în jurul dealului; se poate parcurge tot anul. Buclele Smigies pornesc chiar de lângă el.",
    },

    // ───── Paphos ─────
    "venetian-bridges": {
      name: "Traseul Podurilor Venețiene",
      kicker: "Drumeție lungă prin pădure care leagă trei poduri medievale",
      desc: "O potecă de 17 km, de șase ore, prin pădurea Paphos, de la Kaminaria la Vretsia, care leagă trei poduri medievale din piatră: Elia, Kelefos și Roudias. Priveliștile sunt largi aproape tot drumul.",
      see: ["Podurile Elia, Kelefos și Roudias", "Barajul Arminou", "Locul de picnic Pera Vasa, unde e expusă o parte din trunchiul unui pin uriaș", "Saouris, o fermă a Mănăstirii Kykkos, și peștera ei", "Un punct de observare a vulturilor"],
      tip: "Lung și dificil, iar sursele nu menționează apă potabilă, așa că ia multă. Îl poți parcurge pe etape: Kaminaria – podul Elia 3,2 km (1 oră), Elia – Kelefos 3,9 km (2 ore), Kelefos – Roudias 6,9 km (2 ore), Roudias – Vretsia 3 km (1 oră). E într-un singur sens, așa că aranjează transportul.",
    },
    "vouni-panagias": {
      name: "Traseul Vouni Panagias",
      kicker: "Buclă prin vii și pe deal, din Pano Panagia",
      desc: "Un traseu comunitar de 9,8 km din satul Pano Panagia, prin vii și prin zona Natura 2000 Vouni Panagias. Spre final poți reveni direct în sat sau poți lua drumul mai lung, pe la Mănăstirea Chrysorrogiatissa.",
      see: ["Priveliști spre Panagia, peninsula Akamas, pădurea Paphos și Troodos", "Vii", "Foișorul de pază contra incendiilor Vouni", "Mănăstirea Chrysorrogiatissa, pe varianta mai lungă de final"],
      tip: "Startul e în Pano Panagia, vizavi de centrul cultural, chiar sub biserică. Departamentul Silvic îl consideră dificil din cauza urcărilor; circa 3 ore.",
    },
    "petra-tou-romiou": {
      name: "Traseul Petra tou Romiou",
      kicker: "Drumeție ușoară pe dealurile de deasupra Stâncii Afroditei",
      desc: "O potecă de 7,1 km prin parcul forestier național de deasupra Petra tou Romiou, mai ales pe drumuri forestiere, cu stânca la vedere aproape tot timpul. Se termină la o parcare de la marginea de vest a parcului.",
      see: ["Petra tou Romiou, locul nașterii Afroditei după legendă", "Tufărișuri de coastă și plantații noi ale Departamentului Silvic", "Locul de picnic al parcului, cu apă potabilă și toalete"],
      tip: "Startul e la pavilionul turistic de lângă stâncă, pe șoseaua de coastă. Drumurile forestiere îți permit bucle mai scurte sau mai lungi, iar în parc se poate intra și dinspre complexul Aphrodite Hills, aflat alături.",
    },
    ezousa: {
      name: "Traseul de drumeție Ezousa",
      kicker: "Buclă pe vale din satul Episkopi, Paphos",
      desc: "O buclă de 7,6 km de la Centrul de Informare de Mediu din Episkopi, un sat din valea Ezousa, la nord-est de Paphos. Coboară în vale și urcă înapoi.",
      see: ["Valea râului Ezousa", "Centrul de Informare de Mediu, la start", "Urcări și coborâri în jurul văii"],
      tip: "Circa 3 ore, considerat mediu de Cyprus Tourism. Nu face parte din rețeaua Departamentului Silvic.",
    },
    "moutti-tou-stavrou": {
      name: "Traseul Moutti tou Stavrou",
      kicker: "Buclă ușoară în pădurea Paphos, deasupra Stavros tis Psokas",
      desc: "O buclă de 2,5 km de la Selladi tou Stavrou, răscrucea drumurilor spre Kykkos, Stavros tis Psokas și Pyrgos Tyllirias, prin pădure naturală de pin de Calabria, în inima pădurii Paphos.",
      see: ["Priveliști spre golful Morphou și partea de est a peninsulei Akamas", "Pădure de pin de Calabria", "O potecă spre foișorul de pază Zacharou", "O ramificație spre heliportul Stavros tis Psokas, 1,5 km"],
      tip: "La circa 500 m de start, ține dreapta la bifurcație ca să rămâi pe buclă. Stația forestieră Stavros tis Psokas e la 3 km sub start.",
    },

    // ───── Limassol ─────
    "kyparissia-germasogeia-dam": {
      name: "Traseul Kyparissia – Barajul Germasogeia",
      kicker: "Coborâre prin pădure rară de chiparoși până la barajul Germasogeia",
      desc: "O potecă de 11 km în pădurea Limassol, care pornește din dealurile de lângă drumul Parekklisia – Kellaki și coboară circa 550 m până la barajul Germasogeia. Merge puțin pe lângă râul Kyparissia și prin rare pâlcuri naturale de chiparoși cu ramuri întinse.",
      see: ["Pădure naturală de chiparoși", "O porțiune scurtă de-a lungul râului Kyparissia", "Priveliști spre barajul Germasogeia și Limassol"],
      tip: "La start se ajunge pe drumuri de pământ și forestiere de pe drumul Parekklisia – Kellaki. Coborâre foarte abruptă la început. Până la baraj e într-un singur sens, așa că aranjează transportul înapoi; o buclă de 3,7 km din același start durează circa 1,5 ore.",
    },
    "apollon-hylates-kourion": {
      name: "Traseul Apollon Hylates, Kourion",
      kicker: "Drumeție scurtă între Sanctuarul lui Apollo și anticul Kourion",
      desc: "O potecă de 2 km care pornește vizavi de Sanctuarul lui Apollo Hylates, la vest de Kourion, traversează tufărișuri de fistic de mastic, ienupăr și pini răzleți și trece pe lângă stadionul antic din Kourion. Se termină pe un deal de lângă bazilica din afara zidurilor orașului.",
      see: ["Stadionul antic din Kourion", "Priveliști spre orașul antic, pe versantul opus", "Plaja Episkopi, dedesubt", "Fistic de mastic, ienupăr și pini răzleți"],
      tip: "Poteca e gratuită; Sanctuarul și Kourion au bilete și program proprii. Circa 40 de minute într-un sens.",
    },

    // ───── Nicosia ─────
    "kionia-profitis-ilias": {
      name: "Traseul Kionia – Profitis Ilias",
      kicker: "Coborâre lungă de la Kionia prin pădurea Machairas",
      desc: "O potecă de 7 km de la locul de picnic Kionia, la circa 1.250 m în pădurea Machairas, până jos la mănăstirea Profitis Ilias, cu aproape 600 m mai jos. Trece prin pădure, cu priveliști largi asupra câmpiei Mesaoria, și face parte din E4.",
      see: ["Priveliști asupra câmpiei Mesaoria", "Pădurea Machairas", "Mănăstirea Profitis Ilias, la capăt"],
      tip: "Apă potabilă la locul de picnic Kionia. La start ajungi de pe drumul Mănăstirii Machairas sau din Vavatsinia. Coborârea devine abruptă spre final, iar la mănăstire se ajunge doar pe drumuri de pământ, la circa 8 km de Lythrodontas, așa că aranjează transportul.",
    },
    "machairas-lazanias": {
      name: "Traseul Machairas – Lazanias",
      kicker: "Porțiune din E4 de la Mănăstirea Machairas până jos la Lazanias",
      desc: "O potecă comunitară de 3 km care pornește la 500 m de Mănăstirea Machairas și coboară până în satul Lazanias, traversând râul Pedieos. Face parte din E4 și continuă cu traseul Lazanias – Fikardou, de 2 km.",
      see: ["Râul Pedieos și vegetația lui", "Mănăstirea Machairas, lângă start", "Satul Fikardou, cu 2 km mai departe pe E4"],
      tip: "Considerat dificil de Departamentul Silvic. Într-un singur sens, circa 1 oră; adaugă traseul Lazanias – Fikardou pentru o drumeție mai lungă.",
    },

    // ───── Larnaca ─────
    "agia-varvara-stavrovouni": {
      name: "Traseul Agia Varvara – Stavrovouni",
      kicker: "Potecă pe dealul Mănăstirii Stavrovouni",
      desc: "O potecă de 3 km care pornește de la biserica Agia Varvara, la poalele dealului Stavrovouni, și urcă spre mănăstirea de pe vârf. Face parte dintr-o rețea de trasee legate între ele, de circa 20 km, în jurul dealului.",
      see: ["Priveliști asupra câmpiei Mesaoria, spre Larnaca și Nicosia", "Plante sălbatice și păsări din belșug", "Legătura cu traseul Stavrovouni – Anglisides, cu priveliști spre aeroportul din Larnaca și lacul sărat"],
      tip: "În Mănăstirea Stavrovouni au acces doar bărbații. Într-un singur sens, circa 1 oră; te întorci pe același drum sau pe alt traseu din rețea.",
    },
    oroklini: {
      name: "Traseul Oroklini",
      kicker: "Buclă ușoară prin pădure deasupra satului Oroklini, cu priveliști spre golful Larnaca",
      desc: "O buclă de 8,2 km de la locul de picnic Oroklini prin pădurea de stat de deasupra satului. Trece pe lângă biserica Profitis Ilias și merge parțial paralel cu E4.",
      see: ["Biserica Profitis Ilias", "Urmele pașilor sfântului într-o stâncă din apropiere, după tradiția locală", "Priveliști spre golful Larnaca și oraș"],
      tip: "Considerat ușor, circa 2–2,5 ore. Startul e la locul de picnic Oroklini.",
    },
    choirokoitia: {
      name: "Traseul Choirokoitia",
      kicker: "Potecă scurtă lângă așezarea neolitică Choirokoitia",
      desc: "O potecă comunitară de 2 km între situl arheologic Choirokoitia, una dintre cele mai importante așezări neolitice și sit al Patrimoniului Mondial UNESCO, și satul cu același nume.",
      see: ["Așezarea neolitică Choirokoitia", "Satul Choirokoitia", "Bisericile Agios Fanourios și Agios Nektarios, lângă start"],
      tip: "Startul e pe drumul spre Choirokoitia, imediat după parcarea sitului arheologic, sau îl poți parcurge invers, din sat. Pentru sit trebuie bilet.",
    },
    "lefkara-metamorfosis": {
      name: "Traseul Lefkara – Metamorfosis tou Sotiros",
      kicker: "Buclă scurtă cu priveliști asupra satelor Pano și Kato Lefkara",
      desc: "O buclă de 2,3 km din Pano Lefkara până la biserica Metamorfosis tou Sotiros. Privește spre ambele sate Lefkara și spre Kato Drys, în direcția barajului Dipotamos și a dealului Stavrovouni.",
      see: ["Priveliști spre Pano și Kato Lefkara și Kato Drys", "Barajul Dipotamos și Mănăstirea Agios Minas", "Stavrovouni la orizont", "Biserica Metamorfosis tou Sotiros"],
      tip: "Poți porni din oricare dintre cele două puncte, aflate la 600 m unul de altul, pe drumul din Pano Lefkara spre Vavatsinia; ultimii 600 m ai buclei urmează acest drum. Se leagă de traseul Lefkara – Kato Drys.",
    },

    // ───── Ayia Napa & Cape Greco ─────
    "sea-caves-agioi-anargyroi": {
      name: "Traseul Peșterile marine – Agioi Anargyroi",
      kicker: "Potecă de coastă pe lângă peșterile marine și arcadele de la Capul Greco",
      desc: "O potecă de 4 km pe coasta stâncoasă a parcului forestier național Capul Greco, între biserica Agioi Anargyroi și peșterile marine din Ayia Napa. Trece pe lângă arcada naturală Kamara tou Koraka și pe sub dealul Kavos.",
      see: ["Kamara tou Koraka, Arcada Corbului", "Peșterile marine, cu fosile de viețuitoare marine", "Biserica Agioi Anargyroi, construită deasupra unei peșteri marine", "Orhidee sălbatice iarna și primăvara"],
      tip: "Poți porni de la oricare capăt; e într-un singur sens. Ușor și mai ales plat, stâncos pe alocuri, cu puțină umbră și fără apă potabilă. Se poate parcurge tot anul.",
    },
    "konnoi-agioi-anargyroi": {
      name: "Traseul Konnoi – Agioi Anargyroi",
      kicker: "Buclă de coastă între golful Konnos și Capul Greco",
      desc: "O buclă de 4,8 km din golful Konnos, de-a lungul coastei, până la biserica Agioi Anargyroi și centrul de vizitatori de la Capul Greco, și înapoi. Se leagă de celelalte trasee ale parcului forestier național.",
      see: ["Priveliști spre golful Konnos", "Biserica Agioi Anargyroi și peștera ei marină", "Arcada Kamara tou Koraka", "Orhidee sălbatice iarna și primăvara"],
      tip: "Startul e în golful Konnos, la biserica Agioi Anargyroi sau la parcarea centrului de vizitatori. Ușor, circa 2 ore; fără apă potabilă și cu puțină umbră.",
    },
    "konnoi-cyclops-cave": {
      name: "Traseul Konnoi – Peștera Ciclopului",
      kicker: "Buclă scurtă de coastă din golful Konnos până la Peștera Ciclopului",
      desc: "O buclă de 1,7 km de la parcarea din golful Konnos, de-a lungul coastei accidentate, până la Peștera Ciclopului, cu întoarcere pe o potecă paralelă.",
      see: ["Peștera Ciclopului", "Priveliști spre golful Konnos și biserica Agioi Anargyroi", "O porțiune pe plajă"],
      tip: "Ușor, circa 45 de minute. Fără apă potabilă.",
    },
    "aphrodite-cape-greco": {
      name: "Traseul Aphrodite (Capul Greco)",
      kicker: "Drumeție scurtă de la centrul de vizitatori de la Capul Greco",
      desc: "O drumeție de 2 km de la centrul de vizitatori al parcului forestier național Capul Greco, în jurul unui deal scund, spre vârful capului. Departamentul Silvic îl listează ca traseu într-un singur sens; Cyprus Tourism îl descrie ca buclă.",
      see: ["Peșteri naturale cu ziduri vechi din piatră seacă, folosite cândva ca țarcuri pentru animale", "Priveliști spre vârful Capului Greco", "Orhidee sălbatice iarna și primăvara", "Arcada Kamara tou Koraka"],
      tip: "Startul e la parcarea centrului de vizitatori. Ușor, circa 1 oră; fără apă potabilă.",
    },
    "kavos-cape-greco": {
      name: "Traseul Kavos (Capul Greco)",
      kicker: "Buclă pe deal, deasupra falezelor de la Capul Greco",
      desc: "O buclă scurtă care pornește de la o carieră veche, lângă vârful Capului Greco, și trece peste dealul Kavos, ale cărui faleze marine sunt folosite pentru cățărare.",
      see: ["Priveliști din vârful dealului Kavos", "Faleze abrupte pe latura de sud", "Fosile de viețuitoare marine în rocă", "Legături cu traseele peșterilor marine"],
      tip: "Stai departe de marginea falezei pe latura de sud. Sursele dau 1,2 km sau 2,5 km; socotește circa 45 de minute. Fără apă potabilă.",
    },
    "profitis-ilias-konnoi": {
      name: "Traseul Profitis Ilias – Konnoi",
      kicker: "De la o biserică de pe un deal din Protaras până jos, în golful Konnos",
      desc: "O potecă comunitară de 8,5 km de la biserica Profitis Ilias, de pe un deal din Protaras, pe lângă capelele Agioi Saranta și Agios Ioannis, până în golful Konnos. Merge paralel cu E4.",
      see: ["Priveliști panoramice de la Profitis Ilias", "Bisericuțele Agioi Saranta și Agios Ioannis", "Golful Konnos, la capăt"],
      tip: "Într-un singur sens, ușor, circa 3 ore. La Profitis Ilias se ajunge de pe drumul Capul Greco – Paralimni. La Konnos se leagă de traseele de la Capul Greco.",
    },
  } as Record<S, HikeText>,
} satisfies HikesDict;
