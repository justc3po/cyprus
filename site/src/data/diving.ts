// Diving: facts and texts, one JSON file per dive site in src/data/diving/<slug>.json; the dive centres are in
// src/data/divecentres.json. Every fact comes from the sources listed on the page: the Department of Fisheries, the
// tourism ministry, wreck registers, the dive centres' own pages. We have not dived there on the portal's behalf, so no
// "we tried" and no ratings. What every diver needs (certificate, medical, rules) is a page of its own,
// /diving/how-to-dive/: texts in i18n/diving/<lang>.ts, sources in data/divecentres.json.
import type { DiveText } from "../i18n/diving/en";
import type { IgPost } from "./food";
import type { Source } from "./guides";
import { markByReels } from "./reels";
export type { Source };

export type DiveKind = "wreck" | "reef" | "cave" | "museum";
export type DiveArea = "latchi" | "paphos" | "limassol" | "larnaca" | "ayia-napa";
/** who may dive there: a first dive with an instructor, Open Water (18 m), Advanced (30 m), or more (wreck, deep, cavern) */
export type DiveLevel = "try" | "open-water" | "advanced" | "expert";
export interface Site {
  slug: string;
  /** Latin script; a language may have its own (`name` in its text) */
  name: string;
  /** other names on maps and in dive centres' lists */
  also?: string[];
  /** the main one first */
  kinds: DiveKind[];
  area: DiveArea;
  /** weather place slug nearest to it */
  weather: string;
  lat: number;
  lng: number;
  /** what the point marks: the wreck or the reef itself, the place where one enters from the shore, or roughly the spot */
  point: "spot" | "entry" | "about";
  /** metres: the shallowest and the deepest part; null when no source gives it */
  depth: { min: number | null; max: number };
  access: "shore" | "boat" | "both";
  /** the lowest one with which centres take you there; "mask": nothing for a tank, one looks from the surface */
  level: DiveLevel | "mask";
  /** is there something to see from the surface */
  snorkel: boolean;
  /** its page is in the places to visit, under this id: no page of its own here (its text has only the card's lines) */
  link?: string;
  gmaps?: string;
  site?: string;
  fb?: string;
  posts: IgPost[];
  /** "Editors' choice"; set by markByReels (data/reels.ts) when the page carries enough reels */
  pick?: boolean;
  /** dive centres that name the place on their own site: ids of data/divecentres.json */
  centres: string[];
  sources: Source[];
  checked: string;
  text: Partial<Record<string, DiveText>>;
}
export interface Centre {
  id: string;
  name: string;
  area: DiveArea;
  /** town or street, Latin script */
  place: string;
  lat: number;
  lng: number;
  gmaps?: string;
  site?: string;
  fb?: string;
  ig?: string;
  phone?: string;
  /** training agencies: PADI, SSI, BSAC, CMAS */
  agencies: string[];
  since?: number;
}
const files = import.meta.glob<{ default: unknown }>("./diving/*.json", { eager: true });
export const ALL_SITES = markByReels(Object.values(files).map((m) => m.default as Site), 2);
