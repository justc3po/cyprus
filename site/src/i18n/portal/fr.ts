// Portal home page, French. Same keys and signatures as en.ts. Tone and terms follow ../fr.ts, ../rent/fr.ts and
// ../food/fr.ts: "vous", "à Chypre", "location de voiture", "température de la mer", "quand partir", "le massif du
// Troodos". Typography: a narrow no-break space (U+202F) before : ; ? ! and inside « », as in ../fr.ts.
import type { PortalDict } from "./en";

type S = string;
/** French singular for 0 and 1 («1 hôtel», «2 hôtels»). */
const sg = (s: S) => Number(s.replace(/\D/g, "")) < 2;

export const portalFr = {
  seoTitle: "Chypre : location de voiture, météo, restaurants, day pass",
  desc: (n: S) => `Chypre mois par mois : météo de ${n} villes et villages, température de la mer, prix de location de voiture, restaurants, day pass d'hôtel et quads à louer.`,
  heroKicker: "Guide de l'île",
  heroSub: "La météo de chaque ville et de chaque village, la location de voiture aux prix réels, où manger, et les piscines d'hôtel ouvertes pour la journée.",
  heroCta: "Météo actuelle",
  welcomeH: "Bienvenue à Chypre",
  /** o.n: places; o.food: restaurants; o.dp: hotels with a day pass; o.bikes: bike and quad rental companies. */
  welcome: (o: { julTx: S; janTx: S; swim: S; n: S; food: S; dp: S; bikes: S }) => [
    `Chypre est la troisième plus grande île de la Méditerranée. Sur la côte, une journée de juillet atteint environ ${o.julTx} °C et une journée de janvier environ ${o.janTx} °C, et la mer est assez chaude pour se baigner ${o.swim}.`,
    `Ce site réunit l'essentiel au même endroit : la météo des ${o.n} villes et villages, en ce moment et mois par mois ; les prix de location de voiture tirés d'une recherche en temps réel ; ${o.food} ${sg(o.food) ? "page de restaurant rédigée" : "pages de restaurants rédigées"} à partir de plusieurs sources, avec la liste des sources ; ${o.dp} ${sg(o.dp) ? "hôtel qui vend un day pass pour ses piscines" : "hôtels qui vendent un day pass pour leurs piscines"}, avec les prix des hôtels eux-mêmes ; et ${o.bikes} ${sg(o.bikes) ? "loueur" : "loueurs"} de scooters, de motos et de quads, avec le code de la route.`,
  ],
  planH: "Préparez votre voyage",
  deep: {
    rent: { k: "Location de voiture", h: "Prise en charge à l’aéroport ou en ville", s: (_n: S) => "offres de voitures", cta: "Chercher une voiture",
      p: (o: { n: S; towns: S; from: S; nd: S }) => `${o.n} offres dans ${o.towns} villes en une seule recherche, à partir de ${o.from} par jour, dont ${o.nd} sans caution. Les aéroports de Larnaca et de Paphos ont leurs propres pages, avec les voitures à prendre dès l’arrivée.` },
    places: { k: "Lieux à visiter", h: "Là où l’on tourne les reels", s: (_n: S) => "lieux", cta: "Tous les lieux",
      p: (o: { n: S; areas: S }) => `${o.n} lieux tirés des reels les plus vus sur Chypre sur Instagram, dans ${o.areas} régions\u202f: ce qu’on y trouve, le prix d’entrée, le point sur Google Maps et les reels eux-mêmes.` },
    food: { k: "Restaurants", h: "Où manger, ville par ville", s: (_n: S) => "restaurants", cta: "Tous les restaurants",
      p: (o: { n: S; towns: S }) => `${o.n} restaurants dans ${o.towns} villes, chacun décrit à partir de plusieurs sources\u202f: son histoire, quoi commander, la saison, le point exact sur Google Maps et des photos d’Instagram.` },
    daypass: { k: "Day pass d’hôtel", h: "La piscine d’un hôtel pour une journée", s: (_n: S) => "hôtels", cta: "Tous les day pass",
      p: (o: { n: S; towns: S; from: S }) => `${o.n} hôtels dans ${o.towns} villes vendent une journée à la piscine ou à la plage sans chambre, à partir de ${o.from} par adulte. Les prix viennent des hôtels, la plupart par téléphone ; certains ne les donnent que sur demande.` },
    bikes: { k: "Deux-roues et quads", h: "Scooters, quads et buggys", s: (_n: S) => "loueurs", cta: "Tous les loueurs",
      p: (o: { n: S; towns: S }) => `${o.n} loueurs dans ${o.towns} villes\u202f: prix, cautions et permis demandé, ainsi que les règles pour rouler à Chypre.` },
    hikes: { k: "Randonnées", h: "Des sentiers de la forêt à la mer", s: (_n: S) => "sentiers", cta: "Tous les sentiers",
      p: (o: { n: S; areas: S; open: S }) => `${o.n} sentiers nature tirés des listes du Département des forêts et du ministère du Tourisme de Chypre, dans ${o.areas} régions\u202f: longueur, durée de marche, difficulté et départ sur Google Maps. ${o.open} sont ouverts en ce moment\u202f; la plupart des sentiers du Troodos ferment l’hiver.` },
    byTown: "Par ville",
    byArea: "Par région",
    from: (x: S) => `dès ${x}`,
  },
  entries: {
    weather: { t: "Météo par mois", d: (n: S) => `En ce moment et mois par mois pour ${n} localités, avec la température de la mer, la pluie et l'indice UV.` },
    rent: { t: "Location de voiture", d: (from: S) => `Voitures dès ${from} par jour, en ville et dans les deux aéroports.` },
    food: { d: (n: S) => `${n} restaurants : leur histoire, quoi commander, la saison et des photos.` },
    /** n: rental companies */
    bikes: { d: (n: S) => `${n} ${sg(n) ? "loueur" : "loueurs"} de scooters, motos, quads et buggys : prix, cautions et permis demandé.` },
    /** n: hotels; from: the lowest adult price */
    daypass: { d: (n: S, from: S) => `${n} ${sg(n) ? "hôtel" : "hôtels"} où passer une journée à la piscine ou à la plage, dès ${from} par adulte.` },
    /** n: places on the places-to-visit page */
    places: { d: (n: S) => `${n} lieux tirés des reels les plus vus sur Chypre : plages, villages, ruines, tavernes, hôtels et beach clubs, avec le point sur la carte.` },
    /** n: trails on the hikes page */
    hikes: { d: (n: S) => `${n} sentiers nature du Troodos au cap Greco\u202f: longueur, durée, difficulté et lesquels sont ouverts.` },
    best: "Quand partir",
    sea: "Température de la mer",
  },
  seasonsH: "Chypre au fil des saisons",
  seasonsLead: "Moyennes sur la côte. Le massif du Troodos est bien plus frais.",
  seasons: ["Hiver", "Printemps", "Été", "Automne"],
  seasonText: [
    "Collines vertes, plages désertes et premiers amandiers en fleur. Les journées sont douces sur la côte, tandis que le Troodos reçoit de la neige et ouvre une petite piste de ski.",
    "Fleurs sauvages, temps idéal pour la randonnée et longues soirées. La mer reste fraîche jusqu'en mai, mais la saison des plages commence dès Pâques.",
    "Chaud, sec et lumineux, presque sans pluie. Baignez-vous le matin, reposez-vous à midi et montez en voiture vers les villages pour profiter de soirées plus fraîches.",
    "La mer garde sa chaleur d'été jusqu'en octobre, les fortes chaleurs retombent et les villages viticoles vendangent. Les premières pluies arrivent généralement en novembre.",
  ],
  day: "Jour",
  sea: "Mer",
  rain: "Jours de pluie",
  monthsOf: "Mois",
  seeMonth: (m: S) => `Météo en ${m.toLowerCase()}`,
  townsH: "Villes et villages",
  townsLead: "Température habituelle l'après-midi, en juillet et en janvier.",
  /** Line under a town tile and on the "More for your trip" links. Each value is optional; the ones given are joined
   *  with " · ". food: restaurants; dp: hotels with a day pass; bikes: rental companies. */
  counts: (o: { food?: S; dp?: S; bikes?: S }) => [
    o.food && `${o.food} ${sg(o.food) ? "restaurant" : "restaurants"}`,
    o.dp && `${o.dp} day pass`,
    o.bikes && `${o.bikes} ${sg(o.bikes) ? "loueur de motos" : "loueurs de motos"}`,
  ].filter(Boolean).join(" · "),
  /** "More for your trip" block. n: town name in the nominative, as the site shows it; p: a price. */
  explore: {
    h: "Utile pour votre voyage",
    weatherIn: (n: S) => `Météo à ${n} mois par mois`,
    dpIn: (n: S) => `Day pass d'hôtel à ${n}`,
    /** n: area name as the places page shows it ("Paphos", "Latchi & Akamas") */
    placesIn: (n: S) => `À voir : ${n}`,
    hikesIn: (n: S) => `Randonnées\u202f: ${n}`,
    dpFrom: (p: S) => `dès ${p} par adulte`,
  },
  monthsH: "Choisir son mois",
  monthsLead: "Pour chaque mois : la carte de l'île, les endroits les plus chauds, la mer et à quoi s'attendre.",
  photosH: "Photos",
  photosNote: "Photos de Wikimedia Commons, redimensionnées et recadrées pour le web.",
  venuePhotosNote: "Les photos des fiches de restaurants, d'hôtels et d'autres établissements proviennent de leurs propres sites ; le lien figure sur chaque fiche.",
  alt: {
    "hero-petra-tou-romiou": "Petra tou Romiou, le rocher d'Aphrodite, sur la côte sud près de Paphos",
    "weather-konnos": "La baie de Konnos près d'Ayia Napa par une journée ensoleillée",
    "rent-road-faleia": "Un pick-up rouge sur une route sinueuse entre des collines vertes au printemps, près de Faleia",
    "food-meze": "Meze chypriote : viandes grillées, salades et sauces sur une table de taverne",
    "winter-troodos": "Le massif du Troodos vu du mont Tripylos",
    "spring-akamas": "La baie de l'Amphithéâtre, sur la péninsule d'Akamas, après une tempête",
    "summer-konnos": "La plage de Konnos, ses transats et son eau claire",
    "autumn-palms": "Trois palmiers au coucher du soleil à Ayia Marina Chrysochous",
    "town-paphos": "Le port de Paphos et son fort médiéval",
    "town-limassol": "La promenade bordée de palmiers du front de mer de Limassol",
    "town-larnaca": "Le fort médiéval de Larnaca, au bord de la mer",
    "town-ayia-napa": "Bateaux de pêche dans le port d'Ayia Napa",
    "town-omodos": "Une église et des maisons en pierre dans le village d'Omodos",
    "hikes-akamas": "La côte d’Akamas vue d’un sentier de randonnée au-dessus de la mer",
    "places-kourion": "Le théâtre antique de Kourion au-dessus de la mer, près de Limassol",
    "cape-greco-caves": "Grottes marines au cap Greco",
    "daypass-coral-bay-pool": "Une piscine d'hôtel bordée de palmiers au bord de la mer, à Coral Bay près de Paphos",
    "bikes-akamas-track": "Une piste en terre à travers la péninsule d'Akamas, avec la mer au loin",
  } as Record<string, S>,
} satisfies PortalDict;
