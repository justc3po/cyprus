// URLs of the site's own text pages (outside the climate data).
import { prefix, type Lang } from "./climate";
export const urlMethod = (lang: Lang) => `${prefix(lang)}/weather/methodology/`;
export const urlPrivacy = (lang: Lang) => `${prefix(lang)}/privacy/`;
