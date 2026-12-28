// The "Hidden gem" plate (data/gems.ts): its words if any of the keys of a card is listed, else nothing.
import type { Lang } from "./climate";
import { GEMS } from "../data/gems";
import { CW } from "../i18n/cards";
export const gemOf = (lang: Lang, ...keys: string[]) => (keys.some((k) => GEMS.has(k)) ? CW[lang].gem : undefined);
