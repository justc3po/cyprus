// "About" page (/about/): dictionary per language; published only when every language has one (complete hreflang).
import type { Lang } from "./climate";
import { LANGS } from "../i18n";
import { ABOUT_TEXT, type AboutDict } from "../i18n/about";
export { urlAbout } from "./pages";
export const A = ABOUT_TEXT as Record<Lang, AboutDict>;
export const ABOUT_ON = LANGS.every((l) => A[l.code]);
export const ISSUES = "https://github.com/justc3po/cyprus/issues";
