// Motorbike, scooter and quad rental: facts and texts, one JSON file per company in src/data/bikes/<town>/<slug>.json,
// one _hub.json per town, and _rules.json (licence, helmets, where quads may go, numbers) for the whole island.
// Every fact comes from the company's own pages or a published source listed in `sources`; we have not rented there.
// Photos stay on Instagram and load only after a click (components/IgPost.astro), as on the restaurant pages.
import type { CompanyText, RulesText } from "../i18n/bikes/en";
import type { IgPost, Source as FoodSource } from "./food";
import type { TownText as FoodTownText } from "./food";

export type Vehicle = "scooter" | "motorbike" | "quad" | "buggy" | "e-bike" | "bicycle";
export const VEHICLES: Vehicle[] = ["scooter", "motorbike", "quad", "buggy", "e-bike", "bicycle"];
export type SourceKind = FoodSource["kind"] | "news" | "law" | "authority" | "insurer" | "stats";
export interface Source { kind: SourceKind; name: string; url: string; date?: string }

export interface Company {
  slug: string;
  name: string;
  /** town slug: the folder under src/data/bikes/ */
  town: string;
  vehicles: Vehicle[];
  since?: number;
  street: string;
  postcode?: string;
  area?: string;
  /** "all-year", closed in winter ("seasonal"), or "unknown" when no source says (no badge is shown then) */
  season: "all-year" | "seasonal" | "unknown";
  /** Instagram handle; "" when the company has none (no Instagram row, no photos block) */
  ig: string;
  site?: string;
  phone?: string;
  posts: IgPost[];
  sources: Source[];
  checked: string;
  text: Partial<Record<string, CompanyText>>;
}

export interface TownText extends FoodTownText {
  /** optional paragraph under the list: tour-only operators, local rules (Akamas) */
  notes?: string;
}
export interface Town {
  slug: string;
  name: string;
  weather?: string;
  rent?: string;
  postcode?: string;
  /** sources of the town texts (notes), when they add facts of their own */
  sources?: Source[];
  text: Partial<Record<string, TownText>>;
}

export interface Rules {
  checked: string;
  sources: Source[];
  /** numbers shown on the rules page; the labels are in text[lang].stats, in the same order */
  stats: { value: string; year?: number; source: number }[];
  text: Partial<Record<string, RulesText>>;
}

const files = import.meta.glob<{ default: unknown }>("./bikes/*/*.json", { eager: true });
const entries = Object.entries(files).map(([path, m]) => [path, m.default] as const);
export const ALL_BTOWNS = entries.filter(([p]) => p.endsWith("/_hub.json")).map(([, d]) => d as Town);
export const ALL_COMPANIES = entries.filter(([p]) => !p.split("/").pop()!.startsWith("_")).map(([, d]) => d as Company);
const rules = import.meta.glob<{ default: unknown }>("./bikes/_rules.json", { eager: true });
export const RULES = (Object.values(rules)[0]?.default ?? null) as Rules | null;
