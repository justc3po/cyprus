// Portal home page: dictionaries per language (src/i18n/portal/<lang>.ts) and the photos it shows.
import { D, type Lang } from "../i18n";
import type { PortalDict } from "../i18n/portal/en";

const mods = import.meta.glob<Record<string, PortalDict>>("../i18n/portal/[a-z][a-z].ts", { eager: true });
export const P = {} as Record<Lang, PortalDict>;
for (const [path, mod] of Object.entries(mods)) {
  const code = path.match(/\/([a-z]{2})\.ts$/)![1] as Lang;
  if (D[code]) P[code] = mod[`portal${code[0].toUpperCase()}${code[1]}`];
}
/** The home page in a language without its own dictionary falls back to English texts. */
export const pt = (lang: Lang) => P[lang] ?? P.en;
