// Portal home page, French. Same keys and signatures as en.ts. Tone and terms follow ../fr.ts, ../rent/fr.ts and
// ../food/fr.ts: "vous", "à Chypre", "location de voiture", "température de la mer", "quand partir", "le massif du
// Troodos". Typography: a narrow no-break space (U+202F) before : ; ? ! and inside « », as in ../fr.ts.
import type { PortalDict } from "./en";

type S = string;

export const portalFr = {
  seoTitle: "Guide de Chypre : météo, location de voiture, restaurants",
  desc: (n: S) => `Chypre mois par mois : météo actuelle et par mois dans ${n} villes et villages, température de la mer, prix de location de voiture et restaurants.`,
  heroKicker: "Guide de l'île",
  heroSub: "La météo de chaque ville et de chaque village, la location de voiture aux prix réels, et où manger.",
  heroCta: "Météo actuelle",
  welcomeH: "Bienvenue à Chypre",
  welcome: (o: { julTx: S; janTx: S; swim: S; n: S }) => [
    `Chypre est la troisième plus grande île de la Méditerranée. Sur la côte, une journée de juillet atteint environ ${o.julTx} °C et une journée de janvier environ ${o.janTx} °C, et la mer est assez chaude pour se baigner ${o.swim}.`,
    `Ce site réunit l'essentiel au même endroit : la météo des ${o.n} villes et villages, en ce moment et mois par mois ; les prix de location de voiture tirés d'une recherche en temps réel ; et des pages de restaurants rédigées à partir de plusieurs sources, avec la liste des sources.`,
  ],
  planH: "Préparez votre voyage",
  entries: {
    weather: { t: "Météo par mois", d: (n: S) => `En ce moment et mois par mois pour ${n} localités, avec la température de la mer, la pluie et l'indice UV.` },
    rent: { t: "Location de voiture", d: (from: S) => `Voitures dès ${from} par jour, en ville et dans les deux aéroports.` },
    food: { t: "Restaurants à Ayia Napa", d: (n: S) => `${n} restaurants : leur histoire, quoi commander, la saison et des photos.` },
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
  monthsH: "Choisir son mois",
  monthsLead: "Pour chaque mois : la carte de l'île, les endroits les plus chauds, la mer et à quoi s'attendre.",
  photosH: "Photos",
  photosNote: "Photos de Wikimedia Commons, redimensionnées et recadrées pour le web.",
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
    "cape-greco-caves": "Grottes marines au cap Greco",
  } as Record<string, S>,
} satisfies PortalDict;
