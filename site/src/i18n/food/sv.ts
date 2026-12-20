// Restaurants section, Swedish. Same keys and signatures as en.ts.
import type { FoodDict, RestaurantText, S } from "./en";

export const foodSv = {
  nav: "Restauranger",
  crumb: "Restauranger i Ayia Napa",
  hub: {
    h1: "Restauranger i Ayia Napa",
    seoTitle: "Restauranger i Ayia Napa: tavernor och fisk vid hamnen",
    desc: "Restauranger i Ayia Napa en i taget: historia, vad folk beställer, när de har öppet och bilder från deras Instagram och från gäster.",
    lead: "En sida per restaurang: hur länge den har funnits, vad folk beställer där, om den har öppet på vintern och bilder från restaurangens Instagram och från dess gäster.",
    listH: "Restauranger",
    howH: "Så görs de här sidorna",
    how: [
      "Vi har inte ätit på de här ställena för portalens räkning, och vi betygsätter dem inte. Varje sida samlar det restaurangen säger om sig själv, det som gäster och matbloggare har lagt upp och publicerade recensioner, och alla källor listas längst ned på sidan.",
      "Bilderna ligger kvar på Instagram. Inläggen visas på sidan först när du trycker på ”Visa bilderna”; fram till dess laddar sidan ingenting från Instagram.",
      "Många ställen i Ayia Napa stänger över vintern. Det anger vi på varje sida, tillsammans med datumet då vi senast kontrollerade.",
    ],
  },
  ui: {
    factsH: "I korthet",
    since: "Sedan",
    cuisine: "Mat",
    season: "Öppet",
    address: "Adress",
    map: "Öppna i Google Maps",
    website: "Webbplats",
    checked: (d: S) => `Kontrollerat ${d}. Öppettiderna ändras: titta på restaurangens Instagram innan du går dit.`,
    photosH: (n: S) => `${n} på Instagram`,
    own: "Restaurangens inlägg",
    guest: "En gästs inlägg",
    load: "Visa bilderna",
    frame: (by: S) => `Instagraminlägg av @${by}`,
    faqH: (n: S) => `${n}: frågor`,
    sourcesH: "Källor",
    sourcesNote: "Vi har inte ätit här själva. Sidan bygger på källorna nedan, återgivna med våra egna ord.",
    kind: { own: "restaurangens Instagram", site: "restaurangens webbplats", instagram: "en gästs Instagraminlägg", review: "restaurangrecension", guide: "restaurangguide", listing: "katalogpost" } as Record<S, S>,
    moreH: "Fler restauranger i Ayia Napa",
    nearH: "Också i Ayia Napa",
    weatherLink: (n: S) => `Vädret i ${n} månad för månad`,
    rentLink: (n: S) => `Hyrbil i ${n}`,
    allYear: "Öppet året runt",
    seasonal: "Stängt på vintern",
  },
  /** HTML fragment added to the privacy page. */
  privacy: `<h2>Instagraminlägg</h2>
<p>Ingenting laddas från Instagram förrän du trycker på ”Visa bilderna”. Då laddas inläggen från Instagrams servrar i ramar: Instagram (Meta Platforms) ser din IP-adress och kan lagra cookies i din webbläsare enligt sin egen integritetspolicy. Länkar till Instagram öppnar inlägget på Instagrams webbplats.</p>`,
  r: {
    "taverna-napa": {
      kicker: "Cypriotisk taverna sedan 1976",
      seoTitle: "Taverna Napa, Ayia Napa: cypriotisk taverna sedan 1976",
      desc: "Taverna Napa i Ayia Napa: en familjetaverna i ett gammalt stenhus sedan 1976. Meze, stifado och kleftiko; stängt på vintern, öppnar igen i mars.",
      lead: "En familjetaverna i ett gammalt stenhus på Demokratias Street, öppen sedan 1976 och enligt familjen själv den första tavernan i Ayia Napa. Hit går man på kvällen för långa cypriotiska middagar, och över vintern är den stängd.",
      cuisine: "Cypriotisk: meze, grytor, grill, fisk",
      season: "Kvällar, från vår till höst. Stängt på vintern; öppnar igen i mars 2027",
      body: [
        { h: "Femtio år på Demokratias Street", p: [
          "Christos (Chris) Ashiotis öppnade tavernan 1976, när Ayia Napa fortfarande var ett fiskeläge. Familjen kallar den stadens första taverna; det är deras eget påstående, och vi har inte hittat någon annan källa som bekräftar det.",
          "Familjen driver den fortfarande. På Instagram är inläggen undertecknade ”Assiotis Family”, webbplatsen stavar namnet Ashiotis, och köket sköts av tant Niki, som lagar många rätter efter familjerecept. Tavernan berättar gärna att gäster som kom första gången som barn med sina föräldrar nu kommer tillbaka med egna barn.",
        ] },
        { h: "Huset", p: [
          "Tavernan ligger i ett traditionellt cypriotiskt hus vid den norra infarten till centrum. Huset är runt hundra år gammalt: familjens webbplats daterar det till 1918, medan en post på Exodos och ett inlägg från 2026 på tavernans Instagram anger 1932.",
          "Stenväggarna, trädetaljerna och de gamla rummens planlösning har bevarats, och i rummen och på gården står lerkrukor av det slag som en gång användes i varje cypriotiskt kök.",
        ] },
        { h: "Vad du ska beställa", p: [
          "Menyn sträcker sig från förrätter och cypriotiska specialiteter till fisk, grillrätter, sallader, hemgjord pasta och desserter. Det enklaste sättet att börja är meze: 18 varma och kalla rätter för minst två personer. En gäst som lade upp köttmezen i oktober 2026 använde den precis så, för att smaka lite av allt.",
          "Bland de enskilda rätterna är det grytorna som folk skriver om. En matbloggare som kom i september 2026 beställde stifado och en blandad grilltallrik och lyfte fram stifadon, med kött som föll isär i en tjock sås; lerkruksrätten som hennes partner ville ha var redan slut den kvällen. På menyn finns också kleftiko på lammlägg (450 g), moussaka och keftedes, och tavernans egna inlägg visar koupepia (vinblad fyllda med ris och köttfärs) och cypriotiska ravioli toppade med riven halloumi.",
          "Från havet finns grillad guldsparid, bläckfisk och calamares, och husets sallad serveras med johannesbrödsskorpor och anariost. Vegetarianer får en vegetarisk och vegansk tallrik och en vegansk version av hemgjord makaronia. Menyn på nätet har inga priser.",
        ] },
        { h: "Bokning och säsong", p: [
          "Boka i förväg. Samma bloggare kom runt kl. 20 en vardag utan bokning: man fick vänta på bord, och gäster som kom senare utan bokning avvisades. För bord samma dag eller sällskap på fler än 12 personer ber tavernan dig ringa: +357 23 721280. Den tar också emot privata tillställningar.",
          "Öppettiderna skiljer sig mellan olika listningar, men alla beskriver en kvällstaverna: den öppnar kl. 16 eller 17 och stänger mellan kl. 23 och 01, och enligt en listning är den stängd på måndagar. Säsongen 2026 tog slut den 15 november; enligt webbplatsen öppnar tavernan igen i mars 2027.",
        ] },
      ],
      posts: {
        "DfHo-1PAdnD": "Tavernan visar sitt hus: stenväggar, trädetaljer och de gamla rummen.",
        DdoqwergCKe: "Stifado och blandad grill, och en kommentar om väntan på bord utan bokning.",
        DecOapSDPzZ: "Köttmeze för två, upplagd på rumänska av en gäst i oktober 2026.",
        DfR8GKvDflE: "Koupepia: vinblad fyllda med ris och köttfärs.",
      },
      photosText: "Tavernan visar sitt gamla stenhus och koupepia, en matbloggare stifado och blandad grill, och en gäst köttmeze för två.",
      faq: [
        { q: "Har Taverna Napa öppet på vintern?", a: "Nej. Säsongen 2026 tog slut den 15 november, och enligt tavernans webbplats öppnar den igen i mars 2027." },
        { q: "Behöver jag boka bord på Taverna Napa?", a: "Det är klokt. I september 2026 var det fullt kl. 20 en vardag när en matbloggare kom, och gäster utan bokning fick vänta eller avvisades. Bord samma dag och sällskap på fler än 12 personer bokas per telefon." },
        { q: "Finns det något för vegetarianer?", a: "Ja: menyn har en vegetarisk och vegansk tallrik och en vegansk version av hemgjord makaronia." },
        { q: "Var ligger Taverna Napa?", a: "På Demokratias 15, i ett gammalt stenhus vid den norra infarten till centrum i Ayia Napa." },
      ],
    },
    "vassos-psarolimano": {
      kicker: "Fisktaverna vid hamnen sedan 1962",
      seoTitle: "Vassos Psarolimano, Ayia Napa: fisktaverna sedan 1962",
      desc: "Vassos Psarolimano: fisktaverna vid hamnen i Ayia Napa sedan 1962. Välj fisk i disken, pris efter vikt; sushi och hummer. Öppet året runt.",
      lead: "Fisktavernan vid fiskehamnen i Ayia Napa, på plats sedan 1962. Du väljer fisk i disken, den vägs och tillagas som du vill, och från borden ser du ut över båtarna. Den har öppet året runt.",
      cuisine: "Fisk och skaldjur, cypriotiska rätter, sushi",
      season: "Året runt, från sen förmiddag till midnatt",
      body: [
        { h: "Från fiskarnas kafé till en stor hamntaverna", p: [
          "Psarolimano betyder ”fiskehamn” på grekiska, och där har tavernan legat sedan 1962, då en lokal fiskare vid namn Vassos öppnade den. En listning tillägger att den började som ett kafé för fiskare, där hans fru Zympoullou lagade deras fångst; bara den källan berättar historien.",
          "I dag är det ett stort ställe, med omkring 400 platser enligt samma listning, uteserveringar längs hamnen, en loungebar och kvällar med livemusik, som tavernan har egna avdelningar för på sitt Instagram.",
        ] },
        { h: "Så går beställningen till", p: [
          "Fisken ligger i en disk. Du väljer en, den vägs och debiteras efter vikt, och du säger hur du vill ha den tillagad. Enligt den grekiska versionen av Exodos-posten fångas fisken samma dag av lokala fiskare.",
          "Tavernans egna inlägg från hösten 2026 visar vad som kommer in: mullus, sackbrax, blåfenad tonfisk (som Exodos kallar husets specialitet), havsabborre serverad som carpaccio, ostron, musslor och små räkor. Det finns också sushi, som enligt tavernan själv alla pratar om, och hummer: en gäst lade upp en med en cocktail i november 2026.",
          "En sammanställning av fisktavernor på Cypern, publicerad av ett communitykonto i november 2026, satte Vassos först och nämnde färsk fisk, hummerpasta, sushi och tallrikar som ser modernare ut än på en vanlig taverna, med den klassiska utsikten över hamnen.",
        ] },
        { h: "Priser", p: [
          "Det finns ingen prislista på nätet. Eftersom fisken debiteras efter vikt beror notan på vad du väljer, så fråga vad din fisk kostar innan den hamnar på grillen.",
        ] },
        { h: "När du ska gå", p: [
          "Tavernan skriver på Instagram att den har öppet året runt, och listningar anger öppettider från kl. 11 till midnatt, så den passar också för en lång lunch vid vattnet. Vill du ha ett kvällsbord med utsikt över hamnen, boka i förväg: +357 23 721884.",
        ] },
      ],
      posts: {
        DdqkSnKjmTU: "Carpaccio på havsabborre från tavernans eget flöde.",
        DgXQ_LciAJh: "Hummer och en cocktail vid hamnen, från en gäst i november 2026.",
        DgHlBFjjUl4: "En sammanställning av fem fisktavernor på Cypern som börjar med Vassos (på ukrainska).",
        DdQbNCxDKce: "Morgon över fiskehamnen, sedd från tavernan.",
      },
      photosText: "Tavernan lägger upp carpaccio på havsabborre och morgnar över fiskehamnen; gäster bidrar med hummer vid vattnet och en sammanställning av fisktavernor på Cypern som börjar med Vassos.",
      faq: [
        { q: "Har Vassos Psarolimano öppet på vintern?", a: "Ja. Tavernan skriver på sitt Instagram att den har öppet året runt, och listningar anger öppettider från kl. 11 till midnatt." },
        { q: "Hur prissätts fisken på Vassos?", a: "Du väljer en fisk i disken, den vägs, debiteras efter vikt och tillagas som du vill. Fråga om priset innan den tillagas." },
        { q: "Serverar Vassos Psarolimano sushi?", a: "Ja. Förutom fisk och skaldjur serverar tavernan sushi, och det syns både i dess egna inlägg och i gästernas." },
        { q: "Var ligger Vassos Psarolimano?", a: "Vid fiskehamnen i Ayia Napa, på Archbishop Makarios III Street 51, med bord som vetter mot båtarna." },
      ],
    },
    "old-village-tavern": {
      kicker: "Mezetaverna med livemusik",
      seoTitle: "Old Village Tavern, Ayia Napa: meze och livemusik",
      desc: "Old Village Tavern på Nissi Avenue i Ayia Napa: meze i bystil, grekisk livemusik, dans och tallrikskrossning. Öppen sedan 2017.",
      lead: "Trots namnet är tavernan ung: den öppnade 2017 på Nissi Avenue, i utkanten av centrum. Den är inredd som en bytaverna, med stenvalv och bougainvillea, och på kvällarna blir det grekisk livemusik, dans och tallrikskrossning.",
      cuisine: "Cypriotisk meze, grytor och grill; vegetarisk meze",
      season: "Året runt (uppgift från 2023), från kl. 16 till midnatt",
      body: [
        { h: "En ny taverna i gammal stil", p: [
          "Old Village Tavern öppnade 2017. Enligt What's On Cyprus låg det under ungefär trettio år dessförinnan en kinesisk restaurang med samma ägare i byggnaden. Tavernans webbplats anger Chris och Nicholas som ägare och skriver att recepten kommer från far- och mormödrar i de ”röda byarna”, jordbruksbyarna i Famagustadistriktet som fått sitt namn efter den röda jorden.",
          "Tavernans eget Instagram har inte publicerat något sedan 2020, så bilderna på den här sidan kommer från gäster.",
        ] },
        { h: "Miljön", p: [
          "Den ligger där Nissi Avenue delar sig vid Ayias Mavris Street, en bit från den livligaste delen av centrum. En recensent från Cyprus Mail beskrev 2021 stenvalv, gamla vagnshjul och bougainvillea; en artikel från 2023 lägger till antikviteter inomhus och en rosa londonsk telefonkiosk. En gäst som kom i december 2023 skrev om takfläktar, massor av växter och en man som sjöng till gitarr.",
        ] },
        { h: "På bordet", p: [
          "Meze finns i tre varianter: kött, fisk (nio skaldjursrätter) och vegetarisk. Bland de enskilda rätterna nämner källorna kleftiko, stifado, afelia, moussaka och en vegetarisk moussaka, med galaktoboureko och baklava till efterrätt. För den som vill ha något annat finns Angus-biffar, hamburgare och hemgjorda pizzor.",
          "Priserna vi hittade är några år gamla. År 2021 betalade Cyprus Mail 18,90 € per person för meze och 15 € för en flaska vin. I december 2023 lade en gäst upp en tallrik med sex dippar, varmt pitabröd och inlagda grönsaker för 7,90 €, en stor moussaka för 15 € och hemgjord lemonad för 9 €.",
        ] },
        { h: "Musik, dans och tallrikar", p: [
          "Källorna är oense om schemat. En artikel från 2023 talar om livemusik varje kväll från kl. 18.30, med bouzouki och dragspel; CyprusAlive anger livemusik tisdagar, fredagar och lördagar och traditionell dans torsdagar och söndagar. Fråga när du bokar. Tallrikskrossningen är en del av showen: 2021 kostade en uppsättning med 12 tallrikar 15 €.",
          "Tavernans webbplats anger öppettider från kl. 16 till midnatt varje dag och har ett bokningsformulär; du kan också ringa +357 23 723950. Boka till danskvällarna.",
        ] },
      ],
      posts: {
        C1KreTssxqh: "En gästs utförliga recension med priser: dipptallrik, moussaka och hemgjord lemonad (december 2023).",
        DYT0CgCDENC: "Bilder från en gästs middag i maj 2026.",
        C2ac1ubt7rn: "Ett konto som listar ställen på Cypern lägger till tavernan, med bilder på maten (januari 2024).",
      },
      photosText: "Här finns bara gästers bilder, eftersom tavernans eget konto har varit tyst sedan 2020: en utförlig recension med dipptallrik, moussaka och hemgjord lemonad, en middag i maj 2026 och maten hos ett konto som listar ställen på Cypern.",
      faq: [
        { q: "Är det livemusik på Old Village Tavern varje kväll?", a: "Källorna skiljer sig åt: en artikel från 2023 säger varje kväll från kl. 18.30, CyprusAlive anger musik tisdagar, fredagar och lördagar och dans torsdagar och söndagar. Fråga när du bokar." },
        { q: "Vad kostar mezen på Old Village Tavern?", a: "Det senast publicerade priset är från 2021: 18,90 € per person, och vin för 15 € flaskan. Priserna har troligen gått upp sedan dess." },
        { q: "Passar Old Village Tavern för vegetarianer?", a: "Det finns vegetarisk meze och vegetarisk moussaka." },
        { q: "Har Old Village Tavern öppet på vintern?", a: "En artikel från 2023 säger att den har öppet året runt, och webbplatsen anger öppettider från kl. 16 till midnatt varje dag. Vi har inte kunnat bekräfta öppettiderna för vintern 2026, så ring innan du går dit." },
      ],
    },
  } as Record<S, RestaurantText>,
} satisfies FoodDict;
