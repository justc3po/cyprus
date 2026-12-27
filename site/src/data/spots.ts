// Longer texts for some of the places to visit (data/places.ts): one JSON file per place in src/data/spots/, the file name
// is the place's id. Coordinates, ticket, map link, website and Instagram posts stay in data/places.ts. Every fact comes
// from the sources listed; the text is our own.
import type { Block, QA } from "../i18n/guides/en";
import type { Fig, Ref, Source } from "./guides";
export interface SpotPageText {
  /** ≤ 60 characters */
  seoTitle: string;
  /** 70–160 characters */
  desc: string;
  lead: string;
  /** the box beside the text: label and value */
  facts: { k: string; v: string }[];
  body: Block[];
  /** captions of the pictures inside the text, by picture id */
  figs?: Record<string, string>;
  faq?: QA[];
}
export interface SpotPage { id: string; tone?: string; /** pages of ours about the same address or named in the text (its spa, restaurants, trails) */ more?: Ref[]; figs?: Fig[]; sources: Source[]; checked: string; text: Partial<Record<string, SpotPageText>> }
const files = import.meta.glob<{ default: unknown }>("./spots/*.json", { eager: true });
export const ALL_SPOT_PAGES = Object.values(files).map((m) => m.default as SpotPage);
