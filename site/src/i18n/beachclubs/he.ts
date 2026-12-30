// Beach clubs, Hebrew. Same keys and signatures as en.ts.
// As in ../wineries/he.ts and ../beaches/he.ts, Hebrew does not decline names: prepositions are prefixes attached to the
// name as given («בלימסול», «מלאצ'י»); before Latin script, a number or € they take a maqaf («ב־Nissi Beach», «ב־€10»).
// Club, hotel, beach and street names and Instagram handles stay in Latin script; towns and villages are spelled as in
// ../names/he.json and the beaches section. A beach club is «מועדון חוף», a beach bar «בר חוף» (both masculine, so the
// facts and chips say «פועל», «פתוח», «סגור»), a sunbed «מיטת שיזוף», a set «סט» (two beds with an umbrella), a cabana
// «קבנה», a DJ «תקליטן». Text direction (RTL) is set by the page.
import type { ClubsDict, QA, S } from "./en";

const one = (s: S) => Number(s.replace(/\D/g, "")) === 1;
/** One-letter prefix (ב, מ, ל, ו…) on a word: attached to Hebrew, with a maqaf before anything else. */
const pre = (p: string, s: string) => (/^[א-ת]/.test(s) ? p + s : `${p}־${s}`);
/** "in X" for a place name. */
const at = (n: string) => pre("ב", n);
/** «מועדון חוף אחד», «35 מועדוני חוף וברי חוף» */
const clubs = (n: S) => (one(n) ? "מועדון חוף אחד" : `${n} מועדוני חוף וברי חוף`);

export const clubsHe = {
  nav: "מועדוני חוף",
  /** /beach-clubs/: every club by area, one table, how the pages are made, general questions */
  index: {
    h1: "מועדוני חוף בקפריסין",
    seoTitle: "מועדוני חוף בקפריסין: מחירי מיטות שיזוף, בריכות ומוזיקה",
    desc: "מועדוני חוף וברי חוף בקפריסין עם מיטות שיזוף משלהם, לפי אזור: כמה עולה מיטה, בריכות, מוזיקה, אוכל, הזמנה ומי נשאר פתוח בחורף.",
    lead: "עמוד לכל מועדון חוף או בר חוף שיש לו מיטות שיזוף משלו ושמקבל מבקרים מבחוץ, מ־Nissi Bay ועד לאצ'י. כמה עולה מיטה ומה כלול במחיר, האם יש בריכה או תקליטן, איך מזמינים ומתי נגמרת העונה, עם תאריך ליד כל מחיר.",
    areasH: "אזורים",
    marksH: "סימון",
    listH: "מועדוני חוף",
    count: (n: S) => `מועדוני חוף: ${n}`,
    tableH: "כל מועדוני החוף בטבלה אחת",
    /** n: number of clubs in the table */
    tableNote: (n: S) => `${clubs(n)}. מיטות שיזוף: המחיר האחרון שמצאנו, מה מקבלים תמורתו ומאיזו שנה הוא; מקף פירושו שלא מצאנו מחיר. לחיצה על שם פותחת את העמוד של המקום.`,
    cols: { club: "מועדון חוף", place: "איפה", kind: "סוג", beds: "מיטות שיזוף", extras: "מה יש במקום", booking: "הזמנה", season: "עונה" },
    howH: "איך העמודים האלה נבנים",
    how: [
      "לא ביקרנו במקומות האלה מטעם האתר, ואנחנו לא נותנים להם ציונים. כל עמוד מרכז את מה שהמועדון מפרסם על עצמו, את העיתונות המקומית ודיווחים מתוארכים של אורחים, וכל המקורות מופיעים בתחתית העמוד.",
      "כדי להופיע כאן, מקום צריך מיטות שיזוף משלו, צריך לקבל גם אנשים שלא מתארחים במלון, וצריך להראות סימן חיים מעונת 2026. מלונות שמוכרים יום ליד הבריכה נמצאים במדור הכרטיסים היומיים למלונות.",
      "המחירים משתנים בכל עונה, ולעיתים קרובות הם שונים בין אמצע השבוע לסוף השבוע. לכשליש מהמועדונים לא מצאנו מחיר בכלל; במקרים כאלה אנחנו כותבים את זה ולא מנחשים. כדאי להתקשר או לשלוח הודעה לפני שיוצאים, במיוחד ביולי ובאוגוסט.",
      "התמונות נשארות באינסטגרם. הפוסטים מופיעים בעמוד רק כשלוחצים על „לפוסטים באינסטגרם”; עד אז העמוד לא טוען שום דבר מאינסטגרם.",
    ],
    faqH: "מועדוני חוף בקפריסין: שאלות",
    faq: [
      { q: "כמה עולה יום במועדון חוף בקפריסין?", a: "הפערים גדולים. ב־2026 מיטה או זוג מיטות עלו €3.50 עד €10 בברי חוף פשוטים, €20 עד €30 לאדם במועדון עם שירות מלא כמו Antasia בפאפוס, €50 עד €70 לזוג ב־Riva Beachouse באיה נאפה ו־€50 לאדם ב־Nammos בלימסול. כמעט בכל מקום האוכל והשתייה בתשלום נוסף." },
      { q: "צריך להזמין מיטת שיזוף מראש?", a: "במועדונים של איה נאפה ולימסול כדאי להזמין ביולי ובאוגוסט, ובסופי שבוע לאורך כל הקיץ. כמה מהם מקבלים הזמנות באינטרנט ומבקשים מקדמה או תשלום מלא. בברי חוף קטנים יותר בדרך כלל פשוט מגיעים." },
      { q: "יש בקפריסין מיטות שיזוף בחינם?", a: "יש ברי חוף שבהם מי שמזמין אוכל או שתייה משתמש במיטות בחינם, למשל שני המקומות בארגקה שליד פוליס. בחופים ציבוריים אפשר תמיד לפרוש מגבת משלכם בלי לשלם, ולמיטות העירוניות יש מחיר מרבי רשמי." },
      { q: "אילו מועדוני חוף פתוחים בחורף?", a: "רובם סוגרים בין נובמבר למרץ או אפריל. כמה מקומות בלרנקה ובלימסול נשארים פתוחים כל השנה כמסעדות, לפעמים עם כמה מיטות בימים חמים. בטבלה מופיע מה שכל מועדון אומר על העונה שלו." },
      { q: "אפשר להגיע עם ילדים?", a: "בדרך כלל כן, ובכמה מועדונים יש אזור משחקים או מים רדודים ממש מולם. במעטים הבריכה או אזור הבר שמורים למבוגרים, ובימי מסיבות עם תקליטנים רועש, אז כדאי לבדוק בעמוד של המועדון ומה מתוכנן בו באותו יום." },
    ] as QA[],
  },
  /** home page tile and block */
  portal: {
    /** n: number of clubs */
    d: (n: S) => `${clubs(n)}: מחירי מיטות שיזוף, בריכות, מוזיקה ועונה.`,
    k: "מועדוני חוף",
    h: "למצוא מקום ליד הים",
    s: (n: S) => (one(n) ? "מועדון חוף עם עמוד משלו" : "מועדוני חוף עם עמוד משלהם"),
    p: (v: { n: S; areas: S }) => `${clubs(v.n)} ${one(v.areas) ? "באזור אחד" : `${at(v.areas)} אזורים`}: כמה עולה מיטת שיזוף ומה היא כוללת, איפה יש בריכה או תקליטן, איך מזמינים ומי נשאר פתוח בחורף.`,
    cta: "כל מועדוני החוף",
    alt: "שמשיות קש, מיטות שיזוף ודקלים ליד הים בסביבת פאפוס",
  },
  ui: {
    factsH: "במבט חטוף",
    since: "פועל מאז",
    place: "חוף",
    address: "כתובת",
    kind: "סוג",
    hotel: "מלון",
    beds: "מיטות שיזוף",
    booking: "הזמנה מראש",
    hours: "שעות",
    season: "עונה",
    minAge: "גיל",
    /** n: minimum age */
    minAgeV: (n: S) => `מגיל ${n}`,
    map: "פתיחה ב־Google Maps",
    website: "אתר",
    phone: "טלפון",
    checked: (d: S) => `בדיקה אחרונה: ${d}. השעות והמחירים משתנים: כדאי להציץ באתר או באינסטגרם של המועדון, או להתקשר, לפני שיוצאים.`,
    checkedNoIg: (d: S) => `בדיקה אחרונה: ${d}. השעות והמחירים משתנים: כדאי להתקשר למועדון לפני שיוצאים.`,
    photosH: (n: S) => `${n} באינסטגרם`,
    own: "פוסט של המועדון",
    guest: "פוסט של מבקר",
    load: "לפוסטים באינסטגרם",
    frame: (by: S) => `פוסט באינסטגרם של @${by}`,
    faqH: (n: S) => `${n}: שאלות`,
    sourcesH: "מקורות",
    sourcesNote: "לא ביקרנו כאן בעצמנו. העמוד הזה מבוסס על המקורות שלמטה, במילים שלנו.",
    kindSrc: {
      own: "האתר או העמודים של המועדון", official: "מקור רשמי", map: "מפה", site: "אתר", instagram: "פוסט באינסטגרם",
      review: "ביקורת", guide: "מדריך טיולים", listing: "דף באינדקס", news: "כתבה חדשותית",
    } as Record<S, S>,
    /** short labels for the table and the cards */
    kinds: { "beach-club": "מועדון חוף", "beach-bar": "בר חוף" } as Record<S, S>,
    feature: { cabanas: "קבנות", pool: "בריכה", dj: "תקליטנים", events: "אירועים", watersports: "ספורט ימי", kids: "לילדים", parking: "חניה" } as Record<S, S>,
    /** what a published price buys; p: the price ("€30" or "€50 – €70") */
    per: {
      bed: (p: S) => `${p} למיטה`, two: (p: S) => `${p} לזוג`, set: (p: S) => `${p} לסט`,
      person: (p: S) => `${p} לאדם`, group: (p: S) => `${p} ל־2–4 אנשים`,
    },
    bedFree: "חינם למי שמזמין אוכל או שתייה",
    /** chip on a card; p: the price with its unit */
    bedChip: (p: S) => `מיטות שיזוף: ${p}`,
    bookings: { required: "חובה", advised: "מומלץ", "walk-in": "בלי הזמנה", unknown: "כדאי לשאול" } as Record<S, S>,
    allYear: "פתוח כל השנה",
    seasonal: "סגור בחורף",
    weatherLink: (n: S) => `מזג האוויר ${at(n)} לפי חודשים`,
    rentLink: (n: S) => `השכרת רכב ${at(n)}`,
    /** link from a club's page to our page about the beach it stands on; n: beach name */
    beachLink: (n: S) => `החוף: ${n}`,
    /** link to our restaurant page of the same place; n: its name */
    foodPageLink: (n: S) => `${n} כמסעדה`,
    /** link from our restaurant page to the club page of the same place; n: its name */
    clubPageLink: (n: S) => `${n}: מיטות שיזוף ומועדון חוף`,
  },
} satisfies ClubsDict;
