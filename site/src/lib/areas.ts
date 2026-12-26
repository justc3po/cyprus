// Short names of the areas the sections group their places by (chips, tables, home page links), in every language: the
// weather section's name of the town. Latchi has no weather page of its own (its weather is Polis), so its name is here.
import { BY_SLUG, nm, type Lang } from "./climate";

const LATCHI: Record<Lang, string> = { en: "Latchi", el: "Λατσί", ru: "Латчи", he: "לאצ'י", pl: "Latchi", de: "Latchi", sv: "Latchi", ro: "Latchi", fr: "Latchi", hu: "Latchi" };
const one = (slug: string, lang: Lang) => { if (slug === "latchi") return LATCHI[lang]; const p = BY_SLUG.get(slug); return p ? nm(p, lang) : ""; };
/** `also`: a second town the area covers, so its name does not hide half of it ("Ayia Napa · Protaras"). */
export const areaLabel = (a: { slug: string; name: string }, lang: Lang, also: string[] = []) =>
  [a.slug, ...also].map((s) => one(s, lang)).filter(Boolean).join(" · ") || a.name;
