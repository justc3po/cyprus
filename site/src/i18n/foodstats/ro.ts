// Restaurant statistics, Romanian. Same keys and signatures as en.ts. Area names passed into functions are never
// declined: they stand alone or before "pe hartă" («Ayia Napa pe hartă»). A count never sits right before a noun
// (numbers ≥ 20 would need "de", which depends on the value): the texts use "restaurante: N" or put the noun first.
import type { FoodStatsDict, V, TownV, QA, S } from "./en";

export const statsRo = {
  crumb: "În cifre",
  h1: "Restaurantele din Cipru în cifre",
  seoTitle: "Restaurantele din Cipru în cifre: date OpenStreetMap",
  desc: (v: V) => `Localuri pe harta sudului Ciprului: ${v.s.places}, pe orașe, bucătării și lanțuri. Date OpenStreetMap din ${v.date}, cu fișier CSV.`,
  eyebrow: (v: V) => `OpenStreetMap, ${v.date}`,
  lead: (v: V) => `Câte localuri unde se poate mânca și bea are pe hartă fiecare oraș din Cipru, care servesc mâncare locală, unde sunt lanțurile și prin ce se deosebesc stațiunile de orașe. Numărate pe OpenStreetMap la ${v.date}.`,
  tiles: { places: "localuri pe hartă", restaurant: "restaurante", cafe: "cafenele", bar: "baruri și puburi", fastFood: "fast-food" },
  tilesNote: (v: V) => `Sudul insulei, acoperit de ghidul nostru de restaurante. Și nordul are localuri pe hartă: ${v.n.places} (vezi mai jos).`,

  findingsH: "Ce arată cifrele",
  findings: (v: V) => [
    `Stațiunile mănâncă la restaurant, orașele beau cafea. În Ayia Napa revin pe hartă ${v.a.napa.perCafe} restaurante la fiecare cafenea, iar în Akamas (Peyia și Coral Bay) ${v.a.akamas.perCafe}. În Nicosia raportul este ${v.a.nicosia.perCafe}, iar în Limassol ${v.a.limassol.perCafe}: singura zonă cu mai multe cafenele decât restaurante (în plus, pe hartă lipsesc multe dintre restaurantele noi din Limassol, vezi mai jos).`,
    `Barurile țin de stațiuni: în Ayia Napa (${v.a.napa.barPct}) și în Protaras (${v.a.protaras.barPct}), aproximativ unul din patru localuri e bar sau pub, față de ${v.a.nicosia.barPct} în Nicosia, ${v.a.limassol.barPct} în Limassol și ${v.a.troodos.barPct} în satele din Troodos.`,
    `Lanțurile țin de orașe. În Strovolos, suburbia de la sud de centrul Nicosiei, ${v.a.strovolos.chainPct} dintre localuri poartă marca unui lanț, iar dintre cafenele, ${v.a.strovolos.cafeChainPct}. În Nicosia proporția este de ${v.a.nicosia.chainPct}, în Limassol de ${v.a.limassol.chainPct}, în Larnaca de ${v.a.larnaca.chainPct}; în stațiuni de ${v.resortChains}; în satele din Troodos de ${v.a.troodos.chainPct}.`,
    `Mâncarea locală e mâncare de munte. Dintre restaurantele satelor din Troodos a căror bucătărie apare pe hartă, ${v.a.troodos.localPct} servesc mâncare grecească sau cipriotă (${v.a.troodos.local} din ${v.a.troodos.withCuisine}), iar în zona Polis și Latchi, ${v.a.latchi.localPct}. În Limassol proporția este de ${v.a.limassol.localPct}, în Larnaca de ${v.a.larnaca.localPct}.`,
    `Peștele ține de coastă, dar nu de orice coastă: peștele și fructele de mare apar la ${v.a.latchi.seafoodPct} dintre restaurantele cu bucătărie cunoscută din zona Polis și Latchi și la ${v.a.eastLimassol.seafoodPct} în estul Limassolului, față de ${v.a.limassol.seafoodPct} în Limassolul propriu-zis și ${v.a.nicosia.seafoodPct} în Nicosia.`,
    `Lanțul cu cele mai multe localuri pe hartă vinde cafea, nu burgeri: ${v.brands[0].name} (${v.brands[0].n}), apoi ${v.brands[1].name} (${v.brands[1].n}), ${v.brands[2].name} (${v.brands[2].n}) și ${v.brands[3].name} (${v.brands[3].n}).`,
  ],

  tableH: "Orașele comparate",
  tableNote: "Localuri pe OpenStreetMap, pe zone. Restaurante la o cafenea: câte restaurante revin la fiecare cafenea. Mâncare locală: proporția restaurantelor cu bucătărie cunoscută care servesc mâncare grecească sau cipriotă.",
  cols: { area: "Zona", places: "Localuri", restaurant: "Restaurante", cafe: "Cafenele", bar: "Baruri", fastFood: "Fast-food", perCafe: "Restaurante la o cafenea", chain: "Lanțuri", local: "Mâncare locală" },
  south: "Sudul insulei",
  north: "Nordul insulei",
  areas: {
    napa: "Ayia Napa", protaras: "Protaras (Paralimni–Deryneia)", larnaca: "Larnaca", nicosia: "Nicosia", strovolos: "Strovolos",
    limassol: "Limassol", eastLimassol: "Estul Limassolului (Germasogeia)", paphos: "Paphos", akamas: "Peyia și Coral Bay (Akamas)",
    latchi: "Polis și Latchi", troodos: "Satele din Troodos",
  },

  perCafeH: "Restaurante la o cafenea",
  perCafeNote: "Stațiunile din est și din vest au între două și patru restaurante la fiecare cafenea; orașele, aproximativ unul.",
  cuisineH: "Ce gătesc restaurantele",
  cuisineNote: (v: V) => `Proporție din restaurantele din sud a căror bucătărie apare pe hartă (${v.s.withCuisine}). Un restaurant cu mai multe bucătării e numărat la fiecare dintre ele, așa că proporțiile adunate depășesc 100%.`,
  family: {
    local: "Grecească și cipriotă", italian: "Italiană și pizza", seafood: "Pește și fructe de mare", asian: "Asiatică", grill: "Grătar și fripturi",
    mediterranean: "Mediteraneană", middleEast: "Orientul Mijlociu și kebab", burger: "Burgeri și americană", indian: "Indiană", international: "Internațională",
  },
  chainsH: "Lanțuri",
  chainsNote: "Proporția localurilor care poartă pe hartă marca unui lanț, pe zone.",
  brandsH: "Lanțurile cu cele mai multe localuri",
  brandCols: { brand: "Lanț", places: "Localuri", kind: "Mai ales" },
  kind: { cafe: "cafenea", restaurant: "restaurant", fastFood: "fast-food", bar: "bar", other: "altele" },

  mapH: "Cât de completă e harta",
  map: (v: V) => [
    `OpenStreetMap e desenată de voluntari, așa că îi lipsesc localuri, mai ales cele noi. Ca să vedem câte, am căutat pe hartă restaurantele din propriul nostru ghid (${v.guide.listed}): am găsit ${v.guide.found}. În Limassol, unde multe dintre ele s-au deschis în ultimii ani, doar ${v.guide.limassolFound} din ${v.guide.limassolListed}.`,
    `Așadar, numărul real de localuri e mai mare decât totalurile de pe această pagină. Proporțiile și comparația între zone sunt mai sigure decât totalurile.`,
    `Detaliile sunt și mai rare: programul apare pe hartă la ${v.s.hoursPct} dintre localuri, un site web la ${v.s.websitePct}, bucătăria la ${v.s.cuisinePct}.`,
  ],
  northH: "Nordul insulei",
  northText: (v: V) => `Localuri pe OpenStreetMap în nordul insulei: ${v.n.places}, dintre care restaurante: ${v.n.restaurant}, cafenele: ${v.n.cafe}, baruri și puburi: ${v.n.bar}, fast-food: ${v.n.fastFood}. Lanțurile sunt mai rare acolo (${v.n.chainPct} dintre localuri). Ghidul nostru de restaurante acoperă sudul, de aceea tabelele de mai sus sunt pentru sud.`,

  methodH: "Cum am numărat",
  method: (v: V) => [
    `Cifrele provin din OpenStreetMap, harta pe care o poate edita oricine, așa cum arăta la ${v.date}. Prin Overpass API am descărcat toate localurile din Cipru etichetate ca restaurant, cafenea, fast-food, bar, pub, grădină de bere, gelaterie sau food court; pe toată insula, în total: ${v.island}.`,
    `Fiecare local e numărat în zona al cărei contur pe OpenStreetMap îl cuprinde. Zonele sunt municipalitățile rezultate din reforma administrației locale din 2024; satele din Troodos sunt cinci grupări de comunități: Troodos, satele viticole din Limassol, Solea, Marathasa de Nord și Oreini. Un local desenat de două ori, ca punct și ca clădire, e numărat o singură dată.`,
    `Tipul localului este eticheta amenity din OpenStreetMap; puburile și grădinile de bere sunt numărate ca baruri. Un lanț este un local cu eticheta brand. Bucătăria este eticheta cuisine a restaurantelor; mâncarea grecească și cipriotă cuprinde valorile greek, cypriot, regional, local și meze. Proporțiile sunt afișate doar dacă se bazează pe cel puțin 20 de localuri.`,
  ],
  scriptLink: "Scriptul care produce aceste cifre",
  dataH: "Date",
  dataText: "Tabelul pe zone, cu toate numerele folosite pe această pagină, ca fișier CSV. La fel ca datele OpenStreetMap din care provine, este disponibil sub licența Open Database License.",
  dataLink: "Descarcă tabelul (CSV)",
  licence: "Date cartografice © contribuitorii OpenStreetMap",

  faqH: "Întrebări",
  faq: (v: V): QA[] => [
    { q: "Câte restaurante sunt în Cipru?", a: `Pe OpenStreetMap, restaurantele din sudul insulei sunt ${v.s.restaurant}, cele din nord ${v.n.restaurant}, în total ${v.islandRestaurants}; cu tot cu cafenele, baruri și fast-food: ${v.island}. Numărul real e mai mare: hărții îi lipsesc localuri, mai ales cele noi.` },
    { q: "Care oraș din Cipru are cele mai multe restaurante?", a: `Pe hartă: ${v.topRestaurants}. Numărătoarea se face pe municipalități, așa că suburbiile care sunt municipalități separate, precum Strovolos lângă Nicosia sau Germasogeia lângă Limassol, sunt numărate aparte.` },
    { q: "Unde găsești cel mai ușor mâncare cipriotă în Cipru?", a: `În satele din Troodos: acolo, ${v.a.troodos.localPct} dintre restaurantele cu bucătărie cunoscută servesc mâncare grecească sau cipriotă, față de ${v.s.localPct} în tot sudul. Urmează Polis și Latchi, cu ${v.a.latchi.localPct}.` },
    { q: "Unde sunt cele mai multe baruri?", a: `În stațiunile din est: barurile și puburile reprezintă ${v.a.napa.barPct} dintre localurile de pe hartă în Ayia Napa și ${v.a.protaras.barPct} în Protaras, față de ${v.s.barPct} în tot sudul.` },
    { q: "Pot folosi aceste cifre?", a: "Da. Citează contribuitorii OpenStreetMap și această pagină. Fișierul CSV este disponibil sub licența Open Database License, la fel ca datele cartografice din care provine." },
  ],
  moreH: "Mai multe",

  townH: (area: S) => `${area} pe hartă`,
  townText: (x: TownV) => `Localuri unde se poate mânca și bea, pe OpenStreetMap: ${x.places}, dintre care restaurante: ${x.restaurant}, cafenele: ${x.cafe}, baruri și puburi: ${x.bar}. Revin astfel ${x.perCafe} restaurante la o cafenea, față de ${x.southPerCafe} în tot sudul insulei.${x.localPct ? ` Dintre restaurantele cu bucătărie cunoscută, ${x.localPct} servesc mâncare grecească sau cipriotă.` : ""}`,
  townNote: (x: TownV) => `OpenStreetMap, ${x.date}. Hărții îi lipsesc unele localuri, mai ales cele noi.`,
  townLink: "Toate orașele comparate",
  indexText: "Câte restaurante, cafenele și baruri are pe hartă fiecare oraș, care servesc mâncare locală și unde sunt lanțurile.",
} satisfies FoodStatsDict;
