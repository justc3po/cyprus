// Golf, French. Same keys and signatures as en.ts.
// Terms, as French golf clubs use them: a handicap is « index » (with « handicap » next to it on first use, because that is
// the word on Cypriot price lists), a handicap certificate « certificat d'index », a tee time « départ », a buggy
// « voiturette », a trolley « chariot », a driving range « practice » with « postes », a set of clubs « série », an academy
// course « parcours école », the forward and back tees « départs avancés / arrière », a marshal « commissaire de parcours »,
// a round « partie ». « Green fee », « twilight », « pro-shop », « fairway », « green » and « bunker » stay. Nouns after a
// count agree with it through sg() (as in ../waterparks/fr.ts). Club, hotel, designer and street names and Instagram
// handles stay in Latin script. Typography: a narrow no-break space (U+202F) before : ; ? ! and €, inside « » and as the
// thousands separator, as in ../waterparks/fr.ts.
import type { GolfDict, QA, S } from "./en";

const sg = (s: S) => Number(s.replace(/\D/g, "")) < 2;

export const golfFr = {
  nav: "Golf",
  /** /golf/: the courses, places to play without a handicap, two tables, general questions */
  index: {
    h1: "Golf à Chypre",
    seoTitle: "Golf à Chypre : parcours, green fees et index (handicap)",
    desc: "Golf à Chypre : six parcours de 18 trous et quatre lieux où jouer sans index. Green fees 2027, index maximum, tenue, location de clubs et réservation.",
    lead: "Six parcours de 18 trous, pour la plupart près de Paphos, et quatre endroits où l'on peut taper des balles sans index (handicap) et sans avoir ses propres clubs. Pour chacun : combien cela coûte, qui est admis sur le parcours, comment s'habiller et comment réserver.",
    groups: { course: "Parcours de 18 trous", practice: "Sans index" },
    practiceP: "Un practice pour taper des balles, un petit parcours de par 3 et deux simulateurs en salle. Personne ne vous demandera de certificat, et c'est un bon moyen de savoir si le golf vous plaît avant de payer une partie complète.",
    /** the card that leads to /golf/how-to-play/ */
    needH: "Ce qu'il faut pour jouer",
    needP: "L'essentiel pour un parcours de 18 trous. Le guide complet ajoute la liste de ce qu'il faut emporter et un programme pour ceux qui n'ont jamais tenu un club.",
    need: [
      "Un index (handicap) de 28 au plus pour les hommes et de 36 pour les femmes sur les parcours les plus stricts, avec un certificat à présenter.",
      "Un départ réservé à l'avance : en ligne, par e-mail ou par téléphone.",
      "Un polo ou une chemise à col, un short ou un pantalon de coupe classique, des chaussures de golf à crampons souples. Ni jean, ni tenue de football.",
      "Des clubs : tous les parcours en louent, de 10 à 60 € la partie.",
      "De 80 à 250 € les 18 trous sur les grands parcours, 50 € à Vikla.",
    ],
    needCta: "Le guide complet",
    tableH: "Les parcours de golf comparés",
    /** y: the year of the prices */
    tableNote: (y: S) => `Les prix sont les tarifs des clubs pour un visiteur et 18 trous en ${y}, de la saison la moins chère à la plus chère. Un tiret signifie que le club ne publie pas l'information. Appuyez sur un nom pour ouvrir sa page.`,
    cols: { club: "Parcours", fee: "18 trous", hcp: "Index maximum", cert: "Certificat", buggy: "Voiturette", clubs: "Location de clubs", place: "Où", par: "Par et longueur" },
    table2H: "Où jouer sans index",
    table2Note: "Aucun de ces lieux ne demande de certificat d'index. Le prix est le plus bas que nous ayons trouvé, avec ce qu'il comprend.",
    cols2: { club: "Lieu", what: "Type", from: "À partir de", clubs: "Clubs", place: "Où" },
    howH: "Comment ces pages sont faites",
    how: [
      "Nous n'avons pas joué sur ces parcours au nom du portail, et nous ne leur donnons pas de note. Chaque page rassemble le règlement et les tarifs du club, la brochure sur le golf du ministère du Tourisme et les listes de prix datées d'agences de voyages de golf. Toutes les sources sont indiquées en bas de page.",
      "Quand les sources ne concordent pas, par exemple sur l'index maximum à Secret Valley, la page donne les deux réponses et conseille de poser la question au club.",
      "La liste couvre les zones contrôlées par la République de Chypre. Les agences de voyages de golf vendent les mêmes parties moins cher que les clubs eux-mêmes : il vaut donc la peine de comparer avant de réserver.",
      "Les photos restent sur Instagram. Les publications n'apparaissent sur la page que lorsque vous appuyez sur « Voir les posts Instagram » ; d'ici là, la page ne charge rien depuis Instagram.",
    ],
    faqH: "Golf à Chypre : questions",
    faq: [
      { q: "Combien y a-t-il de parcours de golf à Chypre ?", a: "Six parcours de 18 trous dans les zones contrôlées par la République : Aphrodite Hills, Eléa, Minthis et Secret Valley près de Paphos, Limassol Greens à Limassol et Vikla, plus modeste, dans les collines au-dessus de Limassol. Il existe aussi un parcours de 9 trous de par 3, Marios Golf Park, à Chlorakas." },
      { q: "Combien coûte une partie de golf ?", a: "En 2027, un visiteur paie de 80 à 120 € à Secret Valley, de 105 à 160 € à Minthis, de 130 à 160 € à Eléa, de 115 à 185 € à Limassol Greens et de 148 à 250 € à Aphrodite Hills. Dans ces deux derniers clubs, une place en voiturette est comprise. À Vikla, la partie coûtait 50 € en 2026." },
      { q: "Peut-on jouer au golf à Chypre sans index (handicap) ?", a: "À Vikla, oui, à tout moment. Minthis laisse les joueurs sans certificat réserver à partir de 11 h 30. Les autres parcours fixent une limite d'index, en général entre 28 et 45. Les practices, le parcours école d'Aphrodite Hills, Marios Golf Park et les simulateurs sont ouverts à tous." },
      { q: "Quelle est la meilleure période pour jouer au golf à Chypre ?", a: "Les parcours sont ouverts toute l'année. De mars à mai et en octobre et novembre, le temps est le plus agréable et les prix sont les plus élevés. De décembre à mi-février, il fait doux et c'est moins cher : 80 € au lieu de 120 € à Secret Valley, par exemple. En juillet et en août, réservez le tout premier départ ou le tarif du soir." },
      { q: "Y a-t-il un golf près d'Ayia Napa ou de Protaras ?", a: "Non, aucun parcours n'est ouvert aux visiteurs dans l'est de l'île. L'endroit le plus proche est un simulateur en salle à Aradippou, à côté de Larnaca. Les parcours de 18 trous ouverts aux visiteurs les plus proches sont Vikla et Limassol Greens, dans le district de Limassol." },
      { q: "Les visiteurs peuvent-ils jouer sur les bases britanniques ?", a: "Le Joint Services Golf Club Dhekelia se trouve à l'intérieur de la base et n'est pas ouvert au grand public. Il y a aussi un parcours à Happy Valley, à Episkopi. Nous n'avons pas trouvé de règles à jour pour les visiteurs : renseignez-vous auprès du club avant de prendre la route." },
    ] as QA[],
  },
  /** /golf/how-to-play/ */
  guide: {
    crumb: "Avant de jouer",
    h1: "Ce qu'il faut pour jouer au golf à Chypre",
    seoTitle: "Jouer au golf à Chypre : index, tenue et réservation",
    desc: "Jouer au golf à Chypre : certificat d'index, réservation du départ, tenue, clubs et voiturette, prix et annulation. Avec un programme pour grands débutants.",
    lead: "Pour jouer 18 trous, il vous faut un index (handicap), un départ réservé, la bonne tenue et des clubs, les vôtres ou loués. Si vous n'avez jamais joué, vous n'avez besoin de rien de tout cela : commencez au practice, le terrain d'entraînement, ou par une leçon. Voici chaque étape, avec les règles des clubs chypriotes.",
    steps: [
      { h: "1. Vérifiez votre index", p: [
        "L'index, ou handicap, est un nombre qui indique votre niveau : plus il est bas, mieux vous jouez. Les clubs s'en servent pour que les parties avancent à un bon rythme. À Chypre, la limite habituelle est de 28 pour les hommes et de 36 pour les femmes à Aphrodite Hills et à Eléa, de 36 pour tous à Minthis, et de 36 pour les hommes et 45 pour les femmes à Limassol Greens. Vikla ne fixe aucune limite. Pour Secret Valley, les sources ne concordent pas : posez la question au club.",
        "Apportez un justificatif : un certificat de votre club ou de votre fédération, sur papier ou dans son application. Minthis exige un certificat à jour de tous ceux qui jouent avant 11 h 30. À Aphrodite Hills et à Eléa, il est conseillé plutôt qu'obligatoire, mais le personnel du parcours peut envoyer un groupe trop lent aux départs avancés, plus proches du trou, ou lui demander de partir sans remboursement.",
      ] },
      { h: "2. Réservez un départ", p: [
        "On n'entre pas sur un parcours sans prévenir : on réserve une heure de départ, le « tee time » des clubs chypriotes. Les groupes partent toutes les 9 minutes, à quatre joueurs au plus, et deux joueurs peuvent être associés à deux autres. Réservez sur le site du club, par e-mail ou par téléphone. Au printemps, en octobre et en novembre, faites-le longtemps à l'avance. Le reste du temps, quelques jours suffisent.",
        "Préparez les noms de tous les joueurs, leur index et la liste de ce que vous voulez louer : clubs, voiturette ou chariot. Réservez les clubs et la voiturette en même temps que le départ, car leur nombre est limité.",
      ] },
      { h: "3. Soignez votre tenue", p: [
        "Tous les grands parcours ont un code vestimentaire et peuvent refuser de vous laisser jouer. Portez un polo ou une chemise, avec un col et des manches. Les femmes peuvent porter un haut sans manches s'il a un col. Shorts, pantalons et jupes doivent être de coupe classique, et les shorts arriver à peu près au genou. Le jean, les survêtements, les maillots de football, les tenues de plage et les sandales sont interdits.",
        "Mettez des chaussures de golf à crampons souples ou sans crampons. Les crampons métalliques sont interdits. Minthis accepte aussi des baskets propres, Eléa non. Au practice ou pendant une leçon, des vêtements ordinaires et confortables et des baskets conviennent en général.",
      ] },
      { h: "4. Clubs, balles et voiturette", p: [
        "Chaque joueur doit avoir son sac et ses clubs : il est interdit de partager une série à Aphrodite Hills, à Minthis et à Limassol Greens. Louer une série, c'est-à-dire un jeu de clubs, coûte de 40 à 60 € la partie sur les grands parcours et 10 € à Vikla. Achetez les balles et les tees, ces petits supports sur lesquels on pose la balle, au pro-shop, la boutique du club. Prenez-en plus que vous ne pensez en avoir besoin.",
        "Une place en voiturette électrique est comprise dans le prix à Aphrodite Hills, où elle est obligatoire, et à Limassol Greens. Ailleurs, une voiturette pour deux coûte environ 45 à 50 €, 30 € à Vikla, et vous pouvez marcher avec un chariot pour 5 à 20 €. Le conducteur doit avoir au moins 18 ans, et Minthis demande aussi le permis de conduire.",
      ] },
      { h: "5. Prévoyez votre budget", p: [
        "Le prix d'une partie s'appelle le green fee. Il dépend de la saison : élevé de mars à mai et de mi-septembre à novembre, plus bas en hiver et en été. En 2027, les grands parcours demandent de 80 à 250 € pour 18 trous.",
        "Pour payer moins, jouez neuf trous ou partez tard : c'est le tarif dit twilight, souvent à partir de 14 h. Les juniors paient d'environ 30 % à deux tiers du tarif adulte. Certains clubs demandent le paiement complet à l'avance : à Minthis, il est dû 14 jours avant la partie.",
      ] },
      { h: "6. Vérifiez les conditions d'annulation", p: [
        "Elles varient beaucoup. Eléa rembourse jusqu'à 4 jours avant la partie. Minthis demande 14 jours, ou 48 heures si vous avez réservé moins de deux semaines à l'avance. Aphrodite Hills et Limassol Greens demandent 30 jours, 7 jours pour une réservation faite moins d'un mois avant et 24 heures pour une réservation faite moins d'une semaine avant. Si vous ne venez pas, attendez-vous à payer le prix entier.",
        "Si le parcours est fermé à cause de la météo, les clubs donnent en général un bon pour une autre partie plutôt que de l'argent.",
      ] },
      { h: "7. Le jour même", p: [
        "Arrivez 45 à 60 minutes en avance : enregistrez-vous au pro-shop, prenez les clubs, tapez quelques balles au practice. Une partie dure environ quatre heures et demie. Emportez de l'eau, un chapeau et de la crème solaire, même au printemps.",
        "Suivez le rythme du groupe qui vous précède. Après un coup joué dans un bunker, ratissez le sable, et réparez les marques que votre balle laisse sur le green, l'herbe rase autour du trou. Les enfants jouent avec un adulte : avant 12 ans à Aphrodite Hills et à Limassol Greens, avant 15 ans à Eléa et avant 16 ans à Minthis.",
      ] },
    ],
    packH: "À emporter",
    pack: [
      "Certificat d'index, sur papier ou dans l'application de votre fédération",
      "Confirmation de réservation",
      "Polo ou chemise à col, short ou pantalon de coupe classique",
      "Chaussures de golf à crampons souples ou sans crampons",
      "Vos clubs dans votre propre sac, ou une série de location réservée",
      "Balles, tees, un gant et un relève-pitch pour réparer le green",
      "Eau, chapeau, lunettes de soleil et crème solaire",
      "Permis de conduire, si vous voulez une voiturette à Minthis",
    ],
    firstH: "Jamais joué ? Commencez ici",
    firstP: "Pour un premier essai, vous n'avez besoin ni d'index, ni de clubs, ni de tenue spéciale. Voici un ordre simple qui marche :",
    /** the numbered plan for beginners; `to`: slug of the page the step links to */
    first: [
      { t: "Tapez un seau de balles", p: "À Limassol Greens, le practice prête les clubs gratuitement et vous ne payez que les balles. À The Range, à Peyia, vous louez un poste à l'heure et vous pouvez le partager jusqu'à six.", to: "limassol-greens" },
      { t: "Prenez une leçon", p: "Les clubs en donnent aux grands débutants, en anglais, et à Vikla aussi en russe. Vikla demande 30 € l'heure pour un adulte, Eléa à partir de 80 €, Minthis 85 € les 45 minutes.", to: "vikla-golf" },
      { t: "Jouez un petit parcours", p: "Le parcours école de six trous d'Aphrodite Hills et les neuf trous courts de Marios Golf Park sont faits pour cela. Aucun index n'est demandé.", to: "marios-golf-park" },
      { t: "Passez au grand parcours", p: "Vikla accueille les joueurs de tout niveau. Minthis vous laisse réserver sans certificat à partir de 11 h 30, mais il faut suivre le rythme. Demandez à votre professeur si vous avez le niveau.", to: "minthis-golf-club" },
    ],
    termsH: "Les mots du golf sur les tarifs",
    terms: [
      { t: "Green fee", d: "le prix d'une partie pour un visiteur" },
      { t: "Départ (tee time)", d: "l'heure à laquelle votre groupe commence" },
      { t: "Twilight", d: "un départ tardif, moins cher : on joue jusqu'à la tombée de la nuit" },
      { t: "Voiturette (buggy)", d: "une petite voiture électrique pour deux joueurs et deux sacs" },
      { t: "Chariot (trolley)", d: "un petit engin à roues pour un sac, que l'on tire ou qui avance tout seul" },
      { t: "Par", d: "le nombre de coups dont un bon joueur a besoin pour un trou ou pour tout le parcours" },
      { t: "Practice (driving range)", d: "un terrain où l'on s'entraîne aux longs coups et où l'on paie les balles" },
      { t: "Pro-shop", d: "la boutique et l'accueil du club, où l'on s'enregistre" },
    ],
    faqH: "Avant la première partie : questions",
    faq: [
      { q: "Faut-il un certificat d'index (handicap) à Chypre ?", a: "Prenez-le si vous en avez un. Minthis l'exige avant 11 h 30, Aphrodite Hills et Eléa le conseillent, Limassol Greens fixe une limite de 36 pour les hommes et de 45 pour les femmes, et Vikla ne demande rien." },
      { q: "Un grand débutant peut-il jouer sur un parcours de 18 trous ?", a: "Sans conditions, seulement à Vikla. Les autres clubs demandent aux débutants de commencer par une leçon, le practice ou un petit parcours, pour que personne n'attende derrière eux." },
      { q: "Que se passe-t-il si je viens en jean ou en tee-shirt ?", a: "On peut vous refuser l'accès au parcours. Les pro-shops vendent des polos et des shorts, mais il revient moins cher de mettre dans sa valise un polo et un short tout simple." },
      { q: "Dois-je apporter mes clubs ?", a: "Non. Tous les parcours louent des séries. Précisez à la réservation s'il vous faut des clubs homme, femme ou junior, pour droitier ou pour gaucher." },
      { q: "Peut-on marcher au lieu de prendre une voiturette ?", a: "À Eléa, à Minthis, à Secret Valley et à Vikla, oui. À Aphrodite Hills, la voiturette est obligatoire, et une place est déjà comprise dans le prix." },
    ] as QA[],
    checked: (d: S) => `Règles et prix vérifiés le ${d}. Les clubs les changent chaque saison : lisez les conditions de votre réservation.`,
    note: "Les règles propres à chaque club figurent sur sa page.",
    cta: "Tous les golfs",
  },
  /** home page tile and block */
  portal: {
    /** n: number of places in the section */
    d: (n: S) => `${n} ${sg(n) ? "lieu" : "lieux"} où jouer, des parcours de championnat au simulateur : prix, index maximum et ce qu'il faut apporter.`,
    k: "Golf",
    h: "Des fairways au-dessus de la mer",
    s: (n: S) => (sg(n) ? "lieu où jouer au golf" : "lieux où jouer au golf"),
    p: (v: { n: S; courses: S }) => `${v.courses} parcours de 18 trous, un practice, un parcours de par 3 et deux simulateurs : green fees 2027, index maximum, tenue et réservation.`,
    cta: "Tous les golfs",
    alt: "Le soleil sur un bunker et des oliviers au golf d'Aphrodite Hills",
  },
  ui: {
    factsH: "En bref",
    /** heading of the checklist on a club's page */
    needH: "Ce qu'il faut pour jouer ici",
    /** row labels of that checklist */
    need: { handicap: "Index (handicap)", book: "Réservation", price: "Prix", wear: "Tenue", clubs: "Clubs et voiturette", age: "Enfants", cancel: "Annulation" } as Record<S, S>,
    guideLink: "Ce qu'il faut pour jouer au golf à Chypre : le guide complet",
    since: "Depuis",
    place: "Où",
    address: "Adresse",
    kind: "Type",
    price: "Prix",
    hours: "Horaires",
    par: "Par et longueur",
    designer: "Architecte",
    extras: "Sur place",
    map: "Ouvrir dans Google Maps",
    website: "Site web",
    booking: "Réserver un départ",
    phone: "Téléphone",
    checked: (d: S) => `Vérifié le ${d}. Les prix et les règles changent chaque saison : consultez le site du club ou appelez avant d'y aller.`,
    photosH: (n: S) => `${n} sur Instagram`,
    own: "Publication du club",
    guest: "Publication d'un visiteur",
    load: "Voir les posts Instagram",
    frame: (by: S) => `Publication Instagram de @${by}`,
    faqH: (n: S) => `${n} : questions`,
    sourcesH: "Sources",
    sourcesNote: "Nous n'avons pas joué ici nous-mêmes. Cette page est rédigée à partir des sources ci-dessous, avec nos propres mots.",
    kindSrc: {
      own: "site ou pages du club", official: "source officielle", map: "carte", site: "site web", instagram: "publication Instagram",
      review: "avis", guide: "guide de voyage", listing: "liste de prix ou fiche d'annuaire", news: "article de presse",
    } as Record<S, S>,
    feature: {
      range: "Practice", lessons: "Leçons", "academy-course": "Petit parcours d'entraînement", simulator: "Simulateur", floodlit: "Trous éclairés", food: "Restauration", "mini-golf": "Minigolf",
    } as Record<S, S>,
    /** m: par, l: length in metres */
    parLen: (m: S, l: S) => `Par ${m}, ${l} m`,
    /** men / women */
    hcp: (m: S, w: S) => `${m} hommes, ${w} femmes`,
    hcpOpen: "Sans limite",
    hcpAsk: "À demander au club",
    cert: { required: "Exigé", bring: "Conseillé", no: "Pas nécessaire" } as Record<S, S>,
    included: "Dans le prix",
    /** chips on the cards; p: price or price range */
    feeChip: (p: S) => `18 trous ${p}`,
    hcpChip: (m: S, w: S) => `Index jusqu'à ${m} / ${w}`,
    noHcpChip: "Sans index",
    buggyChip: "Voiturette comprise",
    clubsChip: "Clubs compris",
    /** what the lowest price of a practice place buys; p: the price */
    unit: { bay: (p: S) => `${p} l'heure par poste`, room: (p: S) => `${p} l'heure pour la salle`, nine: (p: S) => `${p} les 9 trous` } as Record<S, (p: S) => S>,
    moreH: "Autres adresses de golf à Chypre",
    weatherLink: (n: S) => `Météo à ${n} mois par mois`,
    rentLink: (n: S) => `Location de voiture à ${n}`,
  },
} satisfies GolfDict;
