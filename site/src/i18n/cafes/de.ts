// Cafés and bakeries, German. Same keys and signatures as en.ts.
import type { CafesDict } from "./en";

export const cafesDe = {
  nav: "Cafés und Bäckereien",
  /** /cafes/: every place with filters, short tips, general questions */
  index: {
    h1: "Cafés und Bäckereien auf Zypern",
    seoTitle: "Cafés, Kaffeebars und Bäckereien auf Zypern",
    desc: (n: string) => `${n} Cafés, Röstereien, Bäckereien und Dessertläden in Nikosia, Limassol, Larnaka, Paphos und im Troodos: was man bestellt, Preise, Zeiten und Karten.`,
    lead: (n: string) => `Wohin für einen guten Kaffee, frisches Brot oder etwas Süßes? Hier stehen ${n} Adressen, von Röstereien und Sauerteigbäckereien bis zum Crêpe-Truck und zum Gartencafé am Wald eines Dorfes. Zu jeder steht, was man bestellt, was es kostet und wann geöffnet ist.`,
    pickH: "Welches Café wofür",
    /** `to`: pages the line links to, "cafe:<town>/<slug>" or "food:<town>/<slug>" */
    picks: [
      { t: "Kaffee, vor Ort geröstet", p: "Paul's in Larnaka röstet im Laden. Amber & Joe hat ein eigenes Röstlabor in Nikosia.", to: ["cafe:larnaca/pauls-coffee-roasters", "cafe:nicosia/amber-and-joe"] },
      { t: "Sauerteigbrot", p: "Nomad in Limassol, Honest Bread in Nikosia und Fika am Meer in Larnaka.", to: ["cafe:limassol/nomad-bread-and-coffee", "cafe:nicosia/honest-bread", "food:larnaca/fika-bakery"] },
      { t: "Wie früher", p: "Hurricane backt seit 1942 Käsepasteten in der Altstadt von Nikosia. Takis Georgiou macht seit 1950 getoastete Sandwiches in Larnaka.", to: ["food:nicosia/hurricane-bakery", "food:larnaca/takis-georgiou-kafeneio"] },
      { t: "Ohne Gluten", p: "Puta Gluta in Paphos backt zyprische Brötchen und Pasteten ohne Gluten.", to: ["cafe:paphos/mou-floon-puta-gluta"] },
      { t: "Heiß und süß", p: "Loukoumades bei Lokmakos, Bougatsa bei Giagia Victoria und Crêpes aus dem Truck von Kreppa.", to: ["cafe:larnaca/lokmakos", "cafe:nicosia/giagia-victoria", "cafe:limassol/kreppa"] },
      { t: "Mit Kindern", p: "Twins Coffee in Pyrga hat einen großen Garten neben einem Park.", to: ["cafe:larnaca/twins-coffee"] },
    ],
    filterH: "Cafés und Bäckereien anzeigen",
    count: (n: string) => `Adressen: ${n}`,
    all: "Alle",
    areaLabel: "Gegend",
    kindLabel: "Was man sucht",
    none: "Hier gibt es noch keine Adressen dieser Art.",
    faqH: "Cafés auf Zypern: Fragen",
    faq: [
      { q: "Was kostet ein Kaffee auf Zypern?", a: "Auf den Lieferkarten der Cafés auf dieser Seite kostete ein Cappuccino im Dezember 2026 3,20 bis 3,50 €. Ein zyprischer Kaffee ist meist günstiger. An der Theke können die Preise anders sein." },
      { q: "Wie bestellt man einen zyprischen Kaffee?", a: "Er wird mit fein gemahlenem Kaffee in einem kleinen Kännchen aufgekocht und in einer kleinen Tasse serviert. Sketos heißt ohne Zucker, metrios mit wenig Zucker und glykos süß. Nicht umrühren, und den Kaffeesatz in der Tasse lassen." },
      { q: "Was sollte man in einer zyprischen Bäckerei probieren?", a: "Tahini-Gebäck, Olivengebäck, Halloumi-Pasteten und Koulouri, einen Brotkringel mit Sesam. Flaounes, Pasteten mit Käse und Minze, werden zu Ostern gebacken." },
      { q: "Welche Cafés haben sonntags geöffnet?", a: "Nomad in Limassol sowie Constantinides, Amber & Joe und Giraffe in Nikosia haben jeden Tag geöffnet. Green Colibri in Nikosia und Mou Floon in Paphos sind sonntags geschlossen, Paul's in Larnaka laut den meisten Verzeichnissen auch." },
      { q: "Wo kann man am Laptop arbeiten?", a: "Guides nennen das Café Central von Amber & Joe und Green Colibri in Nikosia. Paul's in Larnaka hat drinnen einen großen Tisch mit Steckdosen." },
      { q: "Gibt es glutenfreies Gebäck?", a: "Ja. Puta Gluta in Paphos backt nur ohne Gluten, teilt sich den Laden aber mit einer Patisserie, die normales Mehl verwendet. Wer Zöliakie hat, sollte fragen, wie die beiden Küchen getrennt werden." },
    ],
    howH: "Wie diese Seiten entstehen",
    how: [
      "Wir haben diese Cafés und Bäckereien nicht im Auftrag des Portals ausprobiert und bewerten sie nicht. Jede Seite trägt zusammen, was das Café über sich selbst sagt, was in veröffentlichten Kritiken und Guides steht und welche Karten wir finden konnten. Alle Quellen sind unten auf jeder Seite aufgeführt.",
      "Preise und Öffnungszeiten haben wir im Dezember 2026 geprüft. Viele Preise stammen von Lieferkarten, an der Theke können sie niedriger sein.",
      "Auch Restaurants, in denen es vor allem um Frühstück oder Kaffee geht, stehen auf dieser Liste. Ihre Seiten sind im Bereich Restaurants.",
      "Die Fotos bleiben auf Instagram. Die Beiträge erscheinen auf einer Seite erst nach einem Klick auf „Instagram-Posts ansehen“; bis dahin lädt die Seite nichts von Instagram.",
    ],
    pickHow: "Das Zeichen „Tipp der Redaktion“ bekommen Adressen, die wir aus Zusammenstellungen von Food-Blogs auf Zypern und ähnlichen Listen ausgewählt haben. Es ist unsere Auswahl und keine Bewertung, und wir waren dort nicht selbst. Sie bekommt auch jeder Ort, auf dessen Seite mehr als drei Videos stehen.",
  },
  /** home page tile and block */
  portal: {
    d: (n: string) => `${n} Cafés, Röstereien und Bäckereien: was man bestellt, Preise und Zeiten.`,
    k: "Cafés und Bäckereien",
    h: "Kaffee und etwas aus dem Ofen",
    s: (_n: string) => "Cafés und Bäckereien",
    p: (v: { n: string; bakery: string }) => `${v.n} Adressen für Kaffee, Brot und Süßes, davon mit eigener Backstube: ${v.bakery}. Zu jeder steht, was man bestellt, was es kostet und wann geöffnet ist.`,
    cta: "Alle Cafés und Bäckereien",
    alt: "Eine Tasse Kaffee und ein Glas Wasser auf einer Steinmauer über dem Meer",
  },
  ui: {
    /** what a place is for (`cafe` in the data): the buttons of the filter and the chips on the cards */
    kinds: { coffee: "Kaffee", bakery: "Bäckerei", sweets: "Süßes und Desserts", brunch: "Frühstück und Brunch", icecream: "Eis" } as Record<string, string>,
    offer: "Was es gibt",
    checked: (d: string) => `Stand: ${d}. Öffnungszeiten ändern sich: vor dem Besuch am besten auf dem Instagram-Konto des Cafés nachsehen.`,
    /** the same, for a place without Instagram */
    checkedNoIg: (d: string) => `Stand: ${d}. Öffnungszeiten ändern sich: vor dem Besuch am besten im Café anrufen.`,
    own: "Beitrag des Cafés",
    sourcesNote: "Wir waren hier nicht selbst. Diese Seite ist aus den unten genannten Quellen zusammengestellt, in eigenen Worten.",
    kindSrc: { own: "Instagram des Cafés", site: "Website des Cafés", instagram: "Instagram-Beitrag eines Gastes", review: "Kritik", guide: "Guide", listing: "Verzeichniseintrag" } as Record<string, string>,
    moreH: "Weitere Cafés und Bäckereien",
    moreIn: (n: string) => `Weitere Cafés in der Gegend: ${n}`,
    allCta: "Alle Cafés und Bäckereien",
  },
} satisfies CafesDict;
