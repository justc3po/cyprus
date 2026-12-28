// Hotel pages: which are published and where they live. Kept apart from lib/hotels.ts so that the places to visit can
// send a hotel's place to its page here without importing the whole hotel list (lib/hotels imports lib/places).
import { prefix, type Lang } from "./climate";
import { LANGS } from "../i18n";
import { ALL_SPOT_PAGES } from "../data/spots";
import { ALL_HOTEL_PAGES, DP_OF_PLACE, SPA_AT, type HotelPage } from "../data/hotels";

/** A page is published when it has a text in every language, or when it takes the text of its place's own page. */
const full = (h: HotelPage) => LANGS.every((l) => h.text[l.code]) || (!!h.place && !h.text.en && ALL_SPOT_PAGES.some((p) => p.id === h.place));
export const HOTEL_PAGES: HotelPage[] = ALL_HOTEL_PAGES.filter((h) => full(h) || (import.meta.env.DEV && (h.text.en || h.place)));
const BY_ID = new Map(HOTEL_PAGES.map((h) => [h.id, h]));
const BY_PLACE = new Map(HOTEL_PAGES.flatMap((h) => (h.place ? [[h.place, h] as const] : [])));
export const pageOf = (id: string) => BY_ID.get(id);
/** The hotel page that replaces a place's page in the places to visit. */
export const pageOfPlace = (placeId: string) => BY_PLACE.get(placeId);
/** The board plan of every hotel the research has covered, published or not (for the filter and the card). */
export const BOARD = new Map(ALL_HOTEL_PAGES.map((h) => [h.id, h.board.ai]));
export const urlStay = (lang: Lang, h: HotelPage) => `${prefix(lang)}/hotels/${h.slug}/`;
/** The hotel page of a day-pass hotel (its id is the day pass slug, or the place it shares an address with). */
export const pageOfDp = (slug: string) => pageOf(slug) ?? pageOf(Object.keys(DP_OF_PLACE).find((k) => DP_OF_PLACE[k] === slug) ?? "");
/** The hotel a page of another section is at (a restaurant, bar, beach club, spa or golf course inside it): from the
 * hotel's `more` list and its spa. "<kind>/<path>" as in a guide's Ref, e.g. "food/limassol/nerea". */
const AT = new Map<string, HotelPage>([
  ...HOTEL_PAGES.flatMap((h) => (h.more ?? []).map((r) => [`${r.kind}/${r.path}`, h] as const)),
  ...Object.entries(SPA_AT).flatMap(([id, spa]) => { const h = BY_ID.get(id); return h ? [[`spa/${spa}`, h] as const] : []; }),
]);
export const hotelAt = (kind: string, path: string) => AT.get(`${kind}/${path}`);
