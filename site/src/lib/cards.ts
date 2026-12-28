import type { Lang } from "./climate";
/** A fact on a list card: a small label over its value. */
export interface Fact { l: string; v: string; /** class of the value: a level's colour, a closed trail */ c?: string; href?: string }
/** Facts from [label, value or values, class], without the empty ones. */
export const factsOf = (...rows: [label: string, value: string | string[] | false | null | undefined, cls?: string][]): Fact[] =>
  rows.flatMap(([l, v, c]) => { const s = Array.isArray(v) ? v.filter(Boolean).join("\u00a0· ") : v; return s ? [{ l, v: s, ...(c ? { c } : {}) }] : []; });
const LINES = import.meta.glob<{ default: Record<string, Partial<Record<Lang, string>>> }>("../data/cards/*.json", { eager: true });
/** The short "What to order" / "What to do" line of a place on its list card: data/cards/<section>.json, keyed by slug (beaches: area/slug), written from the place's own page. */
export const lineOf = (section: string, key: string, lang: Lang): string => LINES[`../data/cards/${section}.json`]?.default[key]?.[lang] ?? "";
