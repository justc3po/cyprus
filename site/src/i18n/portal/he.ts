// Portal home page, Hebrew. Same keys and signatures as en.ts. As in ../he.ts, prepositions are prefixes attached to
// a Hebrew word and take a maqaf before Latin script, a number or € («ב־504», «מ־€11»). Text direction is set by the page.
import type { PortalDict } from "./en";

type S = string;
/** Exactly 1: Hebrew puts «אחד/אחת» after the noun instead of the digit («מסעדה אחת», «12 מסעדות»). */
const one = (s: S) => Number(s.replace(/\D/g, "")) === 1;
/** One-letter prefix (ב, מ, ל, ו…) on a word: attached to Hebrew, with a maqaf before anything else. */
const pre = (p: string, s: string) => (/^[א-ת]/.test(s) ? p + s : `${p}־${s}`);

export const portalHe = {
  seoTitle: "מדריך לקפריסין: מזג אוויר, השכרת רכב, מסעדות, כרטיסים יומיים",
  desc: (n: S) => `קפריסין חודש אחר חודש: מזג האוויר ${pre("ב", n)} ערים וכפרים, טמפרטורת הים, מחירי השכרת רכב, מסעדות, כרטיסים יומיים למלונות והשכרת טרקטורונים.`,
  heroKicker: "מדריך לאי",
  heroSub: "מזג האוויר בכל עיר וכפר, השכרת רכב במחירים אמיתיים, איפה לאכול, ובריכות של מלונות שאפשר ליהנות מהן ליום אחד.",
  heroCta: "מזג האוויר עכשיו",
  welcomeH: "ברוכים הבאים לקפריסין",
  /** o.n: places; o.food: restaurants; o.dp: hotels with a day pass; o.bikes: bike and quad rental companies. */
  welcome: (o: { julTx: S; janTx: S; swim: S; n: S; food: S; dp: S; bikes: S }) => [
    `קפריסין היא האי השלישי בגודלו בים התיכון. בחוף הטמפרטורה ביום מגיעה לכ־${o.julTx} °C ביולי ולכ־${o.janTx} °C בינואר, והים חמים מספיק לשחייה ${o.swim}.`,
    `האתר מרכז את כל המידע המעשי במקום אחד: מזג האוויר בכל ${o.n} הערים והכפרים, עכשיו וחודש אחר חודש; מחירי השכרת רכב מחיפוש בזמן אמת; ${one(o.food) ? "עמוד מסעדה אחד שנכתב" : `${o.food} עמודי מסעדות שנכתבו`} על סמך כמה מקורות, עם רשימת המקורות; ${one(o.dp) ? "מלון אחד שמוכר כרטיס יומי לבריכות שלו" : `${o.dp} מלונות שמוכרים כרטיס יומי לבריכות שלהם`}, עם המחירים שמסרו לנו בטלפון; ${pre("ו", one(o.bikes) ? "מקום אחד" : `${o.bikes} מקומות`)} להשכרת קטנוע, אופנוע או טרקטורון, עם חוקי התנועה.`,
  ],
  planH: "תכננו את הטיול",
  entries: {
    weather: { t: "מזג האוויר לפי חודשים", d: (n: S) => `עכשיו ולפי חודשים ${pre("ב", n)} מקומות, כולל טמפרטורת הים, גשם ומדד UV.` },
    rent: { t: "השכרת רכב", d: (from: S) => `רכבים החל ${pre("מ", from)} ליום בערים ובשני שדות התעופה.` },
    food: { d: (n: S) => `${n} מסעדות: הסיפור שלהן, מה להזמין, העונה ותמונות.` },
    /** n: rental companies */
    bikes: { d: (n: S) => `${one(n) ? "חברה אחת שמשכירה" : `${n} חברות שמשכירות`} קטנועים, אופנועים, טרקטורונים ובאגי: מחירים, פיקדונות והרישיון הנדרש.` },
    /** n: hotels; from: the lowest adult price */
    daypass: { d: (n: S, from: S) => `${one(n) ? "מלון אחד שבו" : `${n} מלונות שבהם`} אפשר לבלות יום בבריכה או בחוף, החל ${pre("מ", from)} למבוגר.` },
    /** n: places on the places-to-visit page */
    places: { d: (n: S) => `${n} מקומות מהסרטונים הנצפים ביותר על קפריסין: חופים, ערוצים, עתיקות וכפרים, עם הנקודה על המפה.` },
    best: "מתי לטוס לקפריסין",
    sea: "טמפרטורת הים",
  },
  seasonsH: "קפריסין לפי עונות",
  seasonsLead: "ממוצעים לחוף. בהרי טרודוס קריר הרבה יותר.",
  seasons: ["חורף", "אביב", "קיץ", "סתיו"],
  seasonText: [
    "גבעות ירוקות, חופים ריקים ופריחת השקדים הראשונה. בחוף הימים נעימים, ובטרודוס יורד שלג ופועל מסלול סקי קטן.",
    "פרחי בר, מזג אוויר לטיולים וערבים ארוכים. הים עדיין קריר עד מאי, אבל עונת החופים מתחילה כבר בפסחא.",
    "חם, יבש ושמשי, כמעט בלי גשם. שוחים בבוקר, נחים בצהריים, ובערב עולים ברכב לכפרים, שם קריר יותר.",
    "הים שומר על חום הקיץ עד אוקטובר, החום הכבד נרגע, ובכפרי היין בוצרים את הענבים. הגשמים הראשונים מגיעים בדרך כלל בנובמבר.",
  ],
  day: "יום",
  sea: "ים",
  rain: "ימי גשם",
  monthsOf: "חודשים",
  seeMonth: (m: S) => `מזג האוויר ${pre("ב", m)}`,
  townsH: "ערים וכפרים",
  townsLead: "הטמפרטורה האופיינית אחר הצהריים ביולי ובינואר.",
  /** Line under a town tile and on the "More for your trip" links. Each value is optional; the ones given are joined
   *  with " · ". food: restaurants; dp: hotels with a day pass; bikes: rental companies. */
  counts: (o: { food?: S; dp?: S; bikes?: S }) => [
    o.food && (one(o.food) ? "מסעדה אחת" : `${o.food} מסעדות`),
    o.dp && (one(o.dp) ? "כרטיס יומי אחד" : `${o.dp} כרטיסים יומיים`),
    o.bikes && (one(o.bikes) ? "מקום אחד להשכרת אופנועים" : `${o.bikes} מקומות להשכרת אופנועים`),
  ].filter(Boolean).join(" · "),
  /** "More for your trip" block. n: town name in the nominative, as the site shows it; p: a price. */
  explore: {
    h: "עוד לטיול שלכם",
    weatherIn: (n: S) => `מזג האוויר ${pre("ב", n)} לפי חודשים`,
    dpIn: (n: S) => `כרטיסים יומיים למלונות ${pre("ב", n)}`,
    /** n: area name as the places page shows it ("Paphos", "Latchi & Akamas") */
    placesIn: (n: S) => `מה לראות: ${n}`,
    dpFrom: (p: S) => `החל ${pre("מ", p)} למבוגר`,
  },
  monthsH: "חודש אחר חודש",
  monthsLead: "לכל חודש: מפת האי, המקומות החמים ביותר, הים ומה לצפות.",
  photosH: "תמונות",
  photosNote: "התמונות מ־Wikimedia Commons, מוקטנות וחתוכות לאתר.",
  alt: {
    "hero-petra-tou-romiou": "פטרה טו רומיו, סלע אפרודיטה, בחוף הדרומי ליד פאפוס",
    "weather-konnos": "מפרץ קונוס ליד איה נאפה ביום שמשי",
    "rent-road-faleia": "טנדר אדום על כביש מתפתל בין גבעות ירוקות באביב ליד פאליה",
    "food-meze": "מזה קפריסאי: בשר על הגריל, סלטים ומטבלים על שולחן בטברנה",
    "winter-troodos": "הרי טרודוס במבט מהר טריפילוס",
    "spring-akamas": "מפרץ האמפיתיאטרון בחצי האי אקמאס אחרי סערה",
    "summer-konnos": "חוף קונוס עם מיטות שיזוף ומים צלולים",
    "autumn-palms": "שלושה עצי דקל בשקיעה באיה מרינה חריסוחוס",
    "town-paphos": "נמל פאפוס והמבצר שלו מימי הביניים",
    "town-limassol": "טיילת החוף של לימסול עם שורות הדקלים",
    "town-larnaca": "מבצר לרנקה מימי הביניים על שפת הים",
    "town-ayia-napa": "סירות דייגים בנמל איה נאפה",
    "town-omodos": "כנסייה ובתי אבן בכפר אומודוס",
    "places-kourion": "התיאטרון העתיק של קוריון מעל הים ליד לימסול",
    "cape-greco-caves": "מערות ים בכף גרקו",
    "daypass-coral-bay-pool": "בריכת מלון עם דקלים על שפת הים בקורל ביי ליד פאפוס",
    "bikes-akamas-track": "דרך עפר בחצי האי אקמאס, והים ברקע",
  } as Record<string, S>,
} satisfies PortalDict;
