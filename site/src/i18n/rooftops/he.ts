// Rooftop bars, Hebrew: keys and signatures as in en.ts.
// A rooftop bar is «בר על הגג», plural «ברים על הגג» (masculine, so the chips say «פתוח», «סגור»); a DJ is «תקליטן», shisha
// «נרגילה», a day pass «כניסה יומית», as in the other sections. As in ../diving/he.ts, prefixes are attached to Hebrew
// words and take a maqaf before Latin script, a number or €. Bar, hotel and street names and Instagram handles stay in
// Latin script. A Latin name at the start of a text or after punctuation has U+200F before it; phone numbers, hours and a
// name that starts with a digit (7 Skies) are isolated with U+2066…U+2069. Text direction is set by the page.
import type { RoofDict, S } from "./en";

/** One-letter prefix (ב, מ, ל, ו…) on a word: attached to Hebrew, with a maqaf before anything else. */
const pre = (p: string, s: string) => (/^[א-ת]/.test(s) ? p + s : `${p}־${s}`);
/** "in X" for a place name. */
const at = (n: string) => pre("ב", n);
/** A bar's name: one that starts with a digit keeps its order in right-to-left text. */
const bar = (n: string) => (/^\d/.test(n) ? `\u2066${n}\u2069` : n);
/** «בר אחד על הגג», «17 ברים על הגג» */
const bars = (n: S) => (Number(n.replace(/\D/g, "")) === 1 ? "בר אחד על הגג" : `${n} ברים על הגג`);

export const rooftopsHe = {
  nav: "ברים עם נוף",
  /** /rooftop-bars/: every bar with filters, short tips, a table, general questions */
  index: {
    h1: "ברים על הגג וברים עם נוף בקפריסין",
    seoTitle: "ברים על הגג וברים עם נוף בקפריסין",
    desc: (n: S) => `${n} ברים עם נוף בקפריסין, כמעט כולם על הגג, מניקוסיה ולימסול ועד איה נאפה ופאפוס: שעות פתיחה, אוכל, קוד לבוש ומי פתוח בחורף.`,
    lead: (n: S) => `משקה, שקיעה, ומתחתיכם העיר, הים או הגבעות. הנה ${n} ברים עם נוף, כמעט כולם על הגג. לכל אחד כתבנו כמה גבוה הוא נמצא, מתי הוא נפתח, מה אוכלים בו, איך להתלבש והאם הוא פועל בחורף.`,
    pickH: "איזה בר מתאים למה",
    /** `to`: slugs of the bars the line links to */
    picks: [
      { t: "הכי גבוה", p: "הבר Sky Bar בלרנקה נמצא בקומה ה־16, ו־Ethers בלימסול בקומה ה־13.", to: ["sky-bar-radisson-larnaca", "ethers-nyx-limassol"] },
      { t: "בחורף", p: "שישה ברים פועלים גם בחורף: שניים בלרנקה, אחד בלימסול, אחד באיה נאפה, אחד בפגיה ואחד בגבעות שמעל פאפוס.", to: ["memories", "sky-bar-radisson-larnaca", "ethers-nyx-limassol", "glasshouse", "neos-roof-garden", "bar-m-minthis"] },
      { t: "עם בריכה", p: "באיה נאפה אפשר לבלות את היום ליד הבריכה על הגג ולהישאר גם לערב.", to: ["napa-view-sky-lounge", "ethers-nyx-limassol"] },
      { t: "סושי עם נוף", p: "מטבחים יפניים ואסייתיים על הגגות של ניקוסיה ופרוטרס.", to: ["seline", "7-skies", "hippocampus"] },
      { t: "משהו אחר", p: "ב־REVO בפרוטרס הרצפה מסתובבת לאט, והנוף משתנה בזמן שאתם יושבים.", to: ["revo"] },
      { t: "נוף בלי גג", p: "BAR-M בריזורט Minthis משקיף על הגבעות שמעל פאפוס. Cliff Bar עומד על הצוק מעל מפרץ קונוס ופתוח מאפריל עד נובמבר.", to: ["bar-m-minthis", "food:ayia-napa/cliff-bar"] },
    ],
    filterH: "הצגת ברים",
    count: (n: S) => `ברים: ${n}`,
    all: "הכול",
    areaLabel: "אזור",
    tagLabel: "מה מחפשים",
    none: "אין כאן עדיין ברים מהסוג הזה.",
    tableH: "השוואה בין הברים",
    tableNote: "השעות הן מהאתרים של הברים עצמם, מ־Google Maps או מחדשות של קיץ 2026. הן משתנות לפי העונה, ולכן כדאי להתקשר לפני שיוצאים. לחיצה על שם פותחת את העמוד של הבר.",
    cols: { bar: "בר", town: "איפה", floor: "קומה", hours: "שעות", winter: "בחורף", food: "אוכל ושתייה" },
    faqH: "ברים על הגג וברים עם נוף בקפריסין: שאלות",
    faq: [
      { q: "מתי העונה של הברים על הגג בקפריסין?", a: "ממאי עד אוקטובר רובם פתוחים. הבר של AMARA בלימסול פועל ממאי עד נובמבר, והבר של מלון Asterias באיה נאפה מ־15 במאי עד 15 באוקטובר. בחורף רבים נסגרים לגמרי." },
      { q: "אילו ברים על הגג פתוחים בחורף?", a: "Memories ו־Sky Bar בלרנקה, Ethers בלימסול, GlassHouse באיה נאפה, Neo's בפגיה ו־BAR-M בצאדה. ב־Memories יש חלל סגור עם קירות זכוכית, ב־Sky Bar יש שולחנות ליד חלונות גדולים, ב־Neo's מוציאים תנורי חימום ושמיכות, וב־BAR-M יש חלל פנימי ופינת מדורה." },
      { q: "אפשר לבוא לבר על הגג של מלון בלי להתארח בו?", a: "כן, כל הברים בעמוד הזה מקבלים אורחים מבחוץ. בקיץ כדאי להזמין מקום, ולארוחת ערב ב־Ouranos בפאפוס חייבים." },
      { q: "איך להתלבש?", a: "המלונות הם הקפדנים ביותר. ל־AMARA לא נכנסים עם כפכפים, בגדי ים, חולצות בלי שרוולים או ג'ינס קרוע. ב־Ouranos מבקשים לא לבוא בבגדי חוף, אבל מכנסיים קצרים מסודרים וסנדלים זה בסדר. ב־GlassHouse וב־Balza מבקשים לבוש smart casual." },
      { q: "אפשר לבוא עם ילדים?", a: "לא בכל מקום. ל־AMARA נכנסים מגיל 16, \u200fNapa View הוא למבוגרים בלבד, ול־Balza נכנסו ב־2025 מגיל 21. ב־Neo's בפגיה אומרים שהמקום מתאים גם למשפחות." },
      { q: "באיזו שעה לבוא כדי לראות את השקיעה?", a: "ביוני השמש שוקעת קצת אחרי שמונה, בתחילת אוקטובר בסביבות שש וחצי, ובדצמבר לפני חמש. חלק מהברים נפתחים רק בשבע, ולכן בסתיו אפשר להחמיץ אותה. בדקו את השעות בטבלה." },
    ],
    howH: "איך העמודים האלה נבנים",
    how: [
      "לא ביקרנו בברים האלה מטעם האתר, ואנחנו לא נותנים להם ציונים. כל עמוד מרכז את מה שכתוב באתר של הבר, חדשות מהעונה האחרונה ומה שמופיע ב־Google Maps. כל המקורות מופיעים בתחתית כל עמוד.",
      "בדקנו כל בר בדצמבר 2026. השארנו בחוץ ברים שנסגרו, וגם מקומות שלגביהם לא הצלחנו לאמת שיש נוף או שהבר מקבל אורחים מחוץ למלון. אם בר לא נמצא על גג, זה כתוב בעמוד שלו.",
      "הרשימה כוללת את השטחים שבשליטת הרפובליקה של קפריסין.",
      "התמונות נשארות באינסטגרם. הפוסטים מופיעים בעמוד רק כשלוחצים על „לפוסטים באינסטגרם”; עד אז העמוד לא טוען שום דבר מאינסטגרם.",
    ],
  },
  /** home page tile and block */
  portal: {
    d: (n: S) => `${n} ברים עם נוף: קומה, שעות, אוכל ומי פתוח בחורף.`,
    k: "ברים עם נוף",
    h: "שקיעה מהגג",
    s: (_n: S) => "ברים עם נוף",
    p: (v: { n: S; winter: S }) => `${v.n} ברים מעל העיר, הים והגבעות, ומתוכם ${v.winter} פתוחים כל השנה. לכל אחד: באיזו קומה הוא, מתי הוא נפתח, מה אוכלים בו ואיך להתלבש.`,
    cta: "כל הברים עם נוף",
    alt: "הים ליד הנמל של לימסול אחרי השקיעה",
  },
  ui: {
    factsH: "במבט חטוף",
    f: { floor: "קומה", hours: "שעות", season: "עונה", food: "אוכל ושתייה", dress: "קוד לבוש וגיל", phone: "טלפון", address: "כתובת", hotel: "מלון" },
    /** a: number of the floor, as the bar writes it */
    floor: (n: S) => `קומה ${n}`,
    daily: "כל יום",
    slot: { drinks: "משקאות", dinner: "ארוחת ערב", brunch: "בראנץ'", pool: "בריכה", bar: "בר" } as Record<S, S>,
    hoursFrom: { site: "מהאתר של הבר", maps: "מ־Google Maps", summer26: "בקיץ 2026" } as Record<S, S>,
    askHours: "השעות לא פורסמו, כדאי להתקשר קודם",
    ground: "לא על גג",
    /** chips and the facts box */
    winter: { open: "פתוח כל השנה", closed: "סגור בחורף", ask: "בחורף: כדאי להתקשר קודם" } as Record<S, S>,
    /** the short form in the table */
    winter1: { open: "פתוח", closed: "סגור", ask: "כדאי לשאול" } as Record<S, S>,
    season: (m: S) => `עונה: ${m}`,
    checked: (d: S) => `בדיקה אחרונה: ${d}. השעות משתנות לפי העונה, ולכן כדאי להתקשר לפני שיוצאים.`,
    photosH: (n: S) => `${bar(n)} באינסטגרם`,
    load: "לפוסטים באינסטגרם",
    own: "פוסט של הבר",
    guest: "פוסט של אורח",
    frame: (by: S) => `פוסט באינסטגרם של @${by}`,
    faqH: (n: S) => `${bar(n)}: שאלות`,
    sourcesH: "מקורות",
    sourcesNote: "לא ביקרנו כאן בעצמנו. העמוד הזה מבוסס על המקורות שלמטה, במילים שלנו.",
    kindSrc: {
      own: "עמוד של הבר או של המלון", official: "מקור רשמי", map: "מפה", site: "אתר", instagram: "פוסט באינסטגרם",
      review: "ביקורת", guide: "מדריך טיולים", listing: "דף באינדקס", news: "כתבה חדשותית",
    } as Record<S, S>,
    areas: { nicosia: "ניקוסיה", limassol: "לימסול", larnaca: "לרנקה", "ayia-napa": "איה נאפה ופרוטרס", paphos: "פאפוס" } as Record<S, S>,
    /** buttons of the filter and chips */
    tags: { winter: "פתוח בחורף", dinner: "ארוחת ערב", sea: "נוף לים", pool: "עם בריכה", music: "תקליטנים או מוזיקה חיה", shisha: "נרגילה" } as Record<S, S>,
    map: "פתיחה ב־Google Maps",
    moreH: "עוד ברים עם נוף",
    allCta: "כל הברים עם נוף",
    weatherLink: (n: S) => `מזג האוויר ${at(n)} לפי חודשים`,
  },
} satisfies RoofDict;
