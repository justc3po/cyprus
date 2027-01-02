// Cafés and bakeries, French. Same keys and signatures as en.ts.
import type { CafesDict } from "./en";

export const cafesFr = {
  nav: "Cafés et boulangeries",
  /** /cafes/: every place with filters, short tips, general questions */
  index: {
    h1: "Cafés et boulangeries à Chypre",
    seoTitle: "Cafés, torréfacteurs et boulangeries à Chypre",
    desc: (n: string) => `${n} cafés, torréfacteurs, boulangeries et adresses de desserts à Nicosie, Limassol, Larnaca, Paphos et dans le Troodos : que commander, prix, horaires et plans.`,
    lead: (n: string) => `Où aller pour un bon café, du pain frais ou une douceur. Voici ${n} adresses, des torréfacteurs et des boulangeries au levain à un camion à crêpes et à un café avec jardin près d'une forêt de village. Pour chacune : que commander, combien ça coûte et quand c'est ouvert.`,
    pickH: "Quel café pour quelle envie",
    /** `to`: pages the line links to, "cafe:<town>/<slug>" or "food:<town>/<slug>" */
    picks: [
      { t: "Du café torréfié sur place", p: "Paul's, à Larnaca, torréfie dans sa boutique. Amber & Joe a son propre atelier de torréfaction à Nicosie.", to: ["cafe:larnaca/pauls-coffee-roasters", "cafe:nicosia/amber-and-joe"] },
      { t: "Du pain au levain", p: "Nomad à Limassol, Honest Bread à Nicosie et Fika au bord de la mer à Larnaca.", to: ["cafe:limassol/nomad-bread-and-coffee", "cafe:nicosia/honest-bread", "food:larnaca/fika-bakery"] },
      { t: "Des adresses à l'ancienne", p: "Hurricane fait des feuilletés au fromage dans la vieille ville de Nicosie depuis 1942. Takis Georgiou prépare des sandwichs grillés à Larnaca depuis 1950.", to: ["food:nicosia/hurricane-bakery", "food:larnaca/takis-georgiou-kafeneio"] },
      { t: "Sans gluten", p: "Puta Gluta, à Paphos, fait des petits pains et des tourtes chypriotes sans gluten.", to: ["cafe:paphos/mou-floon-puta-gluta"] },
      { t: "Chaud et sucré", p: "Les loukoumades de Lokmakos, la bougatsa de Giagia Victoria et les crêpes du camion Kreppa.", to: ["cafe:larnaca/lokmakos", "cafe:nicosia/giagia-victoria", "cafe:limassol/kreppa"] },
      { t: "Avec des enfants", p: "Twins Coffee, à Pyrga, a un grand jardin à côté d'un parc.", to: ["cafe:larnaca/twins-coffee"] },
    ],
    filterH: "Afficher les cafés et boulangeries",
    count: (n: string) => `Adresses : ${n}`,
    all: "Tous",
    areaLabel: "Secteur",
    kindLabel: "Vos envies",
    none: "Pas encore d'adresse de ce type ici.",
    faqH: "Cafés à Chypre : questions",
    faq: [
      { q: "Combien coûte un café à Chypre ?", a: "Sur les cartes de livraison des cafés de cette page, un cappuccino coûtait de 3,20 à 3,50 € en décembre 2026. Un café chypriote est en général moins cher. Au comptoir, les prix peuvent être différents." },
      { q: "Comment commander un café chypriote ?", a: "On le fait bouillir dans une petite casserole avec une mouture fine et on le sert dans une petite tasse. Dites sketos pour sans sucre, metrios pour un peu de sucre et glykos pour sucré. Ne le remuez pas, et laissez le marc au fond de la tasse." },
      { q: "Que goûter dans une boulangerie chypriote ?", a: "Une tourte au tahini, une tourte aux olives, une tourte au halloumi et un koulouri, un anneau de pain au sésame. Les flaounes, des tourtes au fromage et à la menthe, se font pour Pâques." },
      { q: "Quels cafés sont ouverts le dimanche ?", a: "Nomad à Limassol et Constantinides, Amber & Joe et Giraffe à Nicosie ouvrent tous les jours. Green Colibri à Nicosie et Mou Floon à Paphos sont fermés le dimanche, de même que Paul's à Larnaca d'après la plupart des annuaires." },
      { q: "Où travailler sur un ordinateur portable ?", a: "Les guides citent le café Central d'Amber & Joe et Green Colibri à Nicosie. Paul's, à Larnaca, a une grande table à l'intérieur avec des prises." },
      { q: "Trouve-t-on des produits sans gluten ?", a: "Oui. Puta Gluta, à Paphos, ne fait que du sans gluten, mais partage la boutique avec un comptoir de pâtisserie qui utilise de la farine ordinaire. Si vous avez la maladie cœliaque, demandez comment les deux cuisines sont séparées." },
    ],
    howH: "Comment ces pages sont faites",
    how: [
      "Nous n'avons pas essayé ces adresses au nom du portail, et nous ne leur donnons pas de note. Chaque page rassemble ce que le café dit de lui-même, des critiques et des guides publiés, et les cartes que nous avons pu trouver. Toutes les sources sont listées en bas de chaque page.",
      "Les prix et les horaires ont été vérifiés en décembre 2026. Beaucoup de prix viennent des cartes de livraison ; au comptoir, ils peuvent être plus bas.",
      "Les restaurants où l'on vient surtout pour le petit-déjeuner ou le café sont aussi dans cette liste. Leurs pages se trouvent dans la rubrique restaurants.",
      "Les photos restent sur Instagram. Les publications n'apparaissent sur une page que lorsque vous appuyez sur « Voir les posts Instagram » ; d'ici là, la page ne charge rien depuis Instagram.",
    ],
    pickHow: "La mention « Choix de la rédaction » revient à des adresses que nous avons retenues dans des sélections de blogueurs culinaires de Chypre et dans des listes du même genre. C'est notre choix, pas une note, et nous n'y sommes pas allés nous-mêmes. Elle revient aussi à chaque lieu dont la page réunit plus de trois vidéos.",
  },
  /** home page tile and block */
  portal: {
    d: (n: string) => `${n} cafés, torréfacteurs et boulangeries : que commander, prix et horaires.`,
    k: "Cafés et boulangeries",
    h: "Un café et quelque chose qui sort du four",
    s: (_n: string) => "cafés et boulangeries",
    p: (v: { n: string; bakery: string }) => `${v.n} adresses pour le café, le pain et les douceurs. Avec leur propre four : ${v.bakery}. Pour chacune : que commander, combien ça coûte et quand c'est ouvert.`,
    cta: "Tous les cafés et boulangeries",
    alt: "Une tasse de café et un verre d'eau sur un muret de pierre au-dessus de la mer",
  },
  ui: {
    /** what a place is for (`cafe` in the data): the buttons of the filter and the chips on the cards */
    kinds: { coffee: "Café", bakery: "Boulangerie", sweets: "Douceurs et desserts", brunch: "Petit-déjeuner et brunch", icecream: "Glaces" } as Record<string, string>,
    offer: "Ce qu'on y fait",
    checked: (d: string) => `Vérifié le ${d}. Les horaires changent : consultez l'Instagram du café avant d'y aller.`,
    /** the same, for a place without Instagram */
    checkedNoIg: (d: string) => `Vérifié le ${d}. Les horaires changent : appelez avant d'y aller.`,
    own: "Publication du café",
    sourcesNote: "Nous n'y sommes pas allés nous-mêmes. Cette page est rédigée à partir des sources ci-dessous, avec nos propres mots.",
    kindSrc: { own: "Instagram du café", site: "site du café", instagram: "publication Instagram d'un client", review: "critique", guide: "guide", listing: "fiche d'annuaire" } as Record<string, string>,
    moreH: "Autres cafés et boulangeries",
    moreIn: (n: string) => `Autres cafés du secteur : ${n}`,
    allCta: "Tous les cafés et boulangeries",
  },
} satisfies CafesDict;
