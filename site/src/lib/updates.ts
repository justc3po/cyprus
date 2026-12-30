// "Site updates" page (/updates/): the dictionary per language, the list and the links of each update.
// Published only when every language of the site has a dictionary (UPDATES_ON), so hreflang is always complete.
import { prefix, T, urlHome, type Lang } from "./climate";
import { urlMethod } from "./pages";
import { R as RENT, urlRent } from "./rental";
import { F as FOOD, urlFood } from "./food";
import { CF, CAFE_PAGES, urlCafes } from "./cafes";
import { B as BIKES, RULES, urlBikes, urlRules } from "./bikes";
import { SP, SPA_PAGES, urlSpa } from "./spa";
import { DP, DP_PAGES, urlDp } from "./daypass";
import { PL, SPOTS_PUB, urlPlaces } from "./places";
import { HK, HIKES_PUB, urlHikes } from "./hikes";
import { BE, BEACH_PAGES, urlBeaches } from "./beaches";
import { WI, WINERY_PAGES, urlWineries } from "./wineries";
import { BC, CLUB_PAGES, urlClubs } from "./beachclubs";
import { WP, PARK_PAGES, urlParks } from "./waterparks";
import { GO, GOLF_PAGES, urlGolf, urlHowTo } from "./golf";
import { RB, ROOF_PAGES, urlRoofs } from "./rooftops";
import { BB, BEER_PAGES, urlBeer } from "./beer";
import { NT, NIGHT_PAGES, urlNight } from "./night";
import { DV, DIVE_PAGES, urlDiving, urlDiveGuide } from "./diving";
import { HO, STAYS, urlHotels } from "./hotels";
import { GD, GUIDES, urlGuides, urlGuide, gdt } from "./guides";
import { LANGS } from "../i18n";
import { UPDATES_TEXT, type UpdatesDict } from "../i18n/updates";
import { UPDATES, type Update, type UpdateLink } from "../data/updates";

export const U = UPDATES_TEXT as Record<Lang, UpdatesDict>;
export const UPDATES_ON = LANGS.every((l) => U[l.code] && UPDATES.every((u) => U[l.code].items[u.id]));
export const urlUpdates = (lang: Lang) => `${prefix(lang)}/updates/`;

/** Links of one update in a language: only sections that exist in it. */
export function updateLinks(u: Update, lang: Lang): { href: string; label: string }[] {
  const t = T[lang];
  const one = (k: UpdateLink) => {
    switch (k) {
      case "weather": return { href: urlHome(lang), label: t.weather };
      case "method": return { href: urlMethod(lang), label: t.ui.links.method };
      case "rent": return RENT[lang] ? { href: urlRent(lang), label: RENT[lang].nav } : null;
      case "food": return FOOD[lang] ? { href: urlFood(lang), label: FOOD[lang].nav } : null;
      case "cafes": return CF[lang] && CAFE_PAGES.length ? { href: urlCafes(lang), label: CF[lang].nav } : null;
      case "bikes": return BIKES[lang] ? { href: urlBikes(lang), label: BIKES[lang].nav } : null;
      case "hotels": return HO[lang] && STAYS.length ? { href: urlHotels(lang), label: HO[lang].nav } : null;
      case "daypass": return DP[lang] && DP_PAGES.length ? { href: urlDp(lang), label: DP[lang].nav } : null;
      case "places": return PL[lang] && SPOTS_PUB.length ? { href: urlPlaces(lang), label: PL[lang].nav } : null;
      case "hikes": return HK[lang] && HIKES_PUB.length ? { href: urlHikes(lang), label: HK[lang].nav } : null;
      case "rules": return BIKES[lang] && RULES ? { href: urlRules(lang), label: BIKES[lang].rules.crumb } : null;
      case "spa": return SP[lang] && SPA_PAGES.length ? { href: urlSpa(lang), label: SP[lang].nav } : null;
      case "beaches": return BE[lang] && BEACH_PAGES.length ? { href: urlBeaches(lang), label: BE[lang].nav } : null;
      case "wineries": return WI[lang] && WINERY_PAGES.length ? { href: urlWineries(lang), label: WI[lang].nav } : null;
      case "clubs": return BC[lang] && CLUB_PAGES.length ? { href: urlClubs(lang), label: BC[lang].nav } : null;
      case "parks": return WP[lang] && PARK_PAGES.length ? { href: urlParks(lang), label: WP[lang].nav } : null;
      case "golf": return GO[lang] && GOLF_PAGES.length ? { href: urlGolf(lang), label: GO[lang].nav } : null;
      case "night": return NT[lang] && NIGHT_PAGES.length ? { href: urlNight(lang), label: NT[lang].nav } : null;
      case "beer": return BB[lang] && BEER_PAGES.length ? { href: urlBeer(lang), label: BB[lang].nav } : null;
      case "rooftops": return RB[lang] && ROOF_PAGES.length ? { href: urlRoofs(lang), label: RB[lang].nav } : null;
      case "diving": return DV[lang] && DIVE_PAGES.length ? { href: urlDiving(lang), label: DV[lang].nav } : null;
      case "dive-guide": return DV[lang] && DIVE_PAGES.length ? { href: urlDiveGuide(lang), label: DV[lang].guide.crumb } : null;
      case "golf-guide": return GO[lang] && GOLF_PAGES.length ? { href: urlHowTo(lang), label: GO[lang].guide.crumb } : null;
      case "guides": return GD[lang] && GUIDES.length ? { href: urlGuides(lang), label: GD[lang].nav } : null;
      case "pitsilia-wine": case "luxury-hotels": case "sea-turtles": case "paphos-sunsets": case "photo-spots": case "most-beautiful-beaches": case "mountain-places": case "cleanest-water-in-europe": case "design-hotels": case "design-restaurants": case "heated-pool-hotels": case "flamingos": case "christmas-villages": case "minthis": case "michelin-hotels": case "omodos-24-hours": case "paphos-5-days": case "steakhouses": case "best-beach-clubs": case "parties-in-cyprus": { const g = GUIDES.find((q) => q.slug === k); return g ? { href: urlGuide(lang, g), label: gdt(g, lang).crumb } : null; }
    }
  };
  return u.links.map(one).filter((x): x is { href: string; label: string } => !!x);
}

/** Updates grouped by date, newest first. */
export const UPDATE_DAYS = UPDATES.reduce<{ date: string; items: Update[] }[]>((days, u) => {
  const last = days[days.length - 1];
  if (last?.date === u.date) last.items.push(u); else days.push({ date: u.date, items: [u] });
  return days;
}, []);
