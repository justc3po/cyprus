// Guides, English (the source language): the texts of the list page and the words around an article. The articles
// themselves are in src/data/guides/*.json. Common words (map, website, "See Instagram posts", kinds of sources) come from the
// golf dictionary (GO[lang].ui), so they are not repeated here.
export type S = string;
export interface QA { q: S; a: S }
/** A section of the running text: paragraphs, a list, or terms with a short explanation each. */
export interface Block { h: S; p?: S[]; ul?: S[]; dl?: { t: S; d: S }[] }
export interface GuideText {
  /** short name for the breadcrumbs and links */
  crumb: S;
  h1: S;
  /** ≤ 60 characters */
  seoTitle: S;
  /** 70–160 characters */
  desc: S;
  /** one line for the card */
  kicker: S;
  lead: S;
  /** the box beside the text: label and value */
  facts: { k: S; v: S }[];
  body: Block[];
  itemsH: S;
  itemsP: S;
  /** by item id: a line under the name, paragraphs, short labels */
  items: Record<S, { k: S; p: S[]; chips: S[]; /** the name in this article, when the one of its page does not fit */ n?: S }>;
  table?: { h: S; note: S; cols: S[]; rows: Record<S, S[]> };
  after: Block[];
  /** captions of the pictures inside the text, by picture id */
  figs?: Record<S, S>;
  photosText: S;
  posts: Record<S, S>;
  faq: QA[];
}
export const guidesEn = {
  nav: "Guides",
  index: {
    h1: "Cyprus guides",
    seoTitle: "Cyprus guides: beaches, sunsets, mountains, wine",
    desc: "Longer reads about Cyprus with checked facts, maps and photos: sea turtles, sunsets, photo spots, the best beaches, mountain places, wine and hotels.",
    lead: "Longer reads for planning a trip: one subject at a time, with checked facts, places on the map and links to their pages.",
    alt: "Stone houses of a mountain village among trees in Cyprus",
    /** the filter row of the list: one topic per article (lib/guides.ts, TOPIC) */
    filterH: "Choose a topic",
    topicLabel: "Topic",
    all: "All",
    count: (n: S) => `Guides: ${n}`,
    none: "No guide here fits this topic. Press “All”.",
    topics: { hotels: "Hotels", food: "Food & drink", nature: "Places & nature", sea: "Beaches & sea", towns: "Towns & areas", practical: "Practical" },
  },
  portal: {
    d: (n: S) => `${n} longer reads: turtles, sunsets, beaches, mountains, wine`,
    k: "Guides",
    h: "One subject, told properly",
    s: (_n: S) => "guides",
    p: "Each guide takes one subject and answers what people ask before they go: what it is, where to go, what it costs and what to book ahead. The facts come from the sources listed at the end of the page.",
    cta: "All guides",
  },
  ui: {
    read: "Read the guide",
    inShort: "In short",
    onSite: "More on our site:",
    page: (n: S) => `Our page: ${n}`,
    photosH: "Photos on Instagram",
    faqH: "Questions and answers",
    sourcesNote: "The text is ours. The facts come from these sources:",
    checked: (d: S) => `Facts checked on ${d}`,
    photoBy: (a: S, on?: S) => on ? `Title photo: ${a}, ${on}` : `Title photo: ${a} on Instagram`,
    /** credit under a picture inside the text */
    figBy: (a: S) => `Photo: ${a} on Instagram`,
    moreH: "More guides",
    linkH: "Read more",
  },
};
export type GuidesDict = typeof guidesEn;
