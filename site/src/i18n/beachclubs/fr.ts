// Beach clubs, French. Same keys and signatures as en.ts.
// Terms: « beach club » stays as it is (plural « beach clubs »), a beach bar is « bar de plage », a
// sunbed or lounger « transat », a set « deux transats avec parasol », a cabana « cabana » (feminine), a minimum spend
// « dépense minimale ». Nouns after a count agree with it through sg() (as in ../wineries/fr.ts). Club, hotel and street
// names and Instagram handles stay in Latin script. Typography: a narrow no-break space (U+202F) before : ; ? ! and %,
// inside « », before € and as the thousands separator, as in ../fr.ts.
import type { ClubsDict, QA, S } from "./en";

const sg = (s: S) => Number(s.replace(/\D/g, "")) < 2;

export const clubsFr = {
  nav: "Beach clubs",
  /** /beach-clubs/: every club by area, one table, how the pages are made, general questions */
  index: {
    h1: "Beach clubs à Chypre",
    seoTitle: "Beach clubs à Chypre : prix des transats, piscines et DJ",
    desc: "Beach clubs et bars de plage de Chypre avec leurs propres transats, par secteur : prix, piscines, musique, cuisine, réservation et adresses ouvertes en hiver.",
    lead: "Une page par beach club ou bar de plage qui a ses propres transats et accueille des visiteurs extérieurs, de la baie de Nissi à Latchi. Ce que coûte un transat et ce que le prix comprend, s'il y a une piscine ou un DJ, comment réserver et quand la saison se termine, avec une date pour chaque prix.",
    areasH: "Secteurs",
    marksH: "Mention",
    listH: "Beach clubs",
    count: (n: S) => `Beach clubs : ${n}`,
    tableH: "Tous les beach clubs comparés",
    /** n: number of clubs in the table */
    tableNote: (n: S) => `Beach clubs et bars de plage : ${n}. Transats : le dernier prix que nous avons trouvé, ce qu'il comprend et l'année dont il date ; un tiret signifie que nous n'avons trouvé aucun prix. Appuyez sur un nom pour ouvrir sa page.`,
    cols: { club: "Beach club", place: "Où", kind: "Type", beds: "Transats", extras: "Sur place", booking: "Réservation", season: "Saison" },
    howH: "Comment ces pages sont faites",
    how: [
      "Nous ne sommes pas allés dans ces lieux au nom du portail, et nous ne leur donnons pas de note. Chaque page rassemble ce que le club publie sur lui-même, la presse locale et des avis de clients datés, et toutes les sources sont listées en bas de page.",
      "Pour figurer ici, un lieu doit avoir ses propres transats, accepter des personnes qui ne séjournent pas à l'hôtel et avoir donné signe de vie pendant la saison 2026. Les hôtels qui vendent une journée au bord de la piscine sont dans la rubrique des day pass d'hôtel.",
      "Les prix changent chaque saison et diffèrent souvent entre la semaine et le week-end. Pour environ un tiers des clubs, nous n'avons trouvé aucun prix ; nous le disons alors, plutôt que de deviner. Appelez ou écrivez avant d'y aller, surtout en juillet et en août.",
      "Les photos restent sur Instagram. Les publications n'apparaissent sur la page que lorsque vous appuyez sur « Voir les posts Instagram » ; d'ici là, la page ne charge rien depuis Instagram.",
    ],
    faqH: "Beach clubs à Chypre : questions",
    faq: [
      { q: "Combien coûte une journée dans un beach club à Chypre ?", a: "L'écart est grand. En 2026, un transat ou deux coûtaient de 3,50 € à 10 € dans les bars de plage simples, de 20 € à 30 € par personne dans un club avec service complet comme Antasia à Paphos, de 50 € à 70 € pour deux au Riva Beachouse à Ayia Napa et 50 € par personne au Nammos à Limassol. Les repas et les boissons s'ajoutent presque partout." },
      { q: "Faut-il réserver un transat à l'avance ?", a: "Dans les clubs d'Ayia Napa et de Limassol, c'est prudent en juillet et en août, et les week-ends pendant tout l'été. Plusieurs prennent les réservations en ligne et demandent un acompte ou le paiement intégral. Dans les bars de plage plus petits, on vient en général sans réserver." },
      { q: "Y a-t-il des transats gratuits à Chypre ?", a: "Certains bars de plage laissent leurs transats gratuitement aux clients qui commandent à manger ou à boire, par exemple les deux d'Argaka, près de Polis. Sur les plages publiques, vous pouvez toujours poser votre serviette sans rien payer, et les transats municipaux ont des prix maximums officiels." },
      { q: "Quels beach clubs sont ouverts en hiver ?", a: "La plupart ferment entre novembre et mars ou avril. Plusieurs, à Larnaca et à Limassol, restent ouverts toute l'année comme restaurants, parfois avec quelques transats les jours de beau temps. Le tableau indique ce que chaque club dit de sa saison." },
      { q: "Peut-on venir avec des enfants ?", a: "En général oui, et plusieurs clubs ont une aire de jeux ou une eau peu profonde juste devant. Quelques-uns réservent une piscine ou un espace bar aux adultes, et les jours de fête avec DJ sont bruyants : consultez la page du club et son programme pour le jour voulu." },
    ] as QA[],
  },
  /** home page tile and block */
  portal: {
    /** n: number of clubs */
    d: (n: S) => `${n} ${sg(n) ? "beach club ou bar de plage" : "beach clubs et bars de plage"} : prix des transats, piscines, musique et saison.`,
    k: "Beach clubs",
    h: "Choisir sa place au bord de la mer",
    s: (n: S) => (sg(n) ? "beach club avec sa propre page" : "beach clubs avec leur propre page"),
    p: (v: { n: S; areas: S }) => `${v.n} ${sg(v.n) ? "beach club ou bar de plage" : "beach clubs et bars de plage"} dans ${v.areas} ${sg(v.areas) ? "secteur" : "secteurs"} : ce que coûte un transat et ce que le prix comprend, où trouver une piscine ou un DJ, comment réserver et qui reste ouvert en hiver.`,
    cta: "Tous les beach clubs",
    alt: "Parasols en chaume, transats et palmiers au bord de la mer près de Paphos",
  },
  ui: {
    factsH: "En bref",
    since: "Depuis",
    place: "Plage",
    address: "Adresse",
    kind: "Type",
    hotel: "Hôtel",
    beds: "Transats",
    booking: "Réservation",
    hours: "Horaires",
    season: "Saison",
    minAge: "Âge",
    /** n: minimum age */
    minAgeV: (n: S) => `À partir de ${n} ans`,
    map: "Ouvrir dans Google Maps",
    website: "Site web",
    phone: "Téléphone",
    checked: (d: S) => `Vérifié le ${d}. Les horaires et les prix changent : consultez le site ou l'Instagram du club, ou appelez-le, avant d'y aller.`,
    checkedNoIg: (d: S) => `Vérifié le ${d}. Les horaires et les prix changent : appelez le club avant d'y aller.`,
    photosH: (n: S) => `${n} sur Instagram`,
    own: "Publication du club",
    guest: "Publication d'un visiteur",
    load: "Voir les posts Instagram",
    frame: (by: S) => `Publication Instagram de @${by}`,
    faqH: (n: S) => `${n} : questions`,
    sourcesH: "Sources",
    sourcesNote: "Nous n'y sommes pas allés nous-mêmes. Cette page est rédigée à partir des sources ci-dessous, avec nos propres mots.",
    kindSrc: {
      own: "site ou pages du club", official: "source officielle", map: "carte", site: "site web", instagram: "publication Instagram",
      review: "avis", guide: "guide de voyage", listing: "fiche d'annuaire", news: "article de presse",
    } as Record<S, S>,
    /** short labels for the table and the cards */
    kinds: { "beach-club": "Beach club", "beach-bar": "Bar de plage" } as Record<S, S>,
    feature: { cabanas: "Cabanas", pool: "Piscine", dj: "DJ", events: "Événements", watersports: "Sports nautiques", kids: "Pour les enfants", parking: "Parking" } as Record<S, S>,
    /** what a published price buys; p: the price ("€30" or "€50 – €70") */
    per: {
      bed: (p: S) => `${p} le transat`, two: (p: S) => `${p} pour deux`, set: (p: S) => `${p} les deux avec parasol`,
      person: (p: S) => `${p} par personne`, group: (p: S) => `${p} pour 2 à 4 personnes`,
    },
    bedFree: "Gratuits pour les clients qui consomment",
    /** chip on a card; p: the price with its unit */
    bedChip: (p: S) => `Transats : ${p}`,
    bookings: { required: "Obligatoire", advised: "Conseillée", "walk-in": "Sans réservation", unknown: "Se renseigner" } as Record<S, S>,
    allYear: "Ouvert toute l'année",
    seasonal: "Fermé en hiver",
    weatherLink: (n: S) => `Météo à ${n} mois par mois`,
    rentLink: (n: S) => `Location de voiture à ${n}`,
    /** link from a club's page to our page about the beach it stands on; n: beach name */
    beachLink: (n: S) => `La plage : ${n}`,
    /** link to our restaurant page of the same place; n: its name */
    foodPageLink: (n: S) => `${n}, côté restaurant`,
    /** link from our restaurant page to the club page of the same place; n: its name */
    clubPageLink: (n: S) => `${n} : transats et beach club`,
  },
} satisfies ClubsDict;
