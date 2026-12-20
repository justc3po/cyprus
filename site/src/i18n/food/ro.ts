// Restaurants section, Romanian. Same keys and signatures as en.ts.
import type { FoodDict, RestaurantText, S } from "./en";

export const foodRo = {
  nav: "Restaurante",
  crumb: "Restaurante în Ayia Napa",
  hub: {
    h1: "Restaurante în Ayia Napa",
    seoTitle: "Restaurante în Ayia Napa: taverne și pește lângă port",
    desc: "Restaurantele din Ayia Napa, unul câte unul: istorie, ce se comandă, când sunt deschise și fotografii de pe Instagramul lor și de la clienți.",
    lead: "Câte o pagină pentru fiecare restaurant: de când există, ce se comandă acolo, dacă e deschis iarna și fotografii de pe Instagramul restaurantului și de la clienții lui.",
    listH: "Restaurante",
    howH: "Cum sunt făcute aceste pagini",
    how: [
      "Nu am mâncat în aceste localuri în numele portalului și nu le dăm note. Fiecare pagină adună ce spune restaurantul despre sine, ce au publicat clienții și bloggerii culinari, precum și recenziile publicate, iar toate sursele sunt listate în josul paginii.",
      "Fotografiile rămân pe Instagram. Postările apar pe pagină doar când apeși „Arată fotografiile”; până atunci pagina nu încarcă nimic de pe Instagram.",
      "Multe localuri din Ayia Napa se închid pe timpul iernii. Notăm asta pe fiecare pagină, împreună cu data ultimei verificări.",
    ],
  },
  ui: {
    factsH: "Pe scurt",
    since: "Din anul",
    cuisine: "Bucătărie",
    season: "Deschis",
    address: "Adresă",
    map: "Deschide în Google Maps",
    website: "Site",
    checked: (d: S) => `Verificat pe ${d}. Programul se schimbă: uită-te pe Instagramul restaurantului înainte să mergi.`,
    photosH: (n: S) => `${n} pe Instagram`,
    own: "Postarea restaurantului",
    guest: "Postarea unui client",
    load: "Arată fotografiile",
    frame: (by: S) => `Postare pe Instagram de la @${by}`,
    faqH: (n: S) => `${n}: întrebări`,
    sourcesH: "Surse",
    sourcesNote: "Nu am mâncat noi aici. Pagina e alcătuită din sursele de mai jos, cu cuvintele noastre.",
    kind: { own: "Instagramul restaurantului", site: "site-ul restaurantului", instagram: "postarea unui client pe Instagram", review: "recenzie de restaurant", guide: "ghid de restaurante", listing: "fișă în catalog" } as Record<S, S>,
    moreH: "Alte restaurante din Ayia Napa",
    nearH: "Tot în Ayia Napa",
    weatherLink: (n: S) => `Vremea în ${n} pe luni`,
    rentLink: (n: S) => `Închirieri auto în ${n}`,
    allYear: "Deschis tot anul",
    seasonal: "Închis iarna",
  },
  /** HTML fragment added to the privacy page. */
  privacy: `<h2>Postări de pe Instagram</h2>
<p>Nimic nu se încarcă de pe Instagram până nu apeși „Arată fotografiile”. Abia atunci postările se încarcă de pe serverele Instagram, în cadre: Instagram (Meta Platforms) îți vede adresa IP și poate stoca cookie-uri în browserul tău, conform propriei politici de confidențialitate. Linkurile către Instagram deschid postarea pe site-ul Instagram.</p>`,
  r: {
    "taverna-napa": {
      kicker: "Tavernă cipriotă din 1976",
      seoTitle: "Taverna Napa, Ayia Napa: tavernă cipriotă din 1976",
      desc: "Taverna Napa din Ayia Napa: tavernă de familie într-o casă veche de piatră, din 1976. Meze, stifado și kleftiko; închisă iarna, revine în martie.",
      lead: "O tavernă de familie într-o casă veche de piatră de pe strada Demokratias, deschisă în 1976 și, după spusele familiei, prima tavernă din Ayia Napa. E un loc de seară, pentru cine lungi cipriote, și se închide pe timpul iernii.",
      cuisine: "Cipriotă: meze, tocănițe, grătare, pește",
      season: "Seara, din primăvară până toamna. Închisă iarna; se redeschide în martie 2027",
      body: [
        { h: "Cincizeci de ani pe strada Demokratias", p: [
          "Christos (Chris) Ashiotis a deschis taverna în 1976, când Ayia Napa era încă un sat de pescari. Familia o numește prima tavernă din oraș; afirmația îi aparține și nu am găsit nicio altă sursă care s-o confirme.",
          "Familia o conduce și azi. Pe Instagram postările sunt semnate „Assiotis Family”, site-ul scrie numele Ashiotis, iar bucătăria e condusă de mătușa Niki, care gătește multe feluri după rețete de familie. Taverna spune cu plăcere că oaspeții care au venit prima dată copii, cu părinții, se întorc acum cu propriii copii.",
        ] },
        { h: "Casa", p: [
          "Taverna ocupă o casă tradițională cipriotă la intrarea de nord în centru. Casa are în jur de o sută de ani: site-ul familiei o datează în 1918, în timp ce o fișă de pe Exodos și o postare din 2026 de pe Instagramul tavernei indică 1932.",
          "Zidurile de piatră, detaliile din lemn și dispunerea vechilor camere au fost păstrate, iar prin camere și prin curte stau vase de lut, de felul celor folosite cândva în orice bucătărie cipriotă.",
        ] },
        { h: "Ce să comanzi", p: [
          "Meniul merge de la aperitive și specialități cipriote la pește, grătare, salate, paste de casă și deserturi. Cel mai simplu început e meze: 18 feluri calde și reci, pentru două persoane sau mai multe. Un client care a postat meze cu carne în octombrie 2026 l-a ales exact pentru asta, ca să guste câte puțin din toate.",
          "Dacă vrei un singur fel, despre tocănițe scriu oamenii. O bloggeriță culinară venită în septembrie 2026 a comandat stifado și un grătar asortat și a remarcat în special stifado, cu carne care se desfăcea într-un sos gros; felul gătit în oală de lut pe care îl voia partenerul ei se terminase deja în seara aceea. Meniul mai are kleftiko din rasol de miel de 450 g, musaca și keftedes, iar postările tavernei arată koupepia (frunze de viță umplute cu orez și carne tocată) și ravioli cipriote cu halloumi ras deasupra.",
          "Din mare sunt doradă la grătar, caracatiță și calamari, iar salata casei vine cu pesmeți de roșcove și brânză anari. Vegetarienii au un platou vegetarian și vegan și o variantă vegană a pastelor makaronia de casă. Meniul online nu are prețuri.",
        ] },
        { h: "Rezervări și sezon", p: [
          "Rezervă din timp. Aceeași bloggeriță a ajuns pe la 20:00, într-o zi lucrătoare, fără rezervare: s-a așteptat pentru o masă, iar clienții veniți mai târziu fără rezervare au fost refuzați. Pentru o masă în aceeași zi sau pentru un grup de peste 12 persoane, taverna te roagă să suni: +357 23 721280. Găzduiește și evenimente private.",
          "Programul diferă de la o fișă la alta, dar toate descriu o tavernă de seară: deschide la 16:00 sau 17:00 și închide între 23:00 și 1:00, iar o fișă o dă închisă lunea. Sezonul 2026 s-a încheiat pe 15 noiembrie; site-ul spune că taverna revine în martie 2027.",
        ] },
      ],
      posts: {
        "DfHo-1PAdnD": "Taverna își arată casa: ziduri de piatră, detalii din lemn și camerele vechi.",
        DdoqwergCKe: "Stifado și grătar asortat, plus o notă despre așteptarea unei mese fără rezervare.",
        DecOapSDPzZ: "Meze cu carne pentru doi, postat în română de un client în octombrie 2026.",
        DfR8GKvDflE: "Koupepia: frunze de viță umplute cu orez și carne tocată.",
      },
      photosText: "Taverna își arată casa veche de piatră și koupepia, o bloggeriță culinară arată stifado și grătar asortat, iar un client meze cu carne pentru doi.",
      faq: [
        { q: "Taverna Napa e deschisă iarna?", a: "Nu. Sezonul 2026 s-a încheiat pe 15 noiembrie, iar site-ul tavernei spune că se redeschide în martie 2027." },
        { q: "Trebuie să rezerv la Taverna Napa?", a: "E bine s-o faci. În septembrie 2026 o bloggeriță culinară a găsit-o plină la 20:00, într-o zi lucrătoare, iar clienții fără rezervare au trebuit să aștepte sau au fost refuzați. Mesele pentru aceeași zi și grupurile de peste 12 persoane se rezervă telefonic." },
        { q: "Există ceva pentru vegetarieni?", a: "Da: meniul are un platou vegetarian și vegan și o variantă vegană a pastelor makaronia de casă." },
        { q: "Unde se află Taverna Napa?", a: "Pe Demokratias 15, într-o casă veche de piatră, la intrarea de nord în centrul orașului Ayia Napa." },
      ],
    },
    "vassos-psarolimano": {
      kicker: "Tavernă de pește în port din 1962",
      seoTitle: "Vassos Psarolimano, Ayia Napa: tavernă de pește din 1962",
      desc: "Vassos Psarolimano: tavernă de pește în portul din Ayia Napa din 1962. Alegi peștele la tejghea, plătești la greutate; sushi și homar. Deschisă tot anul.",
      lead: "Taverna de pește din portul pescăresc al orașului Ayia Napa, aflată acolo din 1962. Îți alegi peștele la tejghea, e cântărit și gătit cum ceri, iar mesele dau spre bărci. E deschisă tot anul.",
      cuisine: "Pește și fructe de mare, mâncăruri cipriote, sushi",
      season: "Tot anul, de la sfârșitul dimineții până la miezul nopții",
      body: [
        { h: "De la cafeneaua pescarilor la o tavernă mare în port", p: [
          "Psarolimano înseamnă în greacă „port pescăresc”, și acolo stă taverna din 1962, când a deschis-o un pescar local pe nume Vassos. O fișă adaugă că a început ca o cafenea pentru pescari, unde soția lui, Zympoullou, gătea ce prindeau ei; povestea apare doar în această sursă.",
          "Azi e un local mare: în jur de 400 de locuri, după aceeași fișă, mese afară de-a lungul portului, un lounge bar și seri cu muzică live, pe care taverna le ține în secțiuni separate pe Instagram.",
        ] },
        { h: "Cum se comandă", p: [
          "Peștele stă pe o tejghea. Alegi unul, e cântărit și se plătește la greutate, apoi spui cum vrei să fie gătit. Versiunea în greacă a fișei de pe Exodos spune că peștele e prins în aceeași zi de pescari locali.",
          "Postările tavernei din toamna lui 2026 arată ce intră în bucătărie: barbun, pagru, ton roșu (pe care Exodos îl numește specialitatea casei), lavrac servit ca carpaccio, stridii, scoici și creveți mici. Există și sushi, despre care taverna însăși spune că vorbește toată lumea, și homar: un client a postat unul, alături de un cocktail, în noiembrie 2026.",
          "O selecție de taverne de pește din Cipru, publicată în noiembrie 2026 de un cont comunitar, a pus Vassos pe primul loc și a remarcat peștele proaspăt, pastele cu homar, sushi-ul și farfuriile care arată mai modern decât într-o tavernă obișnuită, cu priveliștea clasică spre port.",
        ] },
        { h: "Prețuri", p: [
          "Nu există listă de prețuri online. Cum peștele se plătește la greutate, nota depinde de ce alegi, așa că întreabă prețul peștelui înainte să ajungă pe grătar.",
        ] },
        { h: "Când să mergi", p: [
          "Taverna spune pe Instagram că e deschisă tot anul, iar fișele dau program de la 11:00 la miezul nopții, așa că merge și pentru un prânz lung lângă apă. Pentru o masă seara cu vedere spre port, rezervă din timp: +357 23 721884.",
        ] },
      ],
      posts: {
        DdqkSnKjmTU: "Carpaccio de lavrac, din postările tavernei.",
        DgXQ_LciAJh: "Homar și un cocktail lângă port, de la un client, în noiembrie 2026.",
        DgHlBFjjUl4: "O selecție de cinci taverne de pește din Cipru care începe cu Vassos (în ucraineană).",
        DdQbNCxDKce: "Dimineață deasupra portului pescăresc, văzută din tavernă.",
      },
      photosText: "Taverna postează carpaccio de lavrac și dimineți deasupra portului pescăresc; clienții adaugă homar lângă apă și o selecție de taverne de pește din Cipru care începe cu Vassos.",
      faq: [
        { q: "Vassos Psarolimano e deschisă iarna?", a: "Da. Taverna spune pe Instagram că e deschisă tot anul, iar fișele dau program de la 11:00 la miezul nopții." },
        { q: "Cum se calculează prețul peștelui la Vassos?", a: "Alegi un pește la tejghea, e cântărit și se plătește la greutate, apoi e gătit cum ceri. Întreabă prețul înainte să fie gătit." },
        { q: "Vassos Psarolimano servește sushi?", a: "Da. Pe lângă pește și fructe de mare, taverna servește sushi, iar postările ei și ale clienților îl arată." },
        { q: "Unde se află Vassos Psarolimano?", a: "În portul pescăresc din Ayia Napa, pe strada Archbishop Makarios III nr. 51, cu mesele spre bărci." },
      ],
    },
    "old-village-tavern": {
      kicker: "Tavernă cu meze și muzică live",
      seoTitle: "Old Village Tavern, Ayia Napa: meze și muzică live",
      desc: "Old Village Tavern, pe Nissi Avenue în Ayia Napa: meze ca la sat, muzică grecească live, dansuri și spart de farfurii. Deschisă din 2017.",
      lead: "În ciuda numelui, taverna e tânără: s-a deschis în 2017 pe Nissi Avenue, la marginea centrului. E amenajată ca o tavernă de sat, cu arcade de piatră și bougainvillea, iar serile vin cu muzică grecească live, dansuri și spart de farfurii.",
      cuisine: "Meze cipriote, tocănițe și grătare; meze vegetarian",
      season: "Tot anul (după un articol din 2023), de la 16:00 la miezul nopții",
      body: [
        { h: "O tavernă nouă în stil vechi", p: [
          "Old Village Tavern s-a deschis în 2017. Potrivit What's On Cyprus, timp de vreo treizeci de ani înainte, în clădire a funcționat un restaurant chinezesc al aceluiași proprietar. Site-ul tavernei îi numește pe proprietari, Chris și Nicholas, și spune că rețetele vin de la bunicile din „satele roșii”, satele agricole din districtul Famagusta numite așa după pământul lor roșu.",
          "Instagramul tavernei nu a mai postat nimic din 2020, așa că fotografiile de pe această pagină sunt de la clienți.",
        ] },
        { h: "Locul", p: [
          "Se află acolo unde Nissi Avenue se bifurcă cu strada Ayias Mavris, departe de partea cea mai aglomerată a centrului. Un recenzent de la Cyprus Mail descria în 2021 arcade de piatră, roți vechi de căruță și bougainvillea; un articol din 2023 adaugă antichități înăuntru și o cabină telefonică londoneză roz. Un client venit în decembrie 2023 a scris despre ventilatoare de tavan, multe plante și un bărbat care cânta acompaniindu-se la chitară.",
        ] },
        { h: "Pe masă", p: [
          "Meze vine în trei variante: cu carne, cu pește (nouă feluri cu fructe de mare) și vegetarian. Dintre felurile separate, sursele pomenesc kleftiko, stifado, afelia, musaca și o musaca vegetariană, iar la desert galaktoboureko și baclava. Pentru cine vrea altceva există fripturi Angus, burgeri și pizza de casă.",
          "Prețurile găsite de noi au câțiva ani. În 2021, Cyprus Mail a plătit 18,90 € de persoană pentru meze și 15 € pentru o sticlă de vin. În decembrie 2023 un client a postat un platou cu șase sosuri, pita caldă și murături la 7,90 €, o musaca mare la 15 € și limonadă de casă la 9 €.",
        ] },
        { h: "Muzică, dansuri și farfurii", p: [
          "Sursele nu se înțeleg asupra programului. Un articol din 2023 vorbește de muzică live în fiecare seară de la 18:30, cu buzuki și acordeon; CyprusAlive indică muzică live marțea, vinerea și sâmbăta și dansuri tradiționale joia și duminica. Întreabă când rezervi. Spartul farfuriilor face parte din spectacol: în 2021 un set de 12 farfurii costa 15 €.",
          "Site-ul tavernei dă program zilnic de la 16:00 la miezul nopții și are un formular de rezervare; poți și să suni la +357 23 723950. Rezervă pentru serile cu dansuri.",
        ] },
      ],
      posts: {
        C1KreTssxqh: "Recenzia detaliată a unui client, cu prețuri: platou cu sosuri, musaca și limonadă de casă (decembrie 2023).",
        DYT0CgCDENC: "Fotografii de la cina unui client, în mai 2026.",
        C2ac1ubt7rn: "Un cont cu recomandări din Cipru adaugă taverna, cu fotografii cu mâncarea (ianuarie 2024).",
      },
      photosText: "Aici sunt doar fotografii ale clienților, pentru că pe contul tavernei nu s-a mai postat nimic din 2020: o recenzie detaliată cu platou cu sosuri, musaca și limonadă de casă, o cină din mai 2026 și mâncarea, pe un cont cu recomandări din Cipru.",
      faq: [
        { q: "La Old Village Tavern e muzică live în fiecare seară?", a: "Sursele diferă: un articol din 2023 spune că în fiecare seară de la 18:30, iar CyprusAlive indică muzică marțea, vinerea și sâmbăta și dansuri joia și duminica. Întreabă când rezervi." },
        { q: "Cât costă meze la Old Village Tavern?", a: "Ultimul preț publicat e din 2021: 18,90 € de persoană, iar vinul 15 € sticla. Probabil prețurile au crescut de atunci." },
        { q: "Old Village Tavern e potrivită pentru vegetarieni?", a: "Există un meze vegetarian și o musaca vegetariană." },
        { q: "Old Village Tavern e deschisă iarna?", a: "Un articol din 2023 spune că e deschisă tot anul, iar site-ul ei dă program zilnic de la 16:00 la miezul nopții. Nu am putut confirma programul pentru iarna 2026, așa că sună înainte." },
      ],
    },
  } as Record<S, RestaurantText>,
} satisfies FoodDict;
