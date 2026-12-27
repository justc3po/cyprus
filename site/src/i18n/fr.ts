// French. Same keys and signatures as en.ts. Place names stay as given and follow "à" ("à Paphos"), so they never need
// declining. Sea point names ("Baie de Morphou") go into sentences without a preposition ("le secteur le plus chaud est …").
// Typography: a narrow no-break space (U+202F) before : ; ? ! and inside « », and as the thousands separator.
import type { Dict, P, S, Feel } from "./en";

const MN = ["Janvier", "Février", "Mars", "Avril", "Mai", "Juin", "Juillet", "Août", "Septembre", "Octobre", "Novembre", "Décembre"];
const LC = MN.map((x) => x.toLowerCase());
const inM = (m: number) => `en ${LC[m]}`;
/** "de juin", "d'avril", "d'août", "d'octobre" */
const de = (m: number) => (/^[aeiouéèêâ]/.test(LC[m]) ? `d'${LC[m]}` : `de ${LC[m]}`);
const span = (a: number, b: number) => `${de(a)} à ${LC[b]}`;
const list = (xs: string[]) => (xs.length < 2 ? xs.join("") : `${xs.slice(0, -1).join(", ")} et ${xs[xs.length - 1]}`);
const cap = (s: string) => s.charAt(0).toUpperCase() + s.slice(1);
const FEEL: Record<Feel, string> = { hot: "chaud", vwarm: "un temps d'été", warm: "bon", mild: "doux", cool: "frais", cold: "froid" };

export const fr = {
  site: "Météo à Chypre",
  country: "Chypre",
  home: "Chypre",
  weather: "Météo",
  months: ["Janv", "Févr", "Mars", "Avr", "Mai", "Juin", "Juil", "Août", "Sept", "Oct", "Nov", "Déc"],
  monthName: MN,
  mon: LC,
  inM,
  span,
  list,

  metrics: { tx: "Jour", tn: "Nuit", sea: "Mer", rd: "Jours de pluie", pr: "Précipitations", rh: "Humidité", uv: "Indice UV" },
  units: { tx: "°C", tn: "°C", sea: "°C", rd: "jours", pr: "mm", rh: "%", uv: "" },
  kind: ["", "Village", "Ville", "Ville"],
  alt: (a: number) => `${a} m d'altitude`,
  coast: "sur la côte",
  inland: (km: number) => `à ${km} km de la mer`,
  m: "m",
  stat: { tx: "le jour", tn: "la nuit", sea: "mer", rd: "jours de pluie", dl: "heures de jour", uv: "indice UV" },
  seaAt: (n: S) => `mer (${n})`,
  best: "Meilleurs mois", beach: "Plage", hike: "Randonnée", sights: "Visites", none: "aucun",
  homeTitle: "Météo à Chypre par mois",
  homeH1: "Météo à Chypre : en ce moment et mois par mois",
  homeLead: "Températures habituelles de jour et de nuit, température de la mer et pluie pour chaque ville et chaque village de Chypre.",
  monthTitle: (m: number) => `Météo à Chypre ${inM(m)}`,
  placeTitle: (n: S) => `Météo à ${n} : en ce moment et par mois`,
  mapLabel: (m: number) => `Carte de Chypre, temps habituel ${inM(m)}`,
  search: "Trouver une ville ou un village",
  monthWord: "mois",
  places: (n: number) => `${n} villes et villages`,
  cols: ["Lieu", "Jour °C", "Nuit °C", "Mer °C", "Jours de pluie", "Pluie, mm", "Jours ≥35 °C"],
  yearCols: ["Mois", "Jour °C", "Nuit °C", "Mer °C", "Jours de pluie", "Pluie, mm", "Durée du jour, h", "Indice UV"],
  islandRow: ["Mois", "Côte, jour °C", "Côte, nuit °C", "Mer °C", "Nicosie, jour °C", "Troodos, jour °C", "Jours de pluie sur la côte", "Indice UV, côte"],
  byMonth: "Mois par mois", allMonths: "Tous les mois", allPlaces: "Toutes les localités", nearby: "À proximité",
  troodos: "Troodos",
  source: (period: S, seaPeriod: S) => `Air : données quotidiennes ${period} issues de la réanalyse et de l'archive de prévisions de l'ECMWF via Open-Meteo, sur une grille de 0,2° (environ 20 km), ramenées à l'altitude de chaque lieu (−0,65 °C par 100 m). Températures nocturnes et pluie calibrées sur les normales de long terme de 8 stations du service météorologique de Chypre (Paphos, Polis, Limassol, Larnaca, Paralimni, Athalassa, Saittas, Prodromos). Mer : Open-Meteo Marine, ${seaPeriod}, 13 points le long de la côte. Lieux : contributeurs d'OpenStreetMap. Ce sont des valeurs habituelles pour le mois, pas une prévision.`,

  uvSource: (p: S) => `Indice UV : CAMS (Copernicus) via Open-Meteo, ${p}, maximum habituel à midi.`,
  ui: {
    skip: "Aller au contenu",
    sections: "Rubriques",
    language: "Langue",
    breadcrumbs: "Fil d'Ariane",
    about: "À propos du site",
    links: { best: "Quand partir", sea: "Température de la mer", method: "D'où viennent les données", privacy: "Confidentialité" },
  },

  story: {
    /** a: advice level 0 none, 1 sunscreen, 2 full protection. */
    uv: (uv: S, level: S, a: 0 | 1 | 2) => `À midi, l'indice UV est d'environ ${uv} (${level})${["", " : prévoyez de la crème solaire", " : crème solaire, chapeau et lunettes de soleil indispensables"][a]}.`,
    intro: (n: S, m: number, feel: Feel, tx: S, tn: S) =>
      `${cap(inM(m))} à ${n}, il fait ${FEEL[feel]} en journée, autour de ${tx} °C, et ${tn} °C la nuit.`,
    hot: (days: S) => `Environ ${days} jours par mois dépassent 35 °C : en milieu de journée, mieux vaut rester à l'ombre.`,
    frost: (nights: S) => `Comptez environ ${nights} nuits de gel.`,
    coldNights: "Les nuits sont froides : emportez une veste chaude.",
    noRain: "Il ne pleut presque jamais.",
    rareRain: (rd: S) => `La pluie est rare : ${rd} jours de pluie sur un mois habituel.`,
    rain: (rd: S, pr: S) => `Comptez environ ${rd} jours de pluie, pour ${pr} mm au total.`,
    sea: (o: { near: boolean; point: S; km: S; t: S; q: 0 | 1 | 2 | 3 }) =>
      `${o.near ? "La mer" : `La mer la plus proche (${o.point}, à ${o.km} km)`} est à ${o.t} °C : ${["chaude comme un bain", "agréable pour se baigner", "rafraîchissante, pour les baigneurs aguerris", "trop froide pour la plupart des baigneurs"][o.q]}.`,
  },
  islandStory: (o: { m: number; tx: S; tn: S; sea: S; rd?: S; nic: S; mt: S }) =>
    `${cap(inM(o.m))}, la côte chypriote affiche généralement ${o.tx} °C le jour et ${o.tn} °C la nuit. La mer est à environ ${o.sea} °C et ${o.rd ? `il pleut en moyenne ${o.rd} jours dans le mois` : "il ne pleut presque jamais"}. Nicosie atteint ${o.nic} °C en journée, le massif du Troodos ${o.mt} °C.`,

  homePage: {
    seoTitle: "Météo Chypre aujourd'hui et par mois, température de l'eau",
    seoDesc: (n: number) => `Météo à Chypre en ce moment et mois par mois : températures jour et nuit, mer et pluie dans ${n} villes et villages, et meilleurs mois pour la plage.`,
    tableH: "Météo à Chypre mois par mois",
    tableCap: "Temps habituel à Chypre par mois : températures de jour et de nuit sur la côte, température de la mer, Nicosie, massif du Troodos et jours de pluie",
    briefH: "Le climat de Chypre en bref",
    brief: (o: { julTx: S; janTx: S; dry: S; swim: S; julNic: S; julMt: S; n: number }) => [
      `Chypre a l'un des climats les plus chauds de la Méditerranée, avec de longs étés secs et des hivers doux et plus pluvieux. Sur la côte, il fait environ ${o.julTx} °C le jour en juillet et ${o.janTx} °C en janvier. Il ne pleut presque pas ${o.dry}, et la mer dépasse 22 °C ${o.swim}.`,
      `Le temps varie beaucoup selon l'endroit. Nicosie, à l'intérieur des terres, est en été plus chaude que la côte de plusieurs degrés, avec ${o.julNic} °C en juillet. Le massif du Troodos (jusqu'à 1 952 m) est plus frais, à ${o.julMt} °C en juillet, et reçoit de la neige en hiver. C'est pourquoi chacune des ${o.n} localités du site a sa propre page : la météo en ce moment, les prévisions et le temps habituel mois par mois, corrigé selon l'altitude et la distance à la mer.`,
    ],
    guides: { best: "Quand partir à Chypre", sea: "Température de la mer par mois et par plage", method: "D'où viennent nos données" },
    faqTitle: "Météo à Chypre : questions fréquentes",
  },

  monthPage: {
    seoTitle: (m: number) => `Météo Chypre ${inM(m)} : température de l'eau, pluie`,
    seoDesc: (o: { m: number; tx: S; tn: S; sea: S; rd: S }) => `Météo Chypre ${inM(o.m)} : ${o.tx} °C le jour, ${o.tn} °C la nuit sur la côte, mer à ${o.sea} °C, ${o.rd} jours de pluie. Où trouver la chaleur et l'eau la plus chaude.`,
    swim: (m: number) => `Où la mer est la plus chaude ${inM(m)}`,
    warmest: (m: number) => `Les endroits les plus chauds ${inM(m)}`,
    table: (m: number) => `Stations balnéaires et villes ${inM(m)}`,
    tableCap: (title: S) => `${title} : températures de jour et de nuit, mer, pluie et jours de forte chaleur`,
    seaLink: "Température de la mer, mois par mois",
    faqTitle: (m: number) => `Chypre ${inM(m)} : questions fréquentes`,
  },

  placePage: {
    seoTitles: (n: S) => [`Météo à ${n} : aujourd'hui et par mois · Chypre`, `Météo à ${n} : aujourd'hui et par mois`, `Météo ${n} par mois`],
    desc: (o: { n: S; warm: number; warmTx: S; cool: number; coolTx: S; sea?: S }) =>
      `Météo à ${o.n} aujourd'hui, à 7 jours et par mois : ${o.warmTx} °C le jour ${inM(o.warm)}, ${o.coolTx} °C ${inM(o.cool)}${o.sea ? `, mer jusqu'à ${o.sea} °C` : ""}. Meilleurs mois pour partir.`,
    byMonth: (n: S) => `${n} mois par mois`,
    inMonth: (n: S, m: number) => `${n} ${inM(m)}`,
    chartH: "Températures, mer et pluie au fil de l'année",
    chartLegend: ["jour", "nuit", "mer", "jours de pluie"],
    bestLink: "Quand partir à Chypre",
    seaLine: (label: S, jul: S, jan: S) => `${label} : ${jul} °C en juillet, ${jan} °C en janvier`,
    nearbyNote: "Le jour, en juillet / janvier",
    tableH: (n: S) => `Climat à ${n} mois par mois`,
    tableCap: (n: S) => `${n} : températures habituelles de jour et de nuit, température de la mer, pluie et durée du jour, mois par mois`,
    faqTitle: (n: S) => `Météo à ${n} : questions fréquentes`,
  },

  now: {
    now: (n: S) => `En ce moment à ${n}`, updated: (t: S) => `Mis à jour à ${t}, heure de Chypre`, feels: "Ressenti", today: "Aujourd'hui",
    wind: "Vent", gusts: "rafales", kmh: "km/h", hum: "Humidité", rain: "Pluie aujourd'hui", mm: "mm", uv: "Indice UV", sea: "Mer", seaAt: (n: S) => `Mer (${n})`, waves: "vagues",
    sun: "Durée du jour", hourly: "Prochaines 24 heures", week: "7 jours", nowH: "Maintenant",
    dirs: ["N", "NE", "E", "SE", "S", "SO", "O", "NO"],
    uvw: ["faible", "modéré", "élevé", "très élevé", "extrême"], max: "max",
    normal: (d: number, m: number, n: S) => Math.abs(d) < 1.5 ? `Proche de la normale : ${inM(m)}, le maximum habituel est de ${n}°.` : `${Math.round(Math.abs(d))}° de ${d > 0 ? "plus" : "moins"} que la normale ${de(m)} (${n}°).`,
    rainNext: (h: S, tomorrow: boolean) => `Pluie probable ${tomorrow ? "demain " : ""}à partir de ${h} environ.`, rainNow: "Il pleut en ce moment.", dry: "Pas de pluie prévue dans les 24 prochaines heures.",
    error: "Impossible de charger les prévisions en direct.", retry: "Réessayer", loading: "Chargement des prévisions en direct…",
    source: "Prévisions : Open-Meteo.com (ECMWF et services météorologiques nationaux), CC BY 4.0. Mises à jour toutes les 15 minutes.",
    strip: "La météo en ce moment",
    official: { h: "Prévisions officielles du service météorologique de Chypre", forecast: "Prévisions météo pour Chypre", sea: "Prévisions marines", issued: ", émis à :", note: "Bulletins en anglais, heures de Chypre. Le dernier bulletin est mis en évidence.", all: "Toutes les prévisions" },
    wmo: {
      0: "Ciel dégagé", 1: "Plutôt dégagé", 2: "Partiellement nuageux", 3: "Couvert", 45: "Brouillard", 48: "Brouillard givrant",
      51: "Bruine légère", 53: "Bruine", 55: "Forte bruine", 56: "Bruine verglaçante", 57: "Bruine verglaçante",
      61: "Pluie faible", 63: "Pluie", 65: "Forte pluie", 66: "Pluie verglaçante", 67: "Pluie verglaçante",
      71: "Neige faible", 73: "Neige", 75: "Forte neige", 77: "Neige en grains",
      80: "Averses faibles", 81: "Averses", 82: "Fortes averses", 85: "Averses de neige", 86: "Fortes averses de neige",
      95: "Orage", 96: "Orage avec grêle", 99: "Orage avec grêle",
    } as Record<number, string>,
  },

  faq: {
    place: {
      uvQ: (p: P) => `Le soleil est-il fort à ${p.n}\u202f?`,
      /** m: month the sun is strongest; high: month phrase when the UV index is 6 or more (may be missing). */
      uvA: (o: { m: number; uv: S; level: S; high?: S }) =>
        `Le soleil est le plus fort ${inM(o.m)}\u202f: à midi, l'indice UV atteint environ ${o.uv} (${o.level}).` + (o.high ? ` L'indice UV est de 6 ou plus ${o.high}\u202f: crème solaire, chapeau et lunettes de soleil sont alors indispensables.` : " Une forte protection solaire est rarement nécessaire."),
      bestQ: (p: P) => `Quand partir à ${p.n} ?`,
      bestA: (o: { beach?: S; hike?: S; sights?: S; warm: number; tx: S; cold: number; tn: S }) => {
        const parts = [o.beach && `${o.beach} pour la plage`, o.hike && `${o.hike} pour la marche et la randonnée`, o.sights && `${o.sights} pour les visites`].filter(Boolean);
        return parts.length
          ? `D'après le temps habituel, mieux vaut partir ${parts.join(" ; ")}. Le mois le plus chaud est ${LC[o.warm]}, avec ${o.tx} °C le jour.`
          : `Le mois le plus chaud est ${LC[o.warm]} (${o.tx} °C le jour) et le plus froid ${LC[o.cold]} (${o.tn} °C la nuit).`;
      },
      hotQ: (p: P) => `Quelle chaleur fait-il l'été à ${p.n} ?`,
      hotA: (o: { m: number; tx: S; tn: S; hot?: S }) =>
        `${MN[o.m]} est le mois le plus chaud, avec en moyenne ${o.tx} °C le jour et ${o.tn} °C la nuit.` + (o.hot ? ` Ce mois-là, le thermomètre dépasse 35 °C environ ${o.hot} jours.` : " Les 35 °C sont rarement dépassés."),
      seaQ: (p: P, near: boolean) => `Quand la mer est-elle assez chaude pour se baigner ${near ? "à" : "près de"} ${p.n} ?`,
      seaA: (o: { p: P; near: boolean; point: S; km: S; swim?: S; warm: number; max: S; min: S }) =>
        `${o.near ? `À ${o.p.n}, la mer` : `Sur la côte la plus proche de ${o.p.n} (${o.point}, à ${o.km} km), la mer`} ${o.swim ? `dépasse 22 °C ${o.swim}` : "ne dépasse jamais 22 °C"}. Elle est au plus chaud ${inM(o.warm)}, autour de ${o.max} °C, et redescend à ${o.min} °C en hiver.`,
      rainQ: (p: P) => `Quand pleut-il à ${p.n} ?`,
      rainA: (o: { m: number; rd: S; pr: S; dry?: S }) =>
        `${MN[o.m]} est le mois le plus pluvieux, avec environ ${o.rd} jours de pluie et ${o.pr} mm au total.` + (o.dry ? ` Il ne pleut presque pas ${o.dry}.` : ""),
      winterQ: (p: P) => `Fait-il froid l'hiver à ${p.n} ?`,
      winterA: (o: { m: number; tx: S; tn: S; frost?: S; snow: boolean }) =>
        `Le mois le plus froid est ${LC[o.m]}, avec environ ${o.tx} °C le jour et ${o.tn} °C la nuit.` + (o.frost ? ` Comptez environ ${o.frost} nuits de gel par hiver${o.snow ? ", et la neige tombe en montagne" : ""}.` : " Le gel y est pratiquement inconnu."),
    },
    month: {
      uvQ: (m: number) => `Le soleil est-il fort à Chypre ${inM(m)} ?`,
      /** level: UV level word; a: advice 0 none, 1 sunscreen, 2 full protection. */
      uvA: (o: { m: number; uv: S; level: S; a: 0 | 1 | 2 }) =>
        `À midi, l'indice UV atteint environ ${o.uv} sur la côte ${inM(o.m)} (${o.level}). ${["Une protection solaire est rarement nécessaire.", "Pour une journée entière dehors, la crème solaire est utile.", "Crème solaire, chapeau et lunettes de soleil sont indispensables, et mieux vaut rester à l'ombre vers midi."][o.a]}`,
      swimQ: (m: number) => `Peut-on se baigner à Chypre ${inM(m)} ?`,
      swimA: (o: { m: number; v: 0 | 1 | 2; sea: S; warm: { name: string; t: S }; cool: { name: string; t: S } }) =>
        `${["Oui", "Oui, si l'eau fraîche ne vous fait pas peur", "Elle est trop froide pour la plupart des gens"][o.v]} : la mer est à environ ${o.sea} °C ${inM(o.m)}. Le secteur le plus chaud est ${o.warm.name} (${o.warm.t} °C), le plus frais ${o.cool.name} (${o.cool.t} °C).`,
      rainQ: (m: number) => `Pleut-il à Chypre ${inM(m)} ?`,
      rainA: (o: { m: number; rd?: S }) => o.rd
        ? `La côte compte en moyenne ${o.rd} jours de pluie ${inM(o.m)} ; le massif du Troodos est plus arrosé que la côte.`
        : `Presque jamais : la côte compte en moyenne moins d'un jour de pluie ${inM(o.m)}.`,
      warmQ: (m: number) => `Où fait-il le plus chaud à Chypre ${inM(m)} ?`,
      warmA: (o: { town: { name: string; t: S }; tx: S; nic: S; mt: S }) =>
        `Parmi les villes, c'est à ${o.town.name} qu'il fait le plus chaud en journée, autour de ${o.town.t} °C. La côte affiche généralement ${o.tx} °C, Nicosie ${o.nic} °C et le massif du Troodos ${o.mt} °C.`,
      packQ: (m: number) => `Que mettre dans sa valise pour Chypre ${inM(m)} ?`,
      packA: (o: { tx: S; tn: S; wear: 0 | 1 | 2 | 3 }) =>
        `Sur la côte, il fait environ ${o.tx} °C le jour et ${o.tn} °C la nuit : prévoyez ${["des vêtements d'été légers, un chapeau et de la crème solaire ; les soirées restent chaudes", "des vêtements d'été pour la journée et une petite laine pour le soir", "un t-shirt le jour et un pull ou une veste légère le soir", "une veste chaude et des chaussures fermées, surtout le soir et en montagne"][o.wear]}.`,
    },
    home: {
      uvQ: "Quel est l'indice UV à Chypre\u202f?",
      /** max/min: months with the highest and lowest midday UV on the coast; high: month phrase when it is 6 or more. */
      uvA: (o: { max: number; maxUv: S; min: number; minUv: S; high: S }) =>
        `Sur la côte, l'indice UV de midi est le plus élevé ${inM(o.max)}, environ ${o.maxUv}, et le plus bas ${inM(o.min)}, environ ${o.minUv}. Il est de 6 ou plus ${o.high}\u202f: crème solaire, chapeau et lunettes de soleil sont alors indispensables.`,
      bestQ: "Quand partir à Chypre ?",
      bestA: (o: { beach: S; mild: S }) => `Pour des vacances à la plage, partez ${o.beach} : la mer dépasse 22 °C et la chaleur reste supportable. Pour la marche et les visites, partez ${o.mild}, quand la côte affiche 17–29 °C le jour et qu'il pleut peu.`,
      seaQ: "Quand la mer est-elle la plus chaude à Chypre ?",
      seaA: (o: { m: number; sea: S; swim: S }) => `La mer est la plus chaude ${inM(o.m)}, autour de ${o.sea} °C, et reste au-dessus de 22 °C ${o.swim}.`,
      hotQ: "Quel est le mois le plus chaud à Chypre ?",
      hotA: (o: { m: number; tx: S; tn: S; nic: S }) => `${MN[o.m]} : environ ${o.tx} °C le jour et ${o.tn} °C la nuit sur la côte, et ${o.nic} °C le jour à Nicosie.`,
      snowQ: "Neige-t-il à Chypre ?",
      snowA: (o: { tx: S; tn: S; frost: S }) => `Pratiquement jamais sur la côte. La neige tombe en hiver sur le massif du Troodos, où il fait en janvier environ ${o.tx} °C le jour et ${o.tn} °C la nuit, avec environ ${o.frost} nuits de gel par hiver.`,
    },
    sea: {
      warmQ: "Quand la mer est-elle la plus chaude à Chypre ?",
      warmA: (o: { max: number; maxT: S; min: number; minT: S }) => `${cap(inM(o.max))}, avec environ ${o.maxT} °C en moyenne. La mer est la plus fraîche ${inM(o.min)}, autour de ${o.minT} °C.`,
      startQ: "Quand commence la saison de baignade à Chypre ?",
      startA: (o: { m: number; t: S; swim: S }) => `Pour la plupart des gens, ${inM(o.m)}, quand la mer atteint ${o.t} °C. Elle reste au-dessus de 22 °C ${o.swim}.`,
      whereQ: "Où la mer est-elle la plus chaude à Chypre ?",
      whereA: (o: { a: S; b: S; c: S }) => `En moyenne sur l'année, les secteurs les plus chauds sont ${o.a} et ${o.b}, le plus frais ${o.c}. Les côtes diffèrent de 1 à 2 °C, surtout en début d'été.`,
      winterQ: "Peut-on se baigner à Chypre en hiver ?",
      winterA: (o: { lo: S; hi: S }) => `En hiver, la mer est à environ ${o.lo}–${o.hi} °C : c'est pour les baigneurs aguerris. Certains habitants se baignent toute l'année, mais la plupart des visiteurs la trouvent trop froide.`,
    },
    best: {
      monthQ: "Quel est le meilleur mois pour partir à Chypre ?",
      monthA: (o: { best: S; beach: S; hot: S }) => `Les meilleurs mois sont ${o.best} : il fait chaud sans excès, la mer est bonne et il pleut peu. La saison de plage s'étend ${o.beach}, mais ${o.hot} sont très chauds.`,
      hotQ: (m: number) => `Fait-il trop chaud à Chypre ${inM(m)} ?`,
      hotA: (o: { tx: S; tn: S; sea: S; nic: S; mt: S }) => `Sur la côte, il fait environ ${o.tx} °C le jour et ${o.tn} °C la nuit : c'est chaud, mais la mer à ${o.sea} °C rafraîchit. À l'intérieur des terres, c'est plus difficile, avec ${o.nic} °C à Nicosie. Le massif du Troodos est le plus frais, à ${o.mt} °C.`,
      winterQ: "Faut-il visiter Chypre en hiver ?",
      winterA: (o: { tx: S; tn: S; rd: S }) => `Oui, si vous n'avez pas besoin de la plage : en janvier, la côte affiche environ ${o.tx} °C le jour et ${o.tn} °C la nuit, avec environ ${o.rd} jours de pluie dans le mois. Le massif du Troodos est alors enneigé.`,
      hikeQ: "Quand faire de la randonnée à Chypre ?",
      hikeA: (o: { hike: S }) => `Dans le massif du Troodos, partez ${o.hike}, quand il fait 14–25 °C le jour et qu'il pleut peu. En été, la montagne est plus fraîche que la côte, mais il fait tout de même chaud en milieu de journée.`,
    },
  },

  seaPage: {
    title: "Température de la mer à Chypre par mois",
    crumb: "Température de la mer",
    lead: (o: { max: number; maxT: S; min: number; minT: S; swim: S; n: number }) => `La mer autour de Chypre est la plus chaude ${inM(o.max)}, à environ ${o.maxT} °C, et la plus fraîche ${inM(o.min)}, autour de ${o.minT} °C. Elle dépasse 22 °C, une température agréable pour la plupart des baigneurs, ${o.swim}. Voici, mois par mois, la température de l'eau sur ${o.n} plages et baies.`,
    desc: (o: { max: number; maxT: S; min: number; minT: S; n: number }) => `Température de l'eau à Chypre par mois : ${o.maxT} °C ${inM(o.max)}, ${o.minT} °C ${inM(o.min)}. Quand se baigner et où l'eau est la plus chaude, sur ${o.n} plages.`,
    tableH: "Température de l'eau par plage et par mois, °C",
    note: "D'ouest en est. Moyennes mensuelles ; en été, l'eau peu profonde du bord peut être plus chaude.",
    tableCap: "Température moyenne de la mer sur les plages et baies de Chypre par mois, °C, d'ouest en est",
    placeCol: "Lieu", avg: "Moyenne",
    swimH: "Quand se baigner",
    verdict: ["très chaude", "agréable", "rafraîchissante", "froide"],
    june: (o: { warm: { name: string; t: S }; cool: { name: string; t: S } }) => `En début d'été, l'eau se réchauffe inégalement : en juin, le secteur le plus chaud est ${o.warm.name} (${o.warm.t} °C), le plus frais ${o.cool.name} (${o.cool.t} °C). En août, l'écart a presque disparu.`,
    resortsH: "Mer et météo dans les stations balnéaires",
    resortsNote: "Mer en juillet / octobre",
    faqTitle: "Température de la mer à Chypre : questions fréquentes",
  },

  bestPage: {
    title: "Quand partir à Chypre",
    seoTitle: "Quand partir à Chypre : la météo mois par mois",
    crumb: "Quand partir",
    lead: (o: { beach: S; hot: S; hotTx: S; hotNic: S; comfy: S; sights: S; wet: number }) => `La mer est assez chaude pour la plage ${o.beach}. ${cap(o.hot)} sont les mois les plus chauds, avec ${o.hotTx} °C sur la côte et ${o.hotNic} °C à Nicosie : ${o.comfy} sont donc plus agréables. Pour la marche et les visites, partez ${o.sights} ; ${LC[o.wet]} est le mois le plus pluvieux.`,
    desc: "Quand partir à Chypre : les meilleurs mois pour la plage, les visites et la randonnée, avec température, mer et pluie par mois. Printemps, été, automne, hiver.",
    tableH: "Chypre mois par mois : météo et activités",
    note: "Côte = moyenne des villes côtières ; randonnée = massif du Troodos.",
    tableCap: "Météo sur la côte chypriote par mois et activités adaptées : plage, visites, randonnée",
    cols: ["Mois", "Jour °C", "Nuit °C", "Mer °C", "Jours de pluie", "Plage", "Visites", "Randonnée"],
    hotMark: "✓ chaud",
    seasons: ["Printemps", "Été", "Automne", "Hiver"],
    seasonText: {
      spring: (o: { tx: S; tn: S; sea: S; rd: S }) => `Sur la côte, ${o.tx} °C le jour et ${o.tn} °C la nuit, une mer à ${o.sea} °C et ${o.rd} jours de pluie par mois.`,
      summer: (o: { tx: S; sea: S; nicMax: S; mt: S }) => `Chaud : ${o.tx} °C le jour sur la côte et jusqu'à ${o.nicMax} °C à Nicosie. Il ne pleut presque pas et la mer est à ${o.sea} °C. L'endroit le plus frais est le massif du Troodos, à ${o.mt} °C le jour.`,
      autumn: (o: { tx: S; sea: S; rdSep: S; rdNov: S }) => `La mer reste chaude (${o.sea} °C) tandis que la chaleur retombe à ${o.tx} °C le jour sur la côte. La pluie augmente au fil de la saison, de ${o.rdSep} jours de pluie en septembre à ${o.rdNov} en novembre.`,
      winter: (o: { tx: S; tn: S; rd: S; mt: S }) => `Doux : ${o.tx} °C le jour et ${o.tn} °C la nuit sur la côte, avec ${o.rd} jours de pluie par mois. Le massif du Troodos affiche ${o.mt} °C le jour et reçoit de la neige.`,
    },
    seaLink: "Température de la mer par mois et par plage",
    faqTitle: "Quand partir à Chypre : questions fréquentes",
  },

  method: {
    /** Link to the CSV with every place's monthly numbers. */
    dataLink: "Télécharger les données (CSV)",
    /** HTML fragment, placed before the Limits section. */
    uvBody: (p: S) => `<h2>Indice UV</h2>
<p>L'indice UV habituel à midi est, pour chaque mois, la moyenne des maximums quotidiens sur ${p}, issue des prévisions du service Copernicus de surveillance de l'atmosphère (CAMS) via Open-Meteo, qui tiennent compte des nuages et de l'ozone. Les localités de montagne reçoivent environ 7 % de plus par 1 000 m d'altitude. En été, l'indice UV atteint environ 10 sur toute l'île, un niveau très élevé.</p>`,
    title: "D'où viennent nos données météo sur Chypre",
    seoTitle: "Météo à Chypre : nos sources, notre méthode, sa précision",
    crumb: "Méthodologie",
    desc: (period: S) => `Sources et méthode : réanalyse ECMWF ${period}, calibrée sur 8 stations du service météo de Chypre ; mer : Open-Meteo Marine. Précision et limites.`,
    body: (o: { n: number; period: S; seaPeriod: S; points: number }) => `
<h2>Le temps habituel, mois par mois</h2>
<p>Pour chacune des ${o.n} villes et villages, nous calculons le temps habituel (« climatologique ») de chaque mois : températures de jour et de nuit, jours de pluie, cumul des précipitations, humidité et nombre de jours de très forte chaleur.</p>
<ul>
<li><strong>Données de départ.</strong> Valeurs quotidiennes ${o.period} issues de la réanalyse et de l'archive de prévisions de l'ECMWF via Open-Meteo, sur une grille de 0,2° (environ 20 km).</li>
<li><strong>Correction d'altitude.</strong> La température est ramenée à l'altitude de chaque lieu, à raison de −0,65 °C par 100 m : c'est pourquoi Troodos et les villages de montagne sont bien plus frais que la côte.</li>
<li><strong>Calibrage sur les stations.</strong> Les températures nocturnes, le cumul des précipitations et les jours de pluie sont ajustés sur les normales de long terme de 8 stations du service météorologique de Chypre : Paphos, Polis, Limassol, Larnaca, Paralimni, Athalassa, Saittas et Prodromos. La température diurne n'est corrigée qu'à proximité des stations, dans un rayon d'environ 15 km.</li>
</ul>
<h2>Quelle précision ?</h2>
<p>Nous avons testé la méthode sur des stations exclues du calibrage. L'erreur sur la température nocturne est passée de 1,9 à 0,9 °C, et celle sur les précipitations de 29 % à 15 %. Sans correction, la température diurne s'écarte en moyenne de 1,1 °C, et jusqu'à 2,5 °C dans les vallées de montagne comme à Saittas.</p>
<h2>Température de la mer</h2>
<p>La température habituelle de la mer par mois provient d'Open-Meteo Marine (modèle de Météo-France, grille d'environ 8 km) pour ${o.seaPeriod}, en ${o.points} points le long de la côte. Chaque lieu utilise le point le plus proche. Tout près du rivage, en eau peu profonde, la mer peut être plus chaude de 1 à 2 °C en été, et plus fraîche après une tempête.</p>
<h2>La météo en ce moment et les prévisions</h2>
<p>Le bloc « En ce moment » se charge dans votre navigateur depuis Open-Meteo : conditions actuelles, prochaines 24 heures et 7 jours d'après les modèles de l'ECMWF et des services météorologiques nationaux, corrigés selon l'altitude du lieu. En dessous, des liens mènent aux prévisions officielles du service météorologique de Chypre.</p>
<h2>Limites</h2>
<p>Ce sont des valeurs habituelles pour un mois, pas une prévision pour des dates précises. La période courte (depuis 2021) reflète mieux le climat actuel, plus chaud, mais une année inhabituelle pèse davantage dans la moyenne. Pour tout ce qui touche à la sécurité, fiez-vous aux prévisions et aux alertes officielles du service météorologique de Chypre.</p>
<h2>Sources</h2>
<ul>
<li><a href="https://open-meteo.com/" rel="noopener">Open-Meteo</a> : données de l'ECMWF et modèle marin, CC BY 4.0.</li>
<li><a href="https://www.moa.gov.cy/moa/dm/dm.nsf/home_en/home_en?OpenForm" rel="noopener">Service météorologique de Chypre</a> : normales des stations et prévisions officielles.</li>
<li><a href="https://www.openstreetmap.org/copyright" rel="noopener">OpenStreetMap</a> : liste et coordonnées des villes et villages.</li>
<li><a href="https://www.naturalearthdata.com/" rel="noopener">Natural Earth</a> : contour de l'île.</li>
</ul>`,
  },

  privacy: {
    title: "Confidentialité",
    desc: "Ce que collecte locals.cy : ni comptes ni publicité, des visites comptées sans cookies et Google Analytics seulement si vous l'acceptez.",
    body: (issues: S) => `
<p><strong>En vigueur à partir du 26 décembre 2026.</strong></p>
<h2>Ce que nous ne collectons pas</h2>
<p>Le site n'a ni publicité, ni formulaires, ni comptes, et nous ne demandons jamais votre nom ni vos coordonnées. Sans votre accord, il ne dépose aucun cookie qui lui soit propre.</p>
<h2>Ce qui se passe pendant votre visite</h2>
<ul>
<li><strong>Hébergement.</strong> Le site est hébergé sur Cloudflare Pages. Cloudflare peut enregistrer l'adresse IP des visiteurs à des fins de sécurité ; voir la <a href="https://www.cloudflare.com/privacypolicy/" rel="noopener">déclaration de confidentialité de Cloudflare</a>.</li>
<li><strong>Compteur de visites.</strong> <a href="https://www.cloudflare.com/web-analytics/" rel="noopener">Cloudflare Web Analytics</a> compte les pages vues. Un petit script de Cloudflare indique quelle page a été ouverte, de quel site vous venez, votre pays, le type d'appareil, le navigateur et le système d'exploitation, ainsi que le temps de chargement de la page. Selon Cloudflare, aucun cookie ni stockage du navigateur n'est utilisé pour cela et les visiteurs ne sont pas identifiés individuellement. Si un bloqueur de publicités arrête le script, le site fonctionne normalement.</li>
<li><strong>Google Analytics, seulement si vous l'acceptez.</strong> Si vous appuyez sur « Accepter » dans le message sur les cookies, Google Analytics se charge aussi. Il enregistre des cookies sur votre appareil (_ga, 6 mois au maximum) et indique à Google les pages que vous ouvrez et les liens, boutons et filtres que vous utilisez, comment vous avez trouvé le site, votre position approximative, ainsi que votre appareil et votre navigateur. Votre navigateur reçoit un numéro aléatoire, pour qu'une deuxième visite ne soit pas comptée comme un nouveau visiteur. Les fonctions publicitaires sont désactivées. Google peut traiter ces données hors de l'UE et conserve les données détaillées jusqu'à 14 mois après votre dernière visite ; voir <a href="https://policies.google.com/technologies/partner-sites" rel="noopener">comment Google utilise ces données</a>. Si vous refusez, rien n'est chargé depuis Google Analytics. Pour changer d'avis, utilisez le lien « Gestion des cookies » en bas de chaque page : si vous y refusez, les cookies sont supprimés.</li>
<li><strong>Prévisions météo.</strong> Les blocs « En ce moment » demandent les prévisions à <a href="https://open-meteo.com/en/terms" rel="noopener">Open-Meteo</a> directement depuis votre navigateur : Open-Meteo voit donc votre adresse IP. Nous n'envoyons que les coordonnées du lieu que vous avez ouvert.</li>
<li><strong>Stockage du navigateur.</strong> Pour éviter de charger deux fois les prévisions, votre navigateur les garde jusqu'à 10 minutes dans le sessionStorage. Elles restent sur votre appareil et sont effacées à la fermeture de l'onglet. Votre réponse au message sur les cookies est gardée 6 mois dans le localStorage, pour ne pas vous poser la question à chaque page.</li>
<li><strong>Les polices</strong> sont chargées depuis notre propre site, et non depuis des serveurs tiers.</li>
</ul>
<h2>Liens vers d'autres sites</h2>
<p>Les liens vers le service météorologique de Chypre et les autres sources mènent à des sites qui ont leurs propres règles de confidentialité.</p>
<h2>Contact</h2>
<p>Questions et corrections : <a href="${issues}" rel="noopener">github.com/justc3po/cyprus/issues</a>.</p>`,
  },

  og: {
    place: { kicker: "Chypre · météo", sub: "Météo en ce moment et par mois, °C le jour" },
    month: { kicker: "Météo à Chypre", sub: "Temps habituel sur la côte", day: "le jour", night: "la nuit", sea: "mer", rain: "jours de pluie" },
    home: { kicker: (n: number) => `${n} villes et villages`, title: "Météo à Chypre", sub: "En ce moment et par mois · mer · pluie" },
    sea: { kicker: "Chypre · mer", title: "Température de la mer", sub: "Par mois et par plage, °C" },
    best: { kicker: "Chypre · météo", title: "Quand partir", sub: "Plage, visites et randonnée, mois par mois" },
  },

  notFound: { title: "Page introuvable", text: "Cette page n'existe pas." },

  names: {
    places: { nicosia: "Nicosie", famagusta: "Famagouste" } as Record<string, string>,
    sea: { latchi: "Latchi et Polis", famagusta: "Famagouste", morphou: "Baie de Morphou" } as Record<string, string>,
  },
} satisfies Dict;
