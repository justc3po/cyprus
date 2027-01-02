// Cafés and bakeries, Romanian: keys and signatures as in en.ts.
import type { CafesDict } from "./en";

export const cafesRo = {
  nav: "Cafenele și brutării",
  /** /cafes/: every place with filters, short tips, general questions */
  index: {
    h1: "Cafenele și brutării în Cipru",
    seoTitle: "Cafenele, cafea de specialitate și brutării în Cipru",
    desc: (n: string) => `Cafenele, prăjitorii, brutării și cofetării din Cipru (${n}), în Nicosia, Limassol, Larnaca, Paphos și Troodos: ce comanzi, prețuri, program și hărți.`,
    lead: (n: string) => `Unde mergi pentru o cafea bună, pâine proaspătă sau ceva dulce. Pe listă sunt prăjitorii de cafea, brutării cu maia, un food truck cu clătite și o cafenea cu grădină lângă pădurea unui sat (${n} în total). Pentru fiecare: ce comanzi, cât costă și când e deschis.`,
    pickH: "Ce cafenea ți se potrivește",
    /** `to`: pages the line links to, "cafe:<town>/<slug>" or "food:<town>/<slug>" */
    picks: [
      { t: "Cafea prăjită pe loc", p: "Paul's din Larnaca prăjește cafeaua chiar în local. Amber & Joe are propriul laborator de prăjire în Nicosia.", to: ["cafe:larnaca/pauls-coffee-roasters", "cafe:nicosia/amber-and-joe"] },
      { t: "Pâine cu maia", p: "Nomad în Limassol, Honest Bread în Nicosia și Fika, lângă mare, în Larnaca.", to: ["cafe:limassol/nomad-bread-and-coffee", "cafe:nicosia/honest-bread", "food:larnaca/fika-bakery"] },
      { t: "Localuri ca pe vremuri", p: "Hurricane coace plăcinte cu brânză în Nicosia veche din 1942. Takis Georgiou face sandvișuri calde în Larnaca din 1950.", to: ["food:nicosia/hurricane-bakery", "food:larnaca/takis-georgiou-kafeneio"] },
      { t: "Fără gluten", p: "Puta Gluta din Paphos coace chifle și plăcinte cipriote fără gluten.", to: ["cafe:paphos/mou-floon-puta-gluta"] },
      { t: "Ceva cald și dulce", p: "Loukoumades la Lokmakos, bougatsa la Giagia Victoria și clătite de la food truckul Kreppa.", to: ["cafe:larnaca/lokmakos", "cafe:nicosia/giagia-victoria", "cafe:limassol/kreppa"] },
      { t: "Cu copii", p: "Twins Coffee din Pyrga are o grădină mare, lângă un parc.", to: ["cafe:larnaca/twins-coffee"] },
    ],
    filterH: "Arată cafenele și brutării",
    count: (n: string) => `Localuri: ${n}`,
    all: "Toate",
    areaLabel: "Zonă",
    kindLabel: "Ce cauți",
    none: "Încă nu avem localuri de acest fel aici.",
    faqH: "Cafenele în Cipru: întrebări",
    faq: [
      { q: "Cât costă o cafea în Cipru?", a: "În meniurile de livrare ale cafenelelor de pe această pagină, un cappuccino costa 3,20–3,50 € în decembrie 2026. O cafea cipriotă e de obicei mai ieftină. La tejghea prețurile pot fi altele." },
      { q: "Cum comand o cafea cipriotă?", a: "Se fierbe într-un ibric mic, din cafea măcinată fin, și se servește într-o ceașcă mică. Spune sketos pentru una fără zahăr, metrios pentru una cu puțin zahăr și glykos pentru una dulce. Nu o amesteca și lasă zațul în ceașcă." },
      { q: "Ce să încerc într-o brutărie cipriotă?", a: "O plăcintă cu tahini, una cu măsline, una cu halloumi și un koulouri, un colac subțire cu susan. Flaounes, plăcinte cu brânză și mentă, se coc de Paște." },
      { q: "Ce cafenele sunt deschise duminica?", a: "Nomad în Limassol și Constantinides, Amber & Joe și Giraffe în Nicosia sunt deschise în fiecare zi. Green Colibri din Nicosia și Mou Floon din Paphos sunt închise duminica, la fel și Paul's din Larnaca, după cele mai multe fișe." },
      { q: "Unde pot lucra la laptop?", a: "Ghidurile numesc cafeneaua Central de la Amber & Joe și Green Colibri, ambele în Nicosia. Paul's din Larnaca are înăuntru o masă mare cu prize." },
      { q: "Există produse de patiserie fără gluten?", a: "Da. Puta Gluta din Paphos coace doar fără gluten, dar împarte localul cu o cofetărie care folosește făină obișnuită. Dacă ai boala celiacă, întreabă cum sunt separate cele două bucătării." },
    ],
    howH: "Cum sunt făcute aceste pagini",
    how: [
      "Nu am încercat aceste localuri în numele portalului și nu le dăm note. Fiecare pagină adună ce spune cafeneaua despre sine, recenzii și ghiduri publicate și meniurile pe care le-am putut găsi. Toate sursele sunt listate în josul fiecărei pagini.",
      "Prețurile și programul au fost verificate în decembrie 2026. Multe prețuri sunt din meniurile de livrare, iar la tejghea pot fi mai mici.",
      "Pe listă sunt și restaurantele în care micul dejun sau cafeaua e lucrul principal. Paginile lor sunt în secțiunea de restaurante.",
      "Fotografiile rămân pe Instagram. Postările apar pe pagină doar când apeși „Vezi postări de pe Instagram”; până atunci pagina nu încarcă nimic de pe Instagram.",
    ],
    pickHow: "Marcajul „Alegerea redacției” îl primesc localuri pe care le-am ales din listele bloggerilor culinari din Cipru și din liste asemănătoare. Este selecția noastră, nu o notă, și nu am fost noi înșine acolo. O primește și fiecare loc a cărui pagină are mai mult de trei videoclipuri.",
  },
  /** home page tile and block */
  portal: {
    d: (n: string) => `Cafenele, prăjitorii și brutării (${n}): ce comanzi, prețuri și program.`,
    k: "Cafenele și brutării",
    h: "O cafea și ceva scos din cuptor",
    s: (_n: string) => "cafenele și brutării",
    p: (v: { n: string; bakery: string }) => `Localuri pentru cafea, pâine și dulciuri: ${v.n} în total, dintre care ${v.bakery} cu cuptor propriu. Pentru fiecare: ce comanzi, cât costă și când e deschis.`,
    cta: "Toate cafenelele și brutăriile",
    alt: "O ceașcă de cafea și un pahar cu apă pe un zid de piatră, deasupra mării",
  },
  ui: {
    /** what a place is for (`cafe` in the data): the buttons of the filter and the chips on the cards */
    kinds: { coffee: "Cafea", bakery: "Brutărie", sweets: "Dulciuri și deserturi", brunch: "Mic dejun și brunch", icecream: "Înghețată" } as Record<string, string>,
    offer: "Ce fac",
    checked: (d: string) => `Verificat pe ${d}. Programul se schimbă: uită-te pe Instagramul cafenelei înainte să mergi.`,
    /** the same, for a place without Instagram */
    checkedNoIg: (d: string) => `Verificat pe ${d}. Programul se schimbă: sună înainte să mergi.`,
    own: "Postarea cafenelei",
    sourcesNote: "Nu am fost noi aici. Pagina e alcătuită din sursele de mai jos, cu cuvintele noastre.",
    kindSrc: { own: "Instagramul cafenelei", site: "site-ul cafenelei", instagram: "postarea unui client pe Instagram", review: "recenzie", guide: "ghid", listing: "fișă în catalog" } as Record<string, string>,
    moreH: "Alte cafenele și brutării",
    moreIn: (n: string) => `Alte cafenele din zonă: ${n}`,
    allCta: "Toate cafenelele și brutăriile",
  },
} satisfies CafesDict;
