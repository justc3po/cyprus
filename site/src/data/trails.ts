// Longer texts for the hiking trails (data/hikes.ts): one JSON file per trail in src/data/trails/, the file name is the
// trail's id. Length, time, difficulty, height, water, start point, status and the official sources stay in data/hikes.ts,
// so the card in the list and the page never differ; the page's box of facts is built from them. Facts in the text come
// only from the Department of Forests and Cyprus Tourism (see the note at the top of data/hikes.ts); the words are ours.
import type { Block, QA } from "../i18n/guides/en";
import type { Source } from "./guides";
export interface TrailPageText {
  /** ≤ 60 characters */
  seoTitle: string;
  /** 70–160 characters */
  desc: string;
  lead: string;
  /** more lines for the box of facts (best season, where to park), after the ones built from data/hikes.ts */
  facts?: { k: string; v: string }[];
  body: Block[];
  faq?: QA[];
}
export interface TrailPage { id: string; tone?: string; /** pages used beyond the trail's sources in data/hikes.ts */ sources?: Source[]; checked: string; text: Partial<Record<string, TrailPageText>> }
const files = import.meta.glob<{ default: unknown }>("./trails/*.json", { eager: true });
export const ALL_TRAIL_PAGES = Object.values(files).map((m) => m.default as TrailPage);
