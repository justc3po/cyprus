// Guides, Hebrew. Same keys and signatures as en.ts.
// A guide is «מדריך» (a text, as in ../golf/he.ts), the section is «מדריכים». Names passed into functions stand after a
// colon, so no prefix is attached to them. Text direction (RTL) is set by the page.
import type { GuidesDict, S } from "./en";

const one = (s: S) => Number(s.replace(/\D/g, "")) === 1;

export const guidesHe = {
  nav: "מדריכים",
  index: {
    h1: "מדריכים לקפריסין",
    seoTitle: "מדריכים לקפריסין: חופים, שקיעות, הרים ויין",
    desc: "מדריכים מפורטים לקפריסין עם עובדות בדוקות, מפות ותמונות: צבי ים, שקיעות, מקומות לצילום, החופים הטובים ביותר, מקומות בהרים, יין ומלונות.",
    lead: "מדריכים מפורטים לתכנון הטיול: נושא אחד בכל פעם, עם עובדות בדוקות, מקומות על המפה וקישורים לעמודים שלהם.",
    alt: "בתי אבן של כפר הררי בין עצים בקפריסין",
    filterH: "בחירת נושא",
    topicLabel: "נושא",
    all: "הכול",
    count: (n: S) => `מדריכים: ${n}`,
    none: "אין כאן מדריך בנושא הזה. לחצו על „הכול”.",
    topics: { hotels: "מלונות", food: "אוכל ושתייה", nature: "מקומות וטבע", sea: "חופים וים", towns: "ערים ואזורים", practical: "מידע מעשי" },
  },
  portal: {
    d: (n: S) => `${n} מדריכים מפורטים: צבים, שקיעות, חופים, הרים, יין`,
    k: "מדריכים",
    h: "נושא אחד, לעומק",
    s: (n: S) => (one(n) ? "מדריך" : "מדריכים"),
    p: "כל מדריך עוסק בנושא אחד ועונה על מה ששואלים לפני הנסיעה: מה זה, לאן ללכת, כמה זה עולה ומה להזמין מראש. העובדות מגיעות מהמקורות שמופיעים בתחתית העמוד.",
    cta: "כל המדריכים",
  },
  ui: {
    read: "לקריאת המדריך",
    inShort: "בקצרה",
    onSite: "עוד באתר שלנו:",
    page: (n: S) => `העמוד שלנו: ${n}`,
    photosH: "תמונות באינסטגרם",
    faqH: "שאלות ותשובות",
    sourcesNote: "הטקסט נכתב על ידינו. העובדות מגיעות מהמקורות האלה:",
    checked: (d: S) => `העובדות נבדקו: ${d}`,
    photoBy: (a: S, on?: S) => on ? `תמונת השער: ${a}, ${on}` : `תמונת השער: ${a} באינסטגרם`,
    figBy: (a: S) => `צילום: ${a} באינסטגרם`,
    moreH: "מדריכים נוספים",
    linkH: "לקריאה נוספת",
  },
} satisfies GuidesDict;
