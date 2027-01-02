// Restaurants section, Hebrew. Same keys and signatures as en.ts.
// As in ../he.ts, Hebrew does not decline names: prepositions are prefixes attached to the name as given
// («באיה נאפה»); before Latin script, a number or € they take a maqaf («ב־Exodos», «ב־2017»). Restaurant and street
// names stay in Latin script. Phone numbers are wrapped in LRI/PDI (⁦…⁩) so the digit groups keep their
// left-to-right order inside right-to-left text. Text direction (RTL) is set by the page.
import type { FoodDict, RestaurantText, S } from "./en";

/** One-letter prefix (ב, מ, ל, ו…) on a word: attached to Hebrew, with a maqaf before anything else. */
const pre = (p: string, s: string) => (/^[א-ת]/.test(s) ? p + s : `${p}־${s}`);
/** "in X" for a place name. */
const at = (n: string) => pre("ב", n);

export const foodHe = {
  nav: "מסעדות",
  /** /restaurants/: the section's front page (towns); `how` is also shown on every town hub */
  index: {
    h1: "מסעדות בקפריסין",
    seoTitle: "מסעדות בקפריסין: טברנות, מזה ודגים לפי עיר",
    desc: "מסעדות בקפריסין לפי עיר: איה נאפה, פאפוס, לימסול, לרנקה, לאצ'י, ניקוסיה וכפרי הטרודוס. מה מזמינים, האם פתוח בחורף, ותמונות מאינסטגרם.",
    lead: "עמוד לכל מסעדה, לפי עיר: כמה שנים היא פועלת, מה מזמינים בה, האם היא פתוחה בחורף, ותמונות מהאינסטגרם שלה ושל האורחים.",
    listH: "מסעדות",
    townsH: "ערים",
    count: (n: S) => `מסעדות: ${n}`,
    howH: "איך העמודים האלה נבנים",
    how: [
      "לא אכלנו במקומות האלה מטעם האתר, ואנחנו לא נותנים להם ציונים. כל עמוד מרכז את מה שהמסעדה מספרת על עצמה, את מה שפרסמו האורחים שלה ובלוגרים של אוכל, וביקורות שפורסמו, וכל המקורות מופיעים בתחתית העמוד.",
      "התמונות נשארות באינסטגרם. הפוסטים מופיעים בעמוד רק כשלוחצים על „לפוסטים באינסטגרם”; עד אז העמוד לא טוען שום דבר מאינסטגרם.",
      "מקומות רבים ליד הים נסגרים לחורף. אנחנו מציינים את זה בכל עמוד, יחד עם התאריך שבו בדקנו לאחרונה.",
    ],
  },
  pick: {
    label: "בחירת המערכת",
    how: "את הסימון „בחירת המערכת” מקבלים מקומות שבחרנו מתוך רשימות של בלוגרי אוכל בקפריסין, מפרסי Check In Cyprus ומרשימות דומות. זו הבחירה שלנו ולא ציון, ולא אכלנו שם בעצמנו. הוא ניתן גם לכל מקום שבעמוד שלו יש יותר משלושה סרטונים.",
  },
  design: {
    label: "חלל מעוצב",
    how: "את הסימון „חלל מעוצב” מקבלות מסעדות שאת החלל שלהן יצרו אדריכלים או מעצבים ששמם ידוע, ושאנשי מקצוע בחרו בהן. הוא לא אומר שום דבר על האוכל.",
    by: "עיצוב פנים",
  },
  dessert: {
    label: "הקינוחים הטובים",
    how: "את הסימון „הקינוחים הטובים” מקבלים מקומות שבלוגרי אוכל בקפריסין מציינים ברשימות שלהם בזכות הקינוחים. זו הבחירה שלנו, לא ציון, ולא טעמנו אותם בעצמנו.",
  },
  kindsH: "מטבח",
  kinds: { cypriot: "קפריסאי מסורתי", fish: "דגים ופירות ים", breakfast: "ארוחת בוקר ובראנץ'", modern: "מטבח מודרני", meat: "בשר וגריל", italian: "איטלקי", asian: "אסייתי", world: "מטבחי העולם", bar: "ברים" },
  ui: {
    factsH: "במבט חטוף",
    since: "פועלת מאז",
    cuisine: "אוכל",
    season: "מתי פתוח",
    address: "כתובת",
    map: "פתיחה ב־Google Maps",
    website: "אתר",
    phone: "טלפון",
    checked: (d: S) => `בדיקה אחרונה: ${d}. השעות משתנות: כדאי להציץ באינסטגרם של המסעדה לפני שיוצאים.`,
    /** the same, for a place without Instagram */
    checkedNoIg: (d: S) => `בדיקה אחרונה: ${d}. השעות משתנות: כדאי להתקשר למסעדה לפני שיוצאים.`,
    photosH: (n: S) => `${n} באינסטגרם`,
    own: "פוסט של המסעדה",
    guest: "פוסט של אורח",
    load: "לפוסטים באינסטגרם",
    frame: (by: S) => `פוסט באינסטגרם של @${by}`,
    faqH: (n: S) => `${n}: שאלות`,
    sourcesH: "מקורות",
    sourcesNote: "לא אכלנו כאן בעצמנו. העמוד הזה מבוסס על המקורות שלמטה, במילים שלנו.",
    kind: { own: "האינסטגרם של המסעדה", site: "האתר של המסעדה", instagram: "פוסט של אורח באינסטגרם", review: "ביקורת מסעדה", guide: "מדריך מסעדות", listing: "דף באינדקס" } as Record<S, S>,
    weatherLink: (n: S) => `מזג האוויר ${at(n)} לפי חודשים`,
    rentLink: (n: S) => `השכרת רכב ${at(n)}`,
    allYear: "פתוחה כל השנה",
    seasonal: "סגורה בחורף",
  },
  /** HTML fragment added to the privacy page. */
  privacy: `<h2>פוסטים מאינסטגרם</h2>
<p>שום דבר לא נטען מאינסטגרם עד שלוחצים על „לפוסטים באינסטגרם”. אז הפוסטים נטענים מהשרתים של אינסטגרם בתוך מסגרות: אינסטגרם (Meta Platforms) רואה את כתובת ה־IP שלכם ועשויה לשמור קובצי Cookie בדפדפן שלכם, לפי מדיניות הפרטיות שלה. הקישורים לאינסטגרם פותחים את הפוסט באתר של אינסטגרם.</p>`,
} satisfies FoodDict;
