// Texts of the "About" page (/about/): who makes the site, where the facts come from, how it pays for itself and how
// to report a mistake. One entry per language; the page is published only when every language has one (complete
// hreflang). Facts only: no invented team, no claims we can't back. French uses U+202F before : ; ? ! as elsewhere.
import type { Lang } from "./index";

export interface AboutDict {
  /** Footer link */
  nav: string;
  /** H1 */
  title: string;
  /** <title>, at most 60 characters */
  seoTitle: string;
  /** Meta description, at most 155 characters */
  desc: string;
  lead: string;
  /** "Who we are": the people behind the site and how they work, in the owners' own words (Dec 2026) */
  whoH: string;
  who: string[];
  dataH: string;
  data: string[];
  notH: string;
  no: string[];
  moneyH: string;
  money: string[];
  fixH: string;
  fix: string;
  /** Link to the GitHub issues page */
  fixLink: string;
}

export const ABOUT_TEXT: Partial<Record<Lang, AboutDict>> = {
  en: {
    nav: "About",
    title: "About locals.cy",
    seoTitle: "About locals.cy: who makes the Cyprus guide",
    desc: "Who makes locals.cy, where its figures and facts come from, how the site pays for itself and how to report a mistake.",
    lead: "locals.cy is a guide to Cyprus made by enthusiasts who live on the island. We gather everything for a trip or a holiday in one place, in ten languages, so it is easy to plan and to find something you will love.",
    whoH: "Who we are",
    who: [
      "We are enthusiasts who live in Cyprus. Good information about the island is scattered across many websites, groups and accounts, so we decided to put together the guide we would want ourselves: one place where everything is easy to find.",
      "Here you can plan a trip or a holiday from start to finish: the weather for any place and month, car rental, restaurants, beaches, hikes, places to visit, spas and hotel day passes.",
      "We look at what real people living in Cyprus say about places: their posts, photos and impressions. We attach them to the pages of those places, so you see each place through the eyes of the people who go there. On top of that, we live in Cyprus ourselves and add what we know.",
    ],
    dataH: "Where the facts come from",
    data: [
      "Weather figures are computed from Open-Meteo data and calibrated with records from weather stations in Cyprus; the method page explains how.",
      "Facts about restaurants, rental companies, hotels and places come from the businesses themselves, official sources such as the Cyprus Tourism Organisation and the Department of Antiquities, OpenStreetMap and Wikipedia. Each page lists its sources.",
      "Car rental prices and counts come from the Localrent catalogue; hotel day-pass prices were given to us by the hotels by phone, and a few come from the hotels' websites.",
    ],
    notH: "What we don't do",
    no: [
      "We don't publish ratings or reviews of our own. Instagram posts on our pages belong to their authors and load only when you ask for them.",
      "The site shows no ads. We count visits with Cloudflare Web Analytics, which works without cookies. Google Analytics, which does use cookies, turns on only if you accept it.",
    ],
    moneyH: "How the site pays for itself",
    money: ["The car rental search on the site is run by Localrent. When you book a car through it, Localrent may pay locals.cy a commission."],
    fixH: "Spotted a mistake?",
    fix: "Prices, opening hours and closures change. If something on the site is wrong or out of date, tell us on GitHub so we can fix it; what changed and when is listed on the site updates page.",
    fixLink: "Report a mistake on GitHub",
  },
  ru: {
    nav: "О сайте",
    title: "О сайте locals.cy",
    seoTitle: "О сайте locals.cy: кто делает гид по Кипру",
    desc: "Кто делает locals.cy, откуда берутся цифры и факты, на что живёт сайт и как сообщить об ошибке.",
    lead: "locals.cy — гид по Кипру, который делают энтузиасты, живущие на острове. Мы собрали всё для поездки и отдыха в одном месте, на десяти языках: здесь легко спланировать путешествие и найти что-то по душе.",
    whoH: "Кто мы",
    who: [
      "Мы — энтузиасты, которые живут на Кипре. Хорошая информация об острове разбросана по множеству сайтов, групп и аккаунтов, и мы решили собрать гид, какой хотели бы сами: одно место, где всё легко найти.",
      "Здесь можно спланировать поездку или отдых от начала до конца: погода для любого места и месяца, аренда машины, рестораны, пляжи, тропы, места, которые стоит посмотреть, спа и дневные пропуска в отели.",
      "Мы изучаем, что пишут о местах реальные люди, живущие на Кипре: их посты, фото и впечатления. Мы прикрепляем их к страницам этих мест, чтобы вы видели каждое место глазами тех, кто туда ходит. Плюс мы сами живём на Кипре и добавляем то, что знаем.",
    ],
    dataH: "Откуда факты",
    data: [
      "Погодные цифры рассчитаны по данным Open-Meteo и откалиброваны по записям метеостанций Кипра; как именно, рассказано на странице о методике.",
      "Факты о ресторанах, прокатах, отелях и местах берутся у самих заведений, из официальных источников, таких как Кипрская организация по туризму и Департамент древностей, из OpenStreetMap и Википедии. На каждой странице указаны её источники.",
      "Цены и количество машин в аренду взяты из каталога Localrent; цены дневных пропусков отели назвали нам по телефону, а несколько взяты с сайтов отелей.",
    ],
    notH: "Чего мы не делаем",
    no: [
      "Мы не публикуем собственных оценок и отзывов. Посты из Instagram на наших страницах принадлежат их авторам и загружаются, только когда вы об этом попросите.",
      "Сайт не показывает рекламу. Посещения считает Cloudflare Web Analytics, без cookie. Google Analytics использует cookie и включается, только если вы согласитесь.",
    ],
    moneyH: "На что живёт сайт",
    money: ["Поиск машин в аренду на сайте работает на Localrent. Если вы бронируете машину через него, Localrent может платить locals.cy комиссию."],
    fixH: "Нашли ошибку?",
    fix: "Цены, часы работы и закрытия меняются. Если что-то на сайте неверно или устарело, напишите нам на GitHub, чтобы мы это исправили; что и когда менялось, видно на странице обновлений сайта.",
    fixLink: "Сообщить об ошибке на GitHub",
  },
  el: {
    nav: "Σχετικά",
    title: "Σχετικά με το locals.cy",
    seoTitle: "Σχετικά με το locals.cy: ποιος φτιάχνει τον οδηγό",
    desc: "Ποιος φτιάχνει το locals.cy, από πού προέρχονται τα στοιχεία, πώς χρηματοδοτείται ο ιστότοπος και πώς να αναφέρετε ένα λάθος.",
    lead: "Το locals.cy είναι ένας οδηγός για την Κύπρο που φτιάχνουν λάτρεις του νησιού οι οποίοι ζουν εδώ. Συγκεντρώσαμε σε ένα μέρος, σε δέκα γλώσσες, ό,τι χρειάζεται για ένα ταξίδι ή για διακοπές, ώστε να είναι εύκολο να τα οργανώσετε και να βρείτε κάτι που σας ταιριάζει.",
    whoH: "Ποιοι είμαστε",
    who: [
      "Είμαστε λάτρεις της Κύπρου που ζούμε στο νησί. Οι καλές πληροφορίες για την Κύπρο είναι σκορπισμένες σε πολλούς ιστότοπους, ομάδες και λογαριασμούς, γι' αυτό αποφασίσαμε να φτιάξουμε τον οδηγό που θα θέλαμε κι εμείς: ένα μέρος όπου όλα βρίσκονται εύκολα.",
      "Εδώ μπορείτε να οργανώσετε ένα ταξίδι ή διακοπές από την αρχή ως το τέλος: καιρός για κάθε μέρος και μήνα, ενοικίαση αυτοκινήτου, εστιατόρια, παραλίες, μονοπάτια, αξιοθέατα, σπα και ημερήσια πάσα ξενοδοχείων.",
      "Μελετάμε τι λένε για τα μέρη πραγματικοί άνθρωποι που ζουν στην Κύπρο: τις αναρτήσεις, τις φωτογραφίες και τις εντυπώσεις τους. Τις προσθέτουμε στις σελίδες αυτών των μερών, ώστε να βλέπετε κάθε μέρος με τα μάτια όσων πηγαίνουν εκεί. Επιπλέον, ζούμε κι εμείς στην Κύπρο και προσθέτουμε όσα ξέρουμε.",
    ],
    dataH: "Από πού προέρχονται τα στοιχεία",
    data: [
      "Τα στοιχεία του καιρού υπολογίζονται από δεδομένα του Open-Meteo και βαθμονομούνται με καταγραφές μετεωρολογικών σταθμών της Κύπρου· η σελίδα της μεθοδολογίας εξηγεί πώς.",
      "Τα στοιχεία για εστιατόρια, εταιρείες ενοικίασης, ξενοδοχεία και μέρη προέρχονται από τις ίδιες τις επιχειρήσεις, από επίσημες πηγές όπως ο Κυπριακός Οργανισμός Τουρισμού και το Τμήμα Αρχαιοτήτων, από το OpenStreetMap και τη Wikipedia. Κάθε σελίδα αναφέρει τις πηγές της.",
      "Οι τιμές και ο αριθμός των αυτοκινήτων προς ενοικίαση προέρχονται από τον κατάλογο της Localrent· τις τιμές των ημερήσιων πάσων μάς τις έδωσαν τα ξενοδοχεία τηλεφωνικά, και λίγες είναι από τους ιστότοπους των ξενοδοχείων.",
    ],
    notH: "Τι δεν κάνουμε",
    no: [
      "Δεν δημοσιεύουμε δικές μας βαθμολογίες ή κριτικές. Οι αναρτήσεις του Instagram στις σελίδες μας ανήκουν στους δημιουργούς τους και φορτώνουν μόνο όταν το ζητήσετε.",
      "Ο ιστότοπος δεν προβάλλει διαφημίσεις. Τις επισκέψεις μετρά το Cloudflare Web Analytics, χωρίς cookies. Το Google Analytics, που χρησιμοποιεί cookies, ενεργοποιείται μόνο αν το δεχτείτε.",
    ],
    moneyH: "Πώς χρηματοδοτείται ο ιστότοπος",
    money: ["Η αναζήτηση ενοικίασης αυτοκινήτων στον ιστότοπο λειτουργεί μέσω της Localrent. Όταν κλείνετε αυτοκίνητο μέσω αυτής, η Localrent μπορεί να καταβάλει προμήθεια στο locals.cy."],
    fixH: "Βρήκατε λάθος;",
    fix: "Οι τιμές, τα ωράρια και τα κλεισίματα αλλάζουν. Αν κάτι στον ιστότοπο είναι λάθος ή παλιό, πείτε μας στο GitHub για να το διορθώσουμε· τι άλλαξε και πότε φαίνεται στη σελίδα με τις ενημερώσεις του ιστότοπου.",
    fixLink: "Αναφορά λάθους στο GitHub",
  },
  he: {
    nav: "אודות",
    title: "אודות locals.cy",
    seoTitle: "אודות locals.cy: מי עומד מאחורי המדריך לקפריסין",
    desc: "מי עומד מאחורי locals.cy, מאיפה מגיעים הנתונים והעובדות, איך האתר מתממן ואיך מדווחים על טעות.",
    lead: "locals.cy הוא מדריך לקפריסין שיוצרים חובבים שגרים באי. ריכזנו במקום אחד, בעשר שפות, את כל מה שצריך לטיול או לחופשה, כדי שיהיה קל לתכנן ולמצוא משהו שמתאים לכם.",
    whoH: "מי אנחנו",
    who: [
      "אנחנו חובבים שגרים בקפריסין. מידע טוב על האי מפוזר בהרבה אתרים, קבוצות וחשבונות, ולכן החלטנו לבנות את המדריך שהיינו רוצים בעצמנו: מקום אחד שבו קל למצוא הכול.",
      "כאן אפשר לתכנן טיול או חופשה מההתחלה ועד הסוף: מזג אוויר לכל מקום ולכל חודש, השכרת רכב, מסעדות, חופים, מסלולי הליכה, מקומות שכדאי לראות, ספא וכרטיסים יומיים למלונות.",
      "אנחנו בודקים מה אנשים אמיתיים שגרים בקפריסין מספרים על מקומות: הפוסטים, התמונות והרשמים שלהם. אנחנו מצרפים אותם לעמודים של המקומות האלה, כדי שתראו כל מקום דרך העיניים של מי שהולך אליו. ובנוסף, גם אנחנו גרים בקפריסין ומוסיפים את מה שאנחנו יודעים.",
    ],
    dataH: "מאיפה מגיעות העובדות",
    data: [
      "נתוני מזג האוויר מחושבים מנתוני Open-Meteo ומכוילים לפי רישומי תחנות מטאורולוגיות בקפריסין; עמוד השיטה מסביר איך.",
      "העובדות על מסעדות, חברות השכרה, מלונות ומקומות מגיעות מהעסקים עצמם, ממקורות רשמיים כמו ארגון התיירות של קפריסין ומחלקת העתיקות, מ־OpenStreetMap ומוויקיפדיה. בכל עמוד מפורטים המקורות שלו.",
      "המחירים ומספר המכוניות להשכרה מגיעים מהקטלוג של Localrent; את מחירי הכרטיסים היומיים מסרו לנו המלונות בטלפון, ומעטים מהם לקוחים מאתרי המלונות.",
    ],
    notH: "מה אנחנו לא עושים",
    no: [
      "אנחנו לא מפרסמים דירוגים או ביקורות משלנו. הפוסטים מאינסטגרם בעמודים שלנו שייכים ליוצריהם ונטענים רק כשמבקשים אותם.",
      "אין באתר פרסומות. את הביקורים סופר Cloudflare Web Analytics, בלי עוגיות. Google Analytics, שכן משתמש בעוגיות, מופעל רק אם תאשרו.",
    ],
    moneyH: "איך האתר מתממן",
    money: ["חיפוש השכרת הרכב באתר מופעל על ידי Localrent. כשמזמינים דרכו רכב, Localrent עשויה לשלם ל־locals.cy עמלה."],
    fixH: "מצאתם טעות?",
    fix: "מחירים, שעות פתיחה וסגירות משתנים. אם משהו באתר שגוי או לא מעודכן, ספרו לנו ב־GitHub כדי שנוכל לתקן; מה השתנה ומתי מופיע בעמוד העדכונים של האתר.",
    fixLink: "דיווח על טעות ב־GitHub",
  },
  pl: {
    nav: "O serwisie",
    title: "O serwisie locals.cy",
    seoTitle: "O serwisie locals.cy: kto tworzy przewodnik po Cyprze",
    desc: "Kto tworzy locals.cy, skąd pochodzą liczby i fakty, z czego utrzymuje się serwis i jak zgłosić błąd.",
    lead: "locals.cy to przewodnik po Cyprze tworzony przez pasjonatów, którzy mieszkają na wyspie. Zebraliśmy w jednym miejscu, w dziesięciu językach, wszystko, czego potrzeba na wyjazd lub urlop, żeby łatwo było go zaplanować i znaleźć coś dla siebie.",
    whoH: "Kim jesteśmy",
    who: [
      "Jesteśmy pasjonatami, którzy mieszkają na Cyprze. Dobre informacje o wyspie są rozproszone po wielu stronach, grupach i kontach, więc postanowiliśmy stworzyć przewodnik, jakiego sami byśmy chcieli: jedno miejsce, w którym łatwo wszystko znaleźć.",
      "Tutaj zaplanujesz wyjazd lub urlop od początku do końca: pogoda dla każdego miejsca i miesiąca, wynajem samochodu, restauracje, plaże, szlaki, miejsca warte zobaczenia, spa i karnety dzienne w hotelach.",
      "Sprawdzamy, co o miejscach mówią prawdziwi ludzie mieszkający na Cyprze: ich posty, zdjęcia i wrażenia. Dołączamy je do stron tych miejsc, żeby każde z nich można było zobaczyć oczami tych, którzy tam bywają. Do tego sami mieszkamy na Cyprze i dodajemy to, co wiemy.",
    ],
    dataH: "Skąd pochodzą fakty",
    data: [
      "Dane pogodowe są obliczane na podstawie danych Open-Meteo i kalibrowane według pomiarów cypryjskich stacji meteorologicznych; jak dokładnie, wyjaśnia strona o metodzie.",
      "Fakty o restauracjach, wypożyczalniach, hotelach i miejscach pochodzą od samych firm, ze źródeł oficjalnych, takich jak Cypryjska Organizacja Turystyczna i Departament Starożytności, z OpenStreetMap i z Wikipedii. Każda strona podaje swoje źródła.",
      "Ceny i liczba samochodów do wynajęcia pochodzą z katalogu Localrent; ceny karnetów dziennych podały nam hotele przez telefon, a kilka pochodzi ze stron hoteli.",
    ],
    notH: "Czego nie robimy",
    no: [
      "Nie publikujemy własnych ocen ani recenzji. Posty z Instagrama na naszych stronach należą do ich autorów i ładują się dopiero wtedy, gdy o to poprosisz.",
      "Serwis nie wyświetla reklam. Odwiedziny liczy Cloudflare Web Analytics, bez plików cookie. Google Analytics, który ich używa, włącza się tylko za Twoją zgodą.",
    ],
    moneyH: "Z czego utrzymuje się serwis",
    money: ["Wyszukiwarkę wynajmu samochodów w serwisie prowadzi Localrent. Gdy rezerwujesz przez nią samochód, Localrent może wypłacić locals.cy prowizję."],
    fixH: "Widzisz błąd?",
    fix: "Ceny, godziny otwarcia i zamknięcia się zmieniają. Jeśli coś w serwisie jest błędne lub nieaktualne, napisz do nas na GitHubie, żebyśmy mogli to poprawić; co i kiedy się zmieniło, widać na stronie aktualizacji serwisu.",
    fixLink: "Zgłoś błąd na GitHubie",
  },
  de: {
    nav: "Über uns",
    title: "Über locals.cy",
    seoTitle: "Über locals.cy: wer den Zypern-Reiseführer macht",
    desc: "Wer locals.cy macht, woher Zahlen und Fakten stammen, wie sich die Seite finanziert und wie man einen Fehler meldet.",
    lead: "locals.cy ist ein Reiseführer für Zypern, gemacht von Enthusiasten, die auf der Insel leben. Wir haben alles für eine Reise oder einen Urlaub an einem Ort gesammelt, in zehn Sprachen, damit sich alles leicht planen lässt und jeder etwas nach seinem Geschmack findet.",
    whoH: "Wer wir sind",
    who: [
      "Wir sind Enthusiasten, die auf Zypern leben. Gute Informationen über die Insel sind auf viele Websites, Gruppen und Accounts verstreut. Deshalb haben wir den Reiseführer zusammengestellt, den wir uns selbst wünschen: einen Ort, an dem alles leicht zu finden ist.",
      "Hier lässt sich eine Reise oder ein Urlaub von Anfang bis Ende planen: Wetter für jeden Ort und Monat, Mietwagen, Restaurants, Strände, Wanderwege, Sehenswertes, Spas und Day Passes für Hotels.",
      "Wir sehen uns an, was echte Menschen, die auf Zypern leben, über Orte erzählen: ihre Posts, Fotos und Eindrücke. Wir verknüpfen sie mit den Seiten dieser Orte, damit man jeden Ort mit den Augen derer sieht, die dort hingehen. Dazu kommt, was wir selbst wissen, denn auch wir leben auf Zypern.",
    ],
    dataH: "Woher die Fakten stammen",
    data: [
      "Die Wetterwerte werden aus Daten von Open-Meteo berechnet und mit Aufzeichnungen zyprischer Wetterstationen kalibriert; wie genau, erklärt die Seite zur Methode.",
      "Fakten zu Restaurants, Verleihern, Hotels und Orten stammen von den Betrieben selbst, aus offiziellen Quellen wie der Zyprischen Tourismusorganisation und dem Department of Antiquities, aus OpenStreetMap und Wikipedia. Jede Seite nennt ihre Quellen.",
      "Preise und Zahl der Mietwagen stammen aus dem Katalog von Localrent; die Preise der Day Passes haben uns die Hotels am Telefon genannt, einige stammen von den Websites der Hotels.",
    ],
    notH: "Was wir nicht tun",
    no: [
      "Wir veröffentlichen keine eigenen Bewertungen oder Rezensionen. Instagram-Beiträge auf unseren Seiten gehören ihren Urhebern und werden erst geladen, wenn man sie anfordert.",
      "Die Seite zeigt keine Werbung. Besuche zählt Cloudflare Web Analytics, ohne Cookies. Google Analytics verwendet Cookies und wird nur nach Zustimmung eingeschaltet.",
    ],
    moneyH: "Wie sich die Seite finanziert",
    money: ["Die Mietwagensuche auf der Seite wird von Localrent betrieben. Wird darüber ein Auto gebucht, kann Localrent locals.cy eine Provision zahlen."],
    fixH: "Einen Fehler entdeckt?",
    fix: "Preise, Öffnungszeiten und Schließungen ändern sich. Ist etwas auf der Seite falsch oder veraltet, bitte auf GitHub melden, damit wir es korrigieren können; was sich wann geändert hat, steht auf der Seite mit den Neuerungen.",
    fixLink: "Fehler auf GitHub melden",
  },
  sv: {
    nav: "Om sajten",
    title: "Om locals.cy",
    seoTitle: "Om locals.cy: vem som gör guiden till Cypern",
    desc: "Vem som gör locals.cy, var siffror och fakta kommer ifrån, hur sajten finansieras och hur du rapporterar ett fel.",
    lead: "locals.cy är en guide till Cypern som görs av entusiaster som bor på ön. Vi har samlat allt för en resa eller en semester på ett ställe, på tio språk, så att det är lätt att planera och hitta något som passar dig.",
    whoH: "Vilka vi är",
    who: [
      "Vi är entusiaster som bor på Cypern. Bra information om ön är utspridd över många webbplatser, grupper och konton, så vi bestämde oss för att göra den guide vi själva skulle vilja ha: ett ställe där allt är lätt att hitta.",
      "Här kan du planera en resa eller semester från början till slut: väder för varje plats och månad, hyrbil, restauranger, stränder, vandringsleder, sevärdheter, spa och dagspass på hotell.",
      "Vi tittar på vad riktiga människor som bor på Cypern säger om platser: deras inlägg, bilder och intryck. Vi kopplar dem till sidorna om platserna, så att du ser varje plats med ögonen hos dem som går dit. Dessutom bor vi själva på Cypern och lägger till det vi vet.",
    ],
    dataH: "Var fakta kommer ifrån",
    data: [
      "Vädersiffrorna räknas fram ur data från Open-Meteo och kalibreras mot mätningar från väderstationer på Cypern; metodsidan förklarar hur.",
      "Fakta om restauranger, uthyrare, hotell och platser kommer från företagen själva, från officiella källor som Cyperns turistorganisation och antikvitetsavdelningen, från OpenStreetMap och Wikipedia. Varje sida anger sina källor.",
      "Priser och antal hyrbilar kommer från Localrents katalog; priserna på dagspass fick vi av hotellen per telefon, och några kommer från hotellens webbplatser.",
    ],
    notH: "Vad vi inte gör",
    no: [
      "Vi publicerar inga egna betyg eller recensioner. Instagraminläggen på våra sidor tillhör sina upphovspersoner och laddas först när du ber om dem.",
      "Sajten visar inga annonser. Besöken räknas av Cloudflare Web Analytics, utan kakor. Google Analytics, som använder kakor, slås på bara om du godkänner det.",
    ],
    moneyH: "Hur sajten finansieras",
    money: ["Biluthyrningssökningen på sajten drivs av Localrent. När du bokar en bil där kan Localrent betala provision till locals.cy."],
    fixH: "Hittat ett fel?",
    fix: "Priser, öppettider och stängningar ändras. Om något på sajten är fel eller inaktuellt, säg till på GitHub så att vi kan rätta det; vad som ändrats och när står på sidan med uppdateringar.",
    fixLink: "Rapportera ett fel på GitHub",
  },
  ro: {
    nav: "Despre",
    title: "Despre locals.cy",
    seoTitle: "Despre locals.cy: cine face ghidul Ciprului",
    desc: "Cine face locals.cy, de unde vin cifrele și informațiile, din ce se întreține site-ul și cum semnalezi o greșeală.",
    lead: "locals.cy este un ghid al Ciprului făcut de entuziaști care locuiesc pe insulă. Am adunat într-un singur loc, în zece limbi, tot ce trebuie pentru o călătorie sau o vacanță, ca să fie ușor să o plănuiești și să găsești ceva pe gustul tău.",
    whoH: "Cine suntem",
    who: [
      "Suntem entuziaști care locuiesc în Cipru. Informațiile bune despre insulă sunt împrăștiate pe multe site-uri, grupuri și conturi, așa că am decis să facem ghidul pe care l-am vrea noi înșine: un singur loc unde totul se găsește ușor.",
      "Aici poți plănui o călătorie sau o vacanță de la început până la sfârșit: vremea pentru fiecare loc și lună, închirieri de mașini, restaurante, plaje, trasee, locuri de văzut, spa-uri și day pass la hoteluri.",
      "Urmărim ce spun despre locuri oameni reali care trăiesc în Cipru: postările, fotografiile și impresiile lor. Le atașăm paginilor acelor locuri, ca să vezi fiecare loc prin ochii celor care merg acolo. În plus, locuim și noi în Cipru și adăugăm ce știm.",
    ],
    dataH: "De unde vin informațiile",
    data: [
      "Cifrele meteo sunt calculate din datele Open-Meteo și calibrate după înregistrările stațiilor meteo din Cipru; pagina despre metodă explică cum.",
      "Informațiile despre restaurante, firme de închirieri, hoteluri și locuri vin de la firmele înseși, din surse oficiale precum Organizația de Turism a Ciprului și Departamentul de Antichități, din OpenStreetMap și din Wikipedia. Fiecare pagină își indică sursele.",
      "Prețurile și numărul mașinilor de închiriat vin din catalogul Localrent; prețurile pentru day pass ni le-au spus hotelurile la telefon, iar câteva sunt de pe site-urile hotelurilor.",
    ],
    notH: "Ce nu facem",
    no: [
      "Nu publicăm note sau recenzii proprii. Postările de pe Instagram de pe paginile noastre aparțin autorilor lor și se încarcă doar când le ceri.",
      "Site-ul nu afișează reclame. Vizitele sunt numărate de Cloudflare Web Analytics, fără cookie-uri. Google Analytics, care folosește cookie-uri, pornește doar dacă îl accepți.",
    ],
    moneyH: "Din ce se întreține site-ul",
    money: ["Căutarea de mașini de închiriat de pe site este oferită de Localrent. Când rezervi o mașină prin ea, Localrent poate plăti un comision către locals.cy."],
    fixH: "Ai găsit o greșeală?",
    fix: "Prețurile, programul și închiderile se schimbă. Dacă ceva de pe site e greșit sau învechit, spune-ne pe GitHub ca să-l putem corecta; ce s-a schimbat și când găsești pe pagina de noutăți a site-ului.",
    fixLink: "Semnalează o greșeală pe GitHub",
  },
  fr: {
    nav: "À propos",
    title: "À propos de locals.cy",
    seoTitle: "À propos de locals.cy\u202f: qui fait ce guide de Chypre",
    desc: "Qui fait locals.cy, d'où viennent les chiffres et les faits, comment le site se finance et comment signaler une erreur.",
    lead: "locals.cy est un guide de Chypre fait par des passionnés qui vivent sur l'île. Nous avons réuni en un seul endroit, en dix langues, tout ce qu'il faut pour un voyage ou des vacances, pour qu'il soit facile de les préparer et de trouver ce qui vous plaît.",
    whoH: "Qui sommes-nous\u202f?",
    who: [
      "Nous sommes des passionnés qui vivent à Chypre. Les bonnes informations sur l'île sont dispersées sur de nombreux sites, groupes et comptes\u202f; nous avons donc décidé de faire le guide que nous aimerions avoir nous-mêmes\u202f: un seul endroit où tout se trouve facilement.",
      "Ici, vous pouvez préparer un voyage ou des vacances du début à la fin\u202f: la météo de chaque lieu et de chaque mois, la location de voitures, les restaurants, les plages, les randonnées, les lieux à voir, les spas et les day pass d'hôtel.",
      "Nous regardons ce que de vraies personnes vivant à Chypre disent des lieux\u202f: leurs publications, leurs photos et leurs impressions. Nous les joignons aux pages de ces lieux, pour que vous voyiez chaque lieu avec les yeux de ceux qui y vont. Et comme nous vivons nous aussi à Chypre, nous y ajoutons ce que nous savons.",
    ],
    dataH: "D'où viennent les faits",
    data: [
      "Les chiffres météo sont calculés à partir des données d'Open-Meteo et calibrés sur les relevés des stations météo de Chypre\u202f; la page sur la méthode explique comment.",
      "Les faits sur les restaurants, les loueurs, les hôtels et les lieux viennent des établissements eux-mêmes, de sources officielles comme l'Office du tourisme de Chypre et le Département des antiquités, d'OpenStreetMap et de Wikipédia. Chaque page cite ses sources.",
      "Les prix et le nombre de voitures de location viennent du catalogue de Localrent\u202f; les prix des day pass nous ont été donnés par les hôtels au téléphone, et quelques-uns viennent des sites des hôtels.",
    ],
    notH: "Ce que nous ne faisons pas",
    no: [
      "Nous ne publions ni notes ni avis de notre part. Les publications Instagram de nos pages appartiennent à leurs auteurs et ne se chargent que si vous le demandez.",
      "Le site n'affiche pas de publicité. Les visites sont comptées par Cloudflare Web Analytics, sans cookies. Google Analytics, qui en utilise, ne s'active que si vous l'acceptez.",
    ],
    moneyH: "Comment le site se finance",
    money: ["La recherche de voitures de location du site est fournie par Localrent. Si vous réservez une voiture par ce biais, Localrent peut verser une commission à locals.cy."],
    fixH: "Vous avez repéré une erreur\u202f?",
    fix: "Les prix, les horaires et les fermetures changent. Si quelque chose sur le site est faux ou dépassé, signalez-le-nous sur GitHub pour que nous puissions le corriger\u202f; ce qui a changé et quand figure sur la page des nouveautés du site.",
    fixLink: "Signaler une erreur sur GitHub",
  },
  hu: {
    nav: "Rólunk",
    title: "A locals.cy-ról",
    seoTitle: "A locals.cy-ról: ki készíti a ciprusi útikalauzt",
    desc: "Ki készíti a locals.cy-t, honnan származnak a számok és a tények, miből tartja fenn magát az oldal, és hogyan lehet hibát jelezni.",
    lead: "A locals.cy egy ciprusi útikalauz, amelyet a szigeten élő rajongók készítenek. Egy helyre gyűjtöttünk, tíz nyelven, mindent, ami egy utazáshoz vagy nyaraláshoz kell, hogy könnyű legyen megtervezni, és mindenki találjon kedvére valót.",
    whoH: "Kik vagyunk",
    who: [
      "Ciprus rajongói vagyunk, és a szigeten élünk. A jó információk a szigetről sok weboldalon, csoportban és fiókban szétszórva találhatók, ezért úgy döntöttünk, elkészítjük azt az útikalauzt, amilyet mi magunk is szeretnénk: egy helyet, ahol mindent könnyű megtalálni.",
      "Itt elejétől a végéig megtervezheti az utazást vagy a nyaralást: időjárás minden helyre és hónapra, autóbérlés, éttermek, strandok, túraútvonalak, látnivalók, wellness és szállodai napijegyek.",
      "Megnézzük, mit mondanak a helyekről a Cipruson élő valódi emberek: a bejegyzéseiket, fotóikat és benyomásaikat. Ezeket a helyek oldalaihoz csatoljuk, hogy minden helyet azok szemével lásson, akik oda járnak. Ráadásul mi magunk is Cipruson élünk, és hozzátesszük, amit tudunk.",
    ],
    dataH: "Honnan származnak a tények",
    data: [
      "Az időjárási adatokat az Open-Meteo adataiból számítjuk, és ciprusi meteorológiai állomások méréseihez kalibráljuk; a módszertani oldal elmagyarázza, hogyan.",
      "Az éttermekről, kölcsönzőkről, szállodákról és helyekről szóló tények maguktól a vállalkozásoktól, hivatalos forrásokból, például a Ciprusi Turisztikai Szervezettől és a Régiségügyi Hivataltól, valamint az OpenStreetMapből és a Wikipédiából származnak. Minden oldal feltünteti a forrásait.",
      "A bérautók árai és száma a Localrent katalógusából származnak; a napijegyek árait a szállodák telefonon közölték velünk, néhány pedig a szállodák honlapjáról származik.",
    ],
    notH: "Amit nem teszünk",
    no: [
      "Nem teszünk közzé saját értékeléseket vagy véleményeket. Az oldalainkon szereplő Instagram-bejegyzések szerzőik tulajdonában vannak, és csak akkor töltődnek be, ha kéri őket.",
      "Az oldal nem jelenít meg hirdetéseket. A látogatásokat a Cloudflare Web Analytics számolja, sütik nélkül. A sütiket használó Google Analytics csak akkor kapcsol be, ha elfogadja.",
    ],
    moneyH: "Miből tartja fenn magát az oldal",
    money: ["Az oldalon az autóbérlés keresőjét a Localrent működteti. Ha ezen keresztül foglal autót, a Localrent jutalékot fizethet a locals.cy-nak."],
    fixH: "Hibát talált?",
    fix: "Az árak, a nyitvatartás és a lezárások változnak. Ha valami hibás vagy elavult az oldalon, jelezze nekünk a GitHubon, hogy javíthassuk; hogy mi és mikor változott, az a frissítések oldalán látható.",
    fixLink: "Hiba jelzése a GitHubon",
  },
};
