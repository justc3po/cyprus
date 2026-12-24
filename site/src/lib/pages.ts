// URLs of the site's own text pages (outside the climate data).
import { prefix, type Lang } from "./climate";
export const urlMethod = (lang: Lang) => `${prefix(lang)}/weather/methodology/`;
export const urlAbout = (lang: Lang) => `${prefix(lang)}/about/`;
export const urlPrivacy = (lang: Lang) => `${prefix(lang)}/privacy/`;
export const urlSea = (lang: Lang) => `${prefix(lang)}/weather/sea-temperature/`;
export const urlBest = (lang: Lang) => `${prefix(lang)}/weather/best-time-to-visit/`;
