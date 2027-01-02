// Cafés and bakeries, Swedish: keys and signatures as in en.ts. The reader is «du», Paphos is «Pafos», `count` puts the number after a colon.
import type { CafesDict } from "./en";

export const cafesSv = {
  nav: "Kaféer och bagerier",
  /** /cafes/: every place with filters, short tips, general questions */
  index: {
    h1: "Kaféer och bagerier på Cypern",
    seoTitle: "Kaféer, kafferosterier och bagerier på Cypern",
    desc: (n: string) => `${n} kaféer, rosterier, bagerier och dessertställen i Nicosia, Limassol, Larnaca, Pafos och Troodos: vad du ska beställa, priser, tider och kartor.`,
    lead: (n: string) => `Hit går du för en god kaffe, färskt bröd eller något sött. Här är ${n} ställen, från rosterier och surdegsbagerier till en crêpevagn och ett trädgårdskafé vid en byskog. För varje ställe: vad du ska beställa, vad det kostar och när det är öppet.`,
    pickH: "Vilket kafé för vad",
    /** `to`: pages the line links to, "cafe:<town>/<slug>" or "food:<town>/<slug>" */
    picks: [
      { t: "Kaffe som rostas på plats", p: "Paul's i Larnaca rostar i butiken. Amber & Joe har ett eget rostningslabb i Nicosia.", to: ["cafe:larnaca/pauls-coffee-roasters", "cafe:nicosia/amber-and-joe"] },
      { t: "Surdegsbröd", p: "Nomad i Limassol, Honest Bread i Nicosia och Fika vid havet i Larnaca.", to: ["cafe:limassol/nomad-bread-and-coffee", "cafe:nicosia/honest-bread", "food:larnaca/fika-bakery"] },
      { t: "Ställen av gamla sorten", p: "Hurricane har bakat ostpajer i gamla Nicosia sedan 1942. Takis Georgiou har gjort varma smörgåsar i Larnaca sedan 1950.", to: ["food:nicosia/hurricane-bakery", "food:larnaca/takis-georgiou-kafeneio"] },
      { t: "Utan gluten", p: "Puta Gluta i Pafos bakar cypriotiska bullar och pajer utan gluten.", to: ["cafe:paphos/mou-floon-puta-gluta"] },
      { t: "Varmt och sött", p: "Loukoumades på Lokmakos, bougatsa på Giagia Victoria och crêpes från vagnen Kreppa.", to: ["cafe:larnaca/lokmakos", "cafe:nicosia/giagia-victoria", "cafe:limassol/kreppa"] },
      { t: "Med barn", p: "Twins Coffee i Pyrga har en stor trädgård intill en park.", to: ["cafe:larnaca/twins-coffee"] },
    ],
    filterH: "Visa kaféer och bagerier",
    count: (n: string) => `Ställen: ${n}`,
    all: "Alla",
    areaLabel: "Område",
    kindLabel: "Vad du är sugen på",
    none: "Här finns inga ställen av den här sorten än.",
    faqH: "Kaféer på Cypern: frågor",
    faq: [
      { q: "Vad kostar en kaffe på Cypern?", a: "På leveransmenyerna för kaféerna på den här sidan kostade en cappuccino 3,20 till 3,50 € i december 2026. En cypriotisk kaffe är oftast billigare. Priserna över disk kan vara andra." },
      { q: "Hur beställer jag en cypriotisk kaffe?", a: "Den kokas i en liten kanna med finmalet kaffe och serveras i en liten kopp. Säg sketos för utan socker, metrios för lite socker och glykos för söt. Rör inte om, och lämna sumpen i koppen." },
      { q: "Vad ska jag prova på ett cypriotiskt bageri?", a: "En tahinipaj, en olivpaj, en halloumipaj och en koulouri, en brödring med sesam. Flaounes, pajer med ost och mynta, bakas till påsk." },
      { q: "Vilka kaféer har öppet på söndagar?", a: "Nomad i Limassol och Constantinides, Amber & Joe och Giraffe i Nicosia har öppet varje dag. Green Colibri i Nicosia och Mou Floon i Pafos har stängt på söndagar, och enligt de flesta listningar även Paul's i Larnaca." },
      { q: "Var kan jag sitta och arbeta vid datorn?", a: "Guiderna nämner Amber & Joes kafé Central och Green Colibri i Nicosia. Paul's i Larnaca har ett stort bord inomhus med eluttag." },
      { q: "Finns det glutenfria bakverk?", a: "Ja. Puta Gluta i Pafos bakar bara utan gluten, men delar butik med en konditoridisk som använder vanligt mjöl. Har du celiaki, fråga hur de två köken hålls åtskilda." },
    ],
    howH: "Så görs de här sidorna",
    how: [
      "Vi har inte provat de här ställena för portalens räkning, och vi betygsätter dem inte. Varje sida samlar det kaféet säger om sig självt, publicerade recensioner och guider och de menyer vi kunde hitta. Alla källor listas längst ner på varje sida.",
      "Priser och öppettider kontrollerades i december 2026. Många priser kommer från leveransmenyer, och över disk kan de vara lägre.",
      "Restauranger där frukost eller kaffe är det viktigaste finns också på den här listan. Deras sidor ligger i avdelningen med restauranger.",
      "Bilderna ligger kvar på Instagram. Inläggen visas på en sida först när du trycker på ”Se inlägg på Instagram”; fram till dess laddar sidan ingenting från Instagram.",
    ],
    pickHow: "Märket ”Redaktionens val” går till ställen som vi har valt ur sammanställningar från matbloggare på Cypern och liknande listor. Det är vårt urval, inte ett betyg, och vi har inte varit där själva. Den får också varje plats vars sida har fler än tre videor.",
  },
  /** home page tile and block */
  portal: {
    d: (n: string) => `${n} kaféer, rosterier och bagerier: vad du ska beställa, priser och öppettider.`,
    k: "Kaféer och bagerier",
    h: "Kaffe och något ur ugnen",
    s: (_n: string) => "kaféer och bagerier",
    p: (v: { n: string; bakery: string }) => `${v.n} ställen för kaffe, bröd och sött, ${v.bakery} av dem med egen ugn. För varje ställe: vad du ska beställa, vad det kostar och när det är öppet.`,
    cta: "Alla kaféer och bagerier",
    alt: "En kopp kaffe och ett glas vatten på en stenmur ovanför havet",
  },
  ui: {
    /** what a place is for (`cafe` in the data): the buttons of the filter and the chips on the cards */
    kinds: { coffee: "Kaffe", bakery: "Bageri", sweets: "Sötsaker och desserter", brunch: "Frukost och brunch", icecream: "Glass" } as Record<string, string>,
    offer: "Vad de gör",
    checked: (d: string) => `Kontrollerat ${d}. Öppettiderna ändras: titta på kaféets Instagram innan du går dit.`,
    /** the same, for a place without Instagram */
    checkedNoIg: (d: string) => `Kontrollerat ${d}. Öppettiderna ändras: ring innan du går dit.`,
    own: "Kaféets inlägg",
    sourcesNote: "Vi har inte varit här själva. Sidan bygger på källorna nedan, återgivna med våra egna ord.",
    kindSrc: { own: "kaféets Instagram", site: "kaféets webbplats", instagram: "en gästs Instagraminlägg", review: "recension", guide: "guide", listing: "katalogpost" } as Record<string, string>,
    moreH: "Fler kaféer och bagerier",
    moreIn: (n: string) => `Fler kaféer i området: ${n}`,
    allCta: "Alla kaféer och bagerier",
  },
} satisfies CafesDict;
