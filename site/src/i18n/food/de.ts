// Restaurants section, German. Same keys and signatures as en.ts.
import type { FoodDict, RestaurantText, S } from "./en";

export const foodDe = {
  nav: "Restaurants",
  crumb: "Restaurants in Ayia Napa",
  hub: {
    h1: "Restaurants in Ayia Napa",
    seoTitle: "Restaurants in Ayia Napa: Tavernen und Fisch am Hafen",
    desc: "Restaurants in Ayia Napa im Einzelnen: Geschichte, was bestellt wird, Öffnungszeiten und Fotos von ihrem Instagram und von Gästen.",
    lead: "Eine Seite pro Restaurant: wie lange es schon besteht, was man dort bestellt, ob es im Winter geöffnet hat, dazu Fotos vom Instagram-Konto des Restaurants und von seinen Gästen.",
    listH: "Restaurants",
    howH: "Wie diese Seiten entstehen",
    how: [
      "Wir haben in diesen Lokalen nicht im Auftrag des Portals gegessen und bewerten sie nicht. Jede Seite trägt zusammen, was das Restaurant über sich selbst sagt, was Gäste und Food-Blogger gepostet haben und was in veröffentlichten Kritiken steht; alle Quellen sind unten auf der Seite aufgeführt.",
      "Die Fotos bleiben auf Instagram. Die Beiträge erscheinen auf der Seite erst nach einem Klick auf „Fotos anzeigen“; bis dahin lädt die Seite nichts von Instagram.",
      "Viele Lokale in Ayia Napa schließen über den Winter. Das steht auf jeder Seite, zusammen mit dem Datum der letzten Prüfung.",
    ],
  },
  ui: {
    factsH: "Auf einen Blick",
    since: "Seit",
    cuisine: "Küche",
    season: "Geöffnet",
    address: "Adresse",
    map: "In Google Maps öffnen",
    website: "Website",
    checked: (d: S) => `Stand: ${d}. Öffnungszeiten ändern sich: vor dem Besuch am besten auf dem Instagram-Konto des Restaurants nachsehen.`,
    photosH: (n: S) => `${n} auf Instagram`,
    own: "Beitrag des Restaurants",
    guest: "Beitrag eines Gastes",
    load: "Fotos anzeigen",
    frame: (by: S) => `Instagram-Beitrag von @${by}`,
    faqH: (n: S) => `${n}: Fragen`,
    sourcesH: "Quellen",
    sourcesNote: "Wir haben hier nicht selbst gegessen. Diese Seite ist aus den unten genannten Quellen zusammengestellt, in eigenen Worten.",
    kind: { own: "Instagram des Restaurants", site: "Website des Restaurants", instagram: "Instagram-Beitrag eines Gastes", review: "Restaurantkritik", guide: "Restaurantführer", listing: "Verzeichniseintrag" } as Record<S, S>,
    moreH: "Weitere Restaurants in Ayia Napa",
    nearH: "Ebenfalls in Ayia Napa",
    weatherLink: (n: S) => `Wetter in ${n} nach Monaten`,
    rentLink: (n: S) => `Mietwagen in ${n}`,
    allYear: "Ganzjährig geöffnet",
    seasonal: "Im Winter geschlossen",
  },
  /** HTML fragment added to the privacy page. */
  privacy: `<h2>Instagram-Beiträge</h2>
<p>Von Instagram wird nichts geladen, bis auf „Fotos anzeigen“ geklickt wird. Dann werden die Beiträge in Rahmen von den Servern von Instagram geladen: Instagram (Meta Platforms) sieht die IP-Adresse und kann nach seinen eigenen Datenschutzbestimmungen Cookies im Browser speichern. Links zu Instagram öffnen den Beitrag auf der Website von Instagram.</p>`,
  r: {
    "taverna-napa": {
      kicker: "Zyprische Taverne seit 1976",
      seoTitle: "Taverna Napa, Ayia Napa: zyprische Taverne seit 1976",
      desc: "Taverna Napa in Ayia Napa: Familientaverne in einem alten Steinhaus, seit 1976. Meze, Stifado und Kleftiko; im Winter zu, ab März wieder offen.",
      lead: "Eine Familientaverne in einem alten Steinhaus in der Demokratias Street, geöffnet seit 1976 und nach Angaben der Familie die erste Taverne in Ayia Napa. Hierher kommt man abends zu langen zyprischen Essen, und über den Winter ist sie geschlossen.",
      cuisine: "Zyprisch: Meze, Schmorgerichte, Grill, Fisch",
      season: "Abends, Frühjahr bis Herbst. Im Winter geschlossen; Wiedereröffnung im März 2027",
      body: [
        { h: "Fünfzig Jahre in der Demokratias Street", p: [
          "Christos (Chris) Ashiotis eröffnete die Taverne 1976, als Ayia Napa noch ein Fischerdorf war. Die Familie nennt sie die erste Taverne im Ort; das ist ihre eigene Aussage, und eine andere Quelle, die das belegt, haben wir nicht gefunden.",
          "Die Familie führt sie bis heute. Auf Instagram sind die Beiträge mit „Assiotis Family“ unterzeichnet, die Website schreibt den Namen Ashiotis, und die Küche leitet Tante Niki, die viele Gerichte nach Familienrezepten kocht. Die Taverne erzählt gern, dass Gäste, die zum ersten Mal als Kinder mit ihren Eltern kamen, heute mit eigenen Kindern wiederkommen.",
        ] },
        { h: "Das Haus", p: [
          "Die Taverne nimmt ein traditionelles zyprisches Haus am nördlichen Eingang zum Zentrum ein. Das Haus ist rund hundert Jahre alt: Die Website der Familie datiert es auf 1918, ein Eintrag bei Exodos und ein Beitrag von 2026 auf dem Instagram-Konto der Taverne nennen 1932.",
          "Steinmauern, Holzdetails und die Aufteilung der alten Räume sind erhalten geblieben, und in den Räumen und im Hof stehen Tontöpfe, wie sie früher in jeder zyprischen Küche verwendet wurden.",
        ] },
        { h: "Was man bestellt", p: [
          "Die Karte reicht von Vorspeisen und zyprischen Spezialitäten über Fisch, Grillgerichte und Salate bis zu hausgemachter Pasta und Desserts. Am einfachsten ist der Einstieg über das Meze: 18 warme und kalte Gerichte ab zwei Personen. Ein Gast, der im Oktober 2026 das Fleisch-Meze postete, nutzte es genau so, um von allem etwas zu probieren.",
          "Unter den Einzelgerichten sind es die Schmorgerichte, über die geschrieben wird. Eine Food-Bloggerin, die im September 2026 kam, bestellte Stifado und eine gemischte Grillplatte und hob das Stifado hervor, mit Fleisch, das in einer dicken Sauce zerfiel; das Tontopfgericht, das ihr Partner wollte, war an diesem Abend schon ausverkauft. Auf der Karte stehen außerdem Kleftiko aus der Lammhaxe (450 g), Moussaka und Keftedes, und die eigenen Beiträge der Taverne zeigen Koupepia (mit Reis und Hackfleisch gefüllte Weinblätter) und zyprische Ravioli mit geriebenem Halloumi.",
          "Aus dem Meer kommen gegrillte Dorade, Oktopus und Calamari, und der Haussalat wird mit Johannisbrot-Zwieback und Anari-Käse serviert. Für Vegetarier gibt es eine vegetarische und vegane Platte und eine vegane Version der hausgemachten Makaronia. Die Online-Speisekarte nennt keine Preise.",
        ] },
        { h: "Reservierung und Saison", p: [
          "Eine Reservierung ist ratsam. Dieselbe Bloggerin kam an einem Wochentag gegen 20 Uhr ohne Reservierung: Auf einen Tisch musste man warten, und spätere Gäste ohne Reservierung wurden abgewiesen. Für einen Tisch am selben Tag oder für Gruppen von mehr als 12 Personen bittet die Taverne um einen Anruf: +357 23 721280. Sie richtet auch private Feiern aus.",
          "Die Öffnungszeiten unterscheiden sich je nach Verzeichnis, alle beschreiben aber eine Abendtaverne: Öffnung um 16 oder 17 Uhr, Schluss zwischen 23 und 1 Uhr, und ein Eintrag nennt montags Ruhetag. Die Saison 2026 endete am 15. November; laut Website öffnet die Taverne im März 2027 wieder.",
        ] },
      ],
      posts: {
        "DfHo-1PAdnD": "Die Taverne zeigt ihr Haus: Steinmauern, Holzdetails und die alten Räume.",
        DdoqwergCKe: "Stifado und gemischte Grillplatte, dazu ein Hinweis auf die Wartezeit ohne Reservierung.",
        DecOapSDPzZ: "Das Fleisch-Meze für zwei, im Oktober 2026 von einem Gast auf Rumänisch gepostet.",
        DfR8GKvDflE: "Koupepia: mit Reis und Hackfleisch gefüllte Weinblätter.",
      },
      photosText: "Die Taverne zeigt ihr altes Steinhaus und Koupepia, eine Food-Bloggerin Stifado und eine gemischte Grillplatte, ein Gast das Fleisch-Meze für zwei.",
      faq: [
        { q: "Hat die Taverna Napa im Winter geöffnet?", a: "Nein. Die Saison 2026 endete am 15. November, und laut Website öffnet die Taverne im März 2027 wieder." },
        { q: "Muss man in der Taverna Napa reservieren?", a: "Es ist ratsam. Im September 2026 fand eine Food-Bloggerin sie an einem Wochentag um 20 Uhr voll besetzt vor, und Gäste ohne Reservierung mussten warten oder wurden abgewiesen. Tische am selben Tag und für Gruppen von mehr als 12 Personen werden telefonisch reserviert." },
        { q: "Gibt es etwas für Vegetarier?", a: "Ja: Auf der Karte stehen eine vegetarische und vegane Platte und eine vegane Version der hausgemachten Makaronia." },
        { q: "Wo liegt die Taverna Napa?", a: "In der Demokratias 15, in einem alten Steinhaus am nördlichen Eingang zum Zentrum von Ayia Napa." },
      ],
    },
    "vassos-psarolimano": {
      kicker: "Fischtaverne am Hafen seit 1962",
      seoTitle: "Vassos Psarolimano, Ayia Napa: Fischtaverne seit 1962",
      desc: "Vassos Psarolimano: Fischtaverne am Hafen von Ayia Napa seit 1962. Fisch an der Theke wählen, Preis nach Gewicht; Sushi und Hummer. Ganzjährig offen.",
      lead: "Die Fischtaverne am Fischerhafen von Ayia Napa, dort seit 1962. Der Fisch wird an der Theke ausgesucht, gewogen und nach Wunsch zubereitet, und von den Tischen blickt man auf die Boote. Sie hat das ganze Jahr geöffnet.",
      cuisine: "Fisch und Meeresfrüchte, zyprische Gerichte, Sushi",
      season: "Ganzjährig, vom späten Vormittag bis Mitternacht",
      body: [
        { h: "Vom Fischercafé zur großen Hafentaverne", p: [
          "Psarolimano ist griechisch für „Fischerhafen“, und genau dort steht die Taverne seit 1962, als ein Fischer aus dem Ort namens Vassos sie eröffnete. Ein Verzeichnis ergänzt, dass sie als Café für Fischer begann, in dem seine Frau Zympoullou deren Fang kochte; diese Geschichte erzählt nur diese eine Quelle.",
          "Heute ist es ein großes Lokal: laut demselben Verzeichnis mit rund 400 Plätzen, mit Tischen im Freien entlang des Hafens, einer Lounge-Bar und Abenden mit Livemusik, denen die Taverne auf Instagram eigene Bereiche widmet.",
        ] },
        { h: "So wird bestellt", p: [
          "Der Fisch liegt auf einer Theke. Man sucht sich einen aus, er wird gewogen und nach Gewicht berechnet, und man sagt, wie er zubereitet werden soll. Laut der griechischen Fassung des Exodos-Eintrags wird der Fisch am selben Tag von Fischern aus dem Ort gefangen.",
          "Die eigenen Beiträge der Taverne aus dem Herbst 2026 zeigen, was hereinkommt: Rotbarbe, Sackbrasse, Roter Thun (den Exodos die Spezialität des Hauses nennt), Wolfsbarsch als Carpaccio, Austern, Venusmuscheln und kleine Garnelen. Dazu gibt es Sushi, über das laut der Taverne selbst alle reden, und Hummer: Ein Gast postete im November 2026 einen mit einem Cocktail.",
          "Eine Übersicht zyprischer Fischtavernen, die ein Community-Account im November 2026 veröffentlichte, setzte Vassos an die erste Stelle und nannte frischen Fisch, Hummerpasta, Sushi und Teller, die moderner aussehen als in einer gewöhnlichen Taverne, dazu den klassischen Blick auf den Hafen.",
        ] },
        { h: "Preise", p: [
          "Eine Preisliste gibt es online nicht. Da Fisch nach Gewicht berechnet wird, hängt die Rechnung von der Auswahl ab; den Preis des Fisches also erfragen, bevor er auf den Grill kommt.",
        ] },
        { h: "Wann man hingeht", p: [
          "Laut Instagram hat die Taverne das ganze Jahr geöffnet, und Verzeichnisse nennen Öffnungszeiten von 11 Uhr bis Mitternacht, sodass sie sich auch für ein langes Mittagessen am Wasser eignet. Für einen Tisch am Abend mit Blick auf den Hafen empfiehlt sich eine Reservierung: +357 23 721884.",
        ] },
      ],
      posts: {
        DdqkSnKjmTU: "Wolfsbarsch-Carpaccio aus dem eigenen Feed der Taverne.",
        DgXQ_LciAJh: "Hummer und Cocktail am Hafen, von einem Gast im November 2026.",
        DgHlBFjjUl4: "Eine Übersicht über fünf Fischtavernen auf Zypern, die mit Vassos beginnt (auf Ukrainisch).",
        DdQbNCxDKce: "Morgen über dem Fischerhafen, von der Taverne aus gesehen.",
      },
      photosText: "Die Taverne postet Wolfsbarsch-Carpaccio und Morgen über dem Fischerhafen; Gäste ergänzen Hummer am Wasser und eine Übersicht über Fischtavernen auf Zypern, die mit Vassos beginnt.",
      faq: [
        { q: "Hat Vassos Psarolimano im Winter geöffnet?", a: "Ja. Die Taverne schreibt auf Instagram, dass sie das ganze Jahr geöffnet hat, und Verzeichnisse nennen Öffnungszeiten von 11 Uhr bis Mitternacht." },
        { q: "Wie wird der Fisch bei Vassos berechnet?", a: "Man wählt einen Fisch an der Theke, er wird gewogen, nach Gewicht berechnet und nach Wunsch zubereitet. Den Preis am besten vor der Zubereitung erfragen." },
        { q: "Gibt es bei Vassos Psarolimano Sushi?", a: "Ja. Neben Fisch und Meeresfrüchten serviert die Taverne Sushi; das zeigen ihre eigenen Beiträge und die von Gästen." },
        { q: "Wo liegt Vassos Psarolimano?", a: "Am Fischerhafen von Ayia Napa, Archbishop Makarios III Street 51, mit Tischen mit Blick auf die Boote." },
      ],
    },
    "old-village-tavern": {
      kicker: "Meze-Taverne mit Livemusik",
      seoTitle: "Old Village Tavern, Ayia Napa: Meze und Livemusik",
      desc: "Old Village Tavern an der Nissi Avenue in Ayia Napa: Meze im Dorfstil, griechische Livemusik, Tanz und Tellerzerschlagen. Geöffnet seit 2017.",
      lead: "Trotz des Namens ist die Taverne jung: Sie eröffnete 2017 an der Nissi Avenue am Rand des Zentrums. Sie ist wie eine Dorftaverne gestaltet, mit Steinbögen und Bougainvillea, und abends gibt es griechische Livemusik, Tanz und Tellerzerschlagen.",
      cuisine: "Zyprisches Meze, Schmorgerichte und Grill; vegetarisches Meze",
      season: "Ganzjährig (Bericht von 2023), von 16 Uhr bis Mitternacht",
      body: [
        { h: "Eine neue Taverne im alten Stil", p: [
          "Die Old Village Tavern eröffnete 2017. Laut What's On Cyprus war in dem Gebäude zuvor rund dreißig Jahre lang ein chinesisches Restaurant desselben Inhabers untergebracht. Die Website der Taverne nennt Chris und Nicholas als Inhaber und schreibt, die Rezepte stammten von Großmüttern aus den „roten Dörfern“, den Bauerndörfern im Bezirk Famagusta, die nach ihrer roten Erde benannt sind.",
          "Das Instagram-Konto der Taverne hat seit 2020 nichts mehr gepostet, daher stammen die Fotos auf dieser Seite von Gästen.",
        ] },
        { h: "Lage und Ambiente", p: [
          "Sie liegt dort, wo sich die Nissi Avenue mit der Ayias Mavris Street gabelt, abseits des belebtesten Teils des Zentrums. Ein Kritiker der Cyprus Mail beschrieb 2021 Steinbögen, alte Wagenräder und Bougainvillea; ein Artikel von 2023 ergänzt Antiquitäten im Inneren und eine pinke Londoner Telefonzelle. Ein Gast, der im Dezember 2023 kam, schrieb von Deckenventilatoren, vielen Pflanzen und einem Mann, der zur Gitarre sang.",
        ] },
        { h: "Auf dem Tisch", p: [
          "Meze gibt es in drei Varianten: mit Fleisch, mit Fisch (neun Gerichte mit Meeresfrüchten) und vegetarisch. Unter den Einzelgerichten nennen die Quellen Kleftiko, Stifado, Afelia, Moussaka und eine vegetarische Moussaka, als Dessert Galaktoboureko und Baklava. Wer etwas anderes möchte, findet Angus-Steaks, Burger und hausgemachte Pizzen.",
          "Die gefundenen Preise sind einige Jahre alt. 2021 zahlte die Cyprus Mail 18,90 € pro Person für Meze und 15 € für eine Flasche Wein. Im Dezember 2023 postete ein Gast eine Platte mit sechs Dips, warmem Pita und eingelegtem Gemüse für 7,90 €, eine große Moussaka für 15 € und hausgemachte Limonade für 9 €.",
        ] },
        { h: "Musik, Tanz und Teller", p: [
          "Die Quellen nennen unterschiedliche Zeiten. Laut einem Artikel von 2023 gibt es jeden Abend ab 18:30 Uhr Livemusik mit Bouzouki und Akkordeon; CyprusAlive nennt Livemusik dienstags, freitags und samstags und traditionelle Tänze donnerstags und sonntags. Am besten bei der Reservierung nachfragen. Das Tellerzerschlagen gehört zur Show: 2021 kostete ein Satz von 12 Tellern 15 €.",
          "Die Website der Taverne nennt als Öffnungszeit täglich 16 Uhr bis Mitternacht und bietet ein Reservierungsformular; telefonisch geht es unter +357 23 723950. Für die Tanzabende besser reservieren.",
        ] },
      ],
      posts: {
        C1KreTssxqh: "Ausführliche Bewertung eines Gastes mit Preisen: Dip-Platte, Moussaka und hausgemachte Limonade (Dezember 2023).",
        DYT0CgCDENC: "Fotos vom Abendessen eines Gastes im Mai 2026.",
        C2ac1ubt7rn: "Ein Account, der Lokale auf Zypern vorstellt, nimmt die Taverne auf, mit Fotos der Gerichte (Januar 2024).",
      },
      photosText: "Hier gibt es nur Fotos von Gästen, denn das Konto der Taverne ist seit 2020 still: eine ausführliche Bewertung mit Dip-Platte, Moussaka und hausgemachter Limonade, ein Abendessen im Mai 2026 und die Gerichte bei einem Account, der Lokale auf Zypern vorstellt.",
      faq: [
        { q: "Gibt es in der Old Village Tavern jeden Abend Livemusik?", a: "Die Quellen unterscheiden sich: Ein Artikel von 2023 nennt jeden Abend ab 18:30 Uhr, CyprusAlive Musik dienstags, freitags und samstags und Tanz donnerstags und sonntags. Am besten bei der Reservierung nachfragen." },
        { q: "Was kostet das Meze in der Old Village Tavern?", a: "Der jüngste veröffentlichte Preis stammt von 2021: 18,90 € pro Person, Wein 15 € pro Flasche. Seitdem sind die Preise vermutlich gestiegen." },
        { q: "Ist die Old Village Tavern gut für Vegetarier?", a: "Es gibt ein vegetarisches Meze und eine vegetarische Moussaka." },
        { q: "Hat die Old Village Tavern im Winter geöffnet?", a: "Laut einem Artikel von 2023 hat sie das ganze Jahr geöffnet, und ihre Website nennt täglich 16 Uhr bis Mitternacht. Die Öffnungszeiten für den Winter 2026 konnten wir nicht bestätigen, daher vorher anrufen." },
      ],
    },
  } as Record<S, RestaurantText>,
} satisfies FoodDict;
