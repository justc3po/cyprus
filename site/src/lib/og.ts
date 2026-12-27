// Social preview cards (1200×630 PNG) rendered at build time with satori (layout → SVG) and sharp (SVG → PNG).
// One card per page and language, in the site's look: cream card, condensed caps title in green, mustard island;
// the portal home gets its photo card. Fonts are the site's own (Fira Sans Condensed for titles, Inter for the rest).
import satori from "satori";
import sharp from "sharp";
import { readFileSync } from "node:fs";
import { createRequire } from "node:module";
import { T, ISLAND_MINI as I, PLACES, val, fmt, nm, colorFor, islandMonth, latOf, lonOf, type Lang, type Place } from "./climate";

const require = createRequire(import.meta.url);
const font = (pkg: string, file: string) => readFileSync(require.resolve(`${pkg}/files/${file}`));
// Each script is its own family name: satori falls back from one family to the next per glyph, in the order of fontFamily.
const f = (name: string, pkg: string, file: string, weight: 500 | 700 | 800) => ({ name, data: font(pkg, file), weight, style: "normal" as const });
const FONTS = [
  f("Fira", "@fontsource/fira-sans-condensed", "fira-sans-condensed-latin-800-normal.woff", 800),
  f("FiraExt", "@fontsource/fira-sans-condensed", "fira-sans-condensed-latin-ext-800-normal.woff", 800),
  f("FiraCyr", "@fontsource/fira-sans-condensed", "fira-sans-condensed-cyrillic-800-normal.woff", 800),
  f("FiraGreek", "@fontsource/fira-sans-condensed", "fira-sans-condensed-greek-800-normal.woff", 800),
  ...([500, 700] as const).flatMap((w) => [
    f("Inter", "@fontsource/inter", `inter-latin-${w}-normal.woff`, w),
    f("InterExt", "@fontsource/inter", `inter-latin-ext-${w}-normal.woff`, w),
    f("InterCyr", "@fontsource/inter", `inter-cyrillic-${w}-normal.woff`, w),
    f("InterGreek", "@fontsource/inter", `inter-greek-${w}-normal.woff`, w),
    f("Heebo", "@fontsource/heebo", `heebo-hebrew-${w}-normal.woff`, w),
  ]),
];
const BODY = "Inter, InterExt, InterCyr, InterGreek, Heebo", DISPLAY = `Fira, FiraExt, FiraCyr, FiraGreek, ${BODY}`;
const INK = "#221a17", BG = "#f7f3ea", MUTED = "#6a6058", BAND = "#e8924a", SEA = "#2b7fb8", GREEN = "#1f6b5c", MUSTARD = "#dba63f", SUN = "#f6e85a";

type Node = { type: string; props: Record<string, unknown> };
const h = (type: string, style: Record<string, unknown>, ...children: (Node | string | null | false)[]): Node =>
  ({ type, props: { style: { display: "flex", ...style }, children: children.filter((c) => c !== null && c !== false) } });

function island(dot?: Place) {
  const W = 400, k = W / I.w, H = Math.round(I.h * k);
  const d = dot ? `<circle cx="${(dot.x - I.x0) * k}" cy="${(dot.y - I.y0) * k}" r="13" fill="${INK}" stroke="#fff" stroke-width="5"/>` : "";
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}" viewBox="0 0 ${W} ${H}"><path d="${I.d}" transform="scale(${k})" fill="${MUSTARD}" stroke="${MUSTARD}" stroke-width="${6 / k}" stroke-linejoin="round"/>${d}</svg>`;
  return { type: "img", props: { src: `data:image/svg+xml;base64,${Buffer.from(svg).toString("base64")}`, width: W, height: H, style: { width: W, height: H, flexShrink: 0 } } };
}

function bars(lang: Lang, values: (number | null)[], metric: "tx" | "sea" = "tx") {
  const t = T[lang];
  return h("div", { alignItems: "flex-end", gap: 10 },
    ...values.map((v, m) => h("div", { flexDirection: "column", alignItems: "center", gap: 6, width: 44 },
      h("div", { fontSize: 20, fontWeight: 700, color: INK }, fmt(v, lang)),
      h("div", { width: 34, height: Math.max(8, ((v ?? 0) / 40) * 120), borderRadius: 6, background: colorFor(metric, v) }),
      h("div", { fontSize: 17, fontWeight: 500, color: MUTED }, t.months[m].slice(0, 3)),
    )));
}

function frame(lang: Lang, kicker: string, title: string, sub: string, bottom: Node, dot?: Place) {
  return h("div", { width: 1200, height: 630, boxSizing: "border-box", background: BG, padding: "48px 64px 44px", flexDirection: "column", fontFamily: BODY },
    h("div", { justifyContent: "space-between", alignItems: "flex-start", gap: 32 },
      h("div", { flexDirection: "column", gap: 12, flexShrink: 1 },
        h("div", { fontSize: 26, fontFamily: DISPLAY, fontWeight: 800, color: MUTED, letterSpacing: 3 }, upper(kicker, lang)),
        h("div", { fontSize: title.length > 22 ? 68 : title.length > 14 ? 82 : 104, fontFamily: DISPLAY, fontWeight: 800, color: GREEN, lineHeight: 0.95 }, upper(title, lang)),
        h("div", { fontSize: 32, fontWeight: 500, color: INK, opacity: 0.85 }, sub),
      ),
      island(dot) as unknown as Node,
    ),
    h("div", { marginTop: "auto" }, bottom),
  );
}

// Capitals: Greek drops the accent (tonos) in all-caps; Hebrew has no case.
const upper = (s: string, lang: Lang) => (lang === "el" ? s.normalize("NFD").replace(/\u0301/g, "").normalize("NFC") : s).toLocaleUpperCase(lang);

const stat = (v: string, label: string, color: string) =>
  h("div", { flexDirection: "column", borderTop: `5px solid ${color}`, paddingTop: 10, minWidth: 180 },
    h("div", { fontSize: 58, fontFamily: DISPLAY, fontWeight: 800, color: INK }, v),
    h("div", { fontSize: 24, fontWeight: 500, color: MUTED }, label));

export async function placeCard(p: Place, lang: Lang) {
  const o = T[lang].og.place;
  const tx = [...Array(12).keys()].map((m) => val(p, m, "tx"));
  return render(frame(lang, o.kicker, nm(p, lang), o.sub, bars(lang, tx), p));
}
export async function monthCard(m: number, lang: Lang) {
  const t = T[lang], o = t.og.month, i = islandMonth(m);
  return render(frame(lang, o.kicker, t.monthName[m], o.sub,
    h("div", { gap: 28 }, stat(`${fmt(i.tx, lang)}°`, o.day, BAND), stat(`${fmt(i.tn, lang)}°`, o.night, "#d6e0e4"), stat(`${fmt(i.sea, lang)}°`, o.sea, SEA), stat(fmt(i.rd, lang, 0), o.rain, "#7fa9c9"), stat(fmt(i.uv, lang, 0), t.stat.uv, "#9b5fc0"))));
}
/** Portal home: the hero photo, the island's name across it and the line under it. */
export async function portalCard(lang: Lang) {
  const { pt } = await import("./portal");
  const photo = await sharp(`${process.cwd()}/src/assets/photos/hero-petra-tou-romiou.jpg`).resize(1200, 630, { fit: "cover", position: "centre" }).jpeg({ quality: 82 }).toBuffer().catch(() => null);
  const p = pt(lang), t = T[lang];
  return render(h("div", { width: 1200, height: 630, position: "relative", background: GREEN, fontFamily: BODY },
    photo ? { type: "img", props: { src: `data:image/jpeg;base64,${photo.toString("base64")}`, width: 1200, height: 630, style: { position: "absolute", top: 0, left: 0, width: 1200, height: 630 } } } as unknown as Node : null,
    h("div", { position: "absolute", top: 0, left: 0, width: 1200, height: 630, backgroundImage: "linear-gradient(to top, rgba(14,10,8,.7), rgba(14,10,8,.05) 60%)" }),
    h("div", { position: "absolute", left: 64, right: 64, bottom: 52, flexDirection: "column", gap: 6 },
      h("div", { fontSize: 30, fontFamily: DISPLAY, fontWeight: 800, color: SUN, letterSpacing: 4 }, upper(p.heroKicker, lang)),
      h("div", { fontSize: 250, fontFamily: DISPLAY, fontWeight: 800, color: "#fff", lineHeight: 0.8 }, upper(t.home, lang)),
      h("div", { fontSize: 32, fontWeight: 500, color: "#fff", marginTop: 18 }, p.heroSub),
    )));
}
export async function homeCard(lang: Lang) {
  const o = T[lang].og.home;
  const tx = [...Array(12).keys()].map((m) => islandMonth(m).tx);
  return render(frame(lang, o.kicker(PLACES.length), o.title, o.sub, bars(lang, tx)));
}

async function render(node: Node) {
  const svg = await satori(node as never, { width: 1200, height: 630, fonts: FONTS });
  return sharp(Buffer.from(svg)).png({ palette: true, quality: 90, compressionLevel: 9 }).toBuffer();
}

export async function guideCard(key: "sea-temperature" | "best-time", lang: Lang) {
  const og = T[lang].og, M = [...Array(12).keys()];
  const o = key === "sea-temperature" ? og.sea : og.best;
  return render(frame(lang, o.kicker, o.title, o.sub, key === "sea-temperature" ? bars(lang, M.map((m) => islandMonth(m).sea), "sea") : bars(lang, M.map((m) => islandMonth(m).tx))));
}

/** Car rental pages: title, the numbers from the search snapshot (none for guides). */
export async function rentCard(p: import("./rental").RentPage, lang: Lang) {
  const { R, statsFor, pageNames, isInfo } = await import("./rental");
  const { BY_SLUG } = await import("./climate");
  const r = R[lang], t = T[lang];
  const { h1 } = pageNames(lang, p, (s) => (BY_SLUG.get(s) ? nm(BY_SLUG.get(s)!, lang) : s));
  const st = isInfo(p) ? null : statsFor(lang, p);
  const bottom = st
    ? h("div", { gap: 28 }, stat(fmt(st.count, lang), r.ui.stats.cars, BAND), stat(`€${st.from}`, r.ui.stats.from, SEA), stat(st.noDeposit, r.ui.stats.noDeposit, "#7fa9c9"), stat(st.automatic, r.ui.stats.automatic, "#9b5fc0"))
    : h("div", {});
  const dot = p.place ? BY_SLUG.get(p.place) : undefined;
  return render(frame(lang, `${t.country} · ${r.nav}`, h1, st ? r.ui.statsH(p.city ? (dot ? nm(dot, lang) : h1) : t.country) : r.ui.guidesH, bottom, dot));
}

/** Restaurant pages: name (or the hub title), what kind of place it is, the year it opened and and how many Instagram posts the page shows. */
export async function foodCard(p: import("./food").FoodPage, lang: Lang) {
  const { F, RESTAURANTS, inTown, rt, tt } = await import("./food");
  const { BY_SLUG } = await import("./climate");
  const f = F[lang], r = p.kind === "r" ? p.r : null, town = p.kind === "town" || p.kind === "r" ? p.town : null;
  if (p.kind === "stats") {
    const { FS, SOUTH, num } = await import("./foodStats");
    const x = FS[lang]!;
    return render(frame(lang, `${T[lang].country} · ${f.nav}`, x.h1, "OpenStreetMap", h("div", { gap: 28 }, stat(num(SOUTH.places, lang), x.tiles.places, BAND), stat(num(SOUTH.restaurant, lang), x.tiles.restaurant, SEA))));
  }
  const dot = town?.weather ? BY_SLUG.get(town.weather) : undefined;
  const where = town ? (dot && town.weather === town.slug ? nm(dot, lang) : town.name) : T[lang].country;
  const bottom = r
    ? h("div", { gap: 28 }, ...(r.since ? [stat(String(r.since), f.ui.since, BAND)] : []), stat(String(r.posts.length), "Instagram", "#c13584"))
    : h("div", { gap: 28 }, stat(String(town ? inTown(town.slug).length : RESTAURANTS.length), f.nav, BAND));
  const title = r ? r.name : town ? tt(town, lang).h1 : f.index.h1;
  return render(frame(lang, `${where} · ${f.nav}`, title, r ? rt(r, lang).kicker : f.index.listH, bottom, dot));
}

/** Hotel day pass pages: hotel name (or the section title) and the adult price. */
export async function daypassCard(p: import("./daypass").DaypassPage, lang: Lang) {
  const { DP, HOTELS, ht, townName, eur, priceLabel } = await import("./daypass");
  const { BY_SLUG } = await import("./climate");
  const d = DP[lang], ho = p.kind === "h" ? p.h : null;
  const dot = ho ? BY_SLUG.get(ho.town) : undefined;
  const where = ho ? townName(ho.town, lang) : T[lang].country;
  const bottom = ho
    ? h("div", { gap: 28 }, stat(ho.price.adult != null ? eur(ho.price.adult, lang) : ho.price.pair != null ? priceLabel(ho, lang) : "—", d.ui.price, BAND))
    : h("div", { gap: 28 }, stat(String(HOTELS.length), d.index.cols.hotel, BAND));
  return render(frame(lang, `${where} · ${d.nav}`, ho ? ho.name : d.index.h1, ho ? ht(ho, lang).kicker : d.index.tableH, bottom, dot));
}

/** Places to visit: the page title, its areas and the number of places. */
export async function placesCard(p: import("./places").PlacesPage, lang: Lang) {
  const { PL, SPOTS_PUB, REGIONS, inRegion, st } = await import("./places");
  const d = PL[lang];
  if (p.kind === "s") {
    const x = st(p.s, lang), y = p.p.text[lang] ?? p.p.text.en!;
    return render(frame(lang, `${d.nav} · ${d.ui.regions[p.s.region]}`, x.name, x.kicker, h("div", { gap: 28 }, ...y.facts.filter((q) => q.v.length <= 16).slice(0, 3).map((q, i) => stat(q.v, q.k, [BAND, SEA, "#7fa9c9"][i]))), placeNear(p.s.lat, p.s.lng)));
  }
  const bottom = h("div", { gap: 28 }, stat(String(SPOTS_PUB.length), d.nav, BAND), stat(String(REGIONS.filter((r) => inRegion(r).length).length), (await import("./beaches")).BE[lang].index.areasH, SEA));
  return render(frame(lang, `${T[lang].country} · ${d.nav}`, d.index.h1, d.index.lead({ n: String(SPOTS_PUB.length) }).split(". ")[0] + ".", bottom));
}

export async function hikesCard(lang: Lang) {
  const { HK, HIKES_PUB, HREGIONS, hikesIn } = await import("./hikes");
  const d = HK[lang];
  const bottom = h("div", { gap: 28 }, stat(String(HIKES_PUB.length), d.nav, BAND), stat(String(HREGIONS.filter((r) => hikesIn(r).length).length), (await import("./beaches")).BE[lang].index.areasH, SEA));
  return render(frame(lang, `${T[lang].country} · ${d.nav}`, d.index.h1, d.index.lead({ n: String(HIKES_PUB.length) }).split(". ")[0] + ".", bottom));
}

/** Bike and quad rental pages: name (or the town / rules title), what the company rents and since when. */
export async function spaCard(p: import("./spa").SpaPage, lang: Lang) {
  const { SP, SPAS, inSTown, st, stt } = await import("./spa");
  const { BY_SLUG } = await import("./climate");
  const b = SP[lang], c = p.kind === "s" ? p.s : null, town = p.kind === "town" || p.kind === "s" ? p.town : null;
  const dot = town?.weather ? BY_SLUG.get(town.weather) : undefined;
  const where = town ? (dot && town.weather === town.slug ? nm(dot, lang) : town.name) : T[lang].country;
  const bottom = c
    ? h("div", { gap: 28 }, ...(c.since ? [stat(String(c.since), b.ui.since, BAND)] : []), ...(c.price ? [stat(c.price, b.ui.price, SEA)] : []))
    : h("div", { gap: 28 }, stat(String(town ? inSTown(town.slug).length : SPAS.length), b.index.listH, BAND));
  const title = c ? c.name : town ? stt(town, lang).h1 : b.index.h1;
  const sub = c ? st(c, lang).kicker : b.index.listH;
  return render(frame(lang, `${where} · ${b.nav}`, title, sub, bottom, dot));
}
/** The weather place nearest to a point: the island card marks it (a beach or a winery has its own coordinates). */
function placeNear(lat: number, lng: number) {
  const k = Math.cos((lat * Math.PI) / 180);
  return PLACES.reduce((best, q) => (Math.hypot((lonOf(q) - lng) * k, latOf(q) - lat) < Math.hypot((lonOf(best) - lng) * k, latOf(best) - lat) ? q : best));
}
/** Beach pages: name (or the area / section title), what it is like, its Blue Flag year and sand or pebbles. */
export async function beachesCard(p: import("./beaches").BeachPage, lang: Lang) {
  const { BE, BEACHES, BAREAS, inBArea, bet, bat, bareaName } = await import("./beaches");
  const { BY_SLUG } = await import("./climate");
  const b = BE[lang], c = p.kind === "b" ? p.b : null, area = p.kind === "area" || p.kind === "b" ? p.area : null;
  const dot = c ? placeNear(c.lat, c.lng) : area?.weather ? BY_SLUG.get(area.weather) : undefined;
  const where = area ? bareaName(area, lang) : T[lang].country;
  const bottom = c
    ? h("div", { gap: 28 }, stat(b.ui.surfaces[c.surface], b.ui.surface, BAND), ...(c.blueFlag ? [stat(String(c.blueFlag), b.ui.blueFlag, SEA)] : []))
    : h("div", { gap: 28 }, stat(String(area ? inBArea(area.slug).length : BEACHES.length), b.index.listH, BAND), ...(area ? [] : [stat(String(BAREAS.length), b.index.areasH, SEA)]));
  const title = c ? c.name : area ? bat(area, lang).h1 : b.index.h1;
  const sub = c ? bet(c, lang).kicker : b.portal.h;
  return render(frame(lang, `${where} · ${b.nav}`, title, sub, bottom, dot));
}
/** Winery pages: name (or the area / section title), what it is like, since when and the tasting price level. */
export async function wineriesCard(p: import("./wineries").WineryPage, lang: Lang) {
  const { WI, WINERIES, WAREAS, inWArea, wit, wat, wareaName } = await import("./wineries");
  const { BY_SLUG } = await import("./climate");
  const b = WI[lang], c = p.kind === "w" ? p.w : null, area = p.kind === "area" || p.kind === "w" ? p.area : null;
  const dot = c && c.lat != null && c.lng != null ? placeNear(c.lat, c.lng) : area?.weather ? BY_SLUG.get(area.weather) : undefined;
  const where = area ? wareaName(area, lang) : T[lang].country;
  const bottom = c
    ? h("div", { gap: 28 }, ...(c.since ? [stat(String(c.since), b.ui.since, BAND)] : []), ...(c.price ? [stat(c.price, b.ui.price, SEA)] : []))
    : h("div", { gap: 28 }, stat(String(area ? inWArea(area.slug).length : WINERIES.length), b.index.listH, BAND), ...(area ? [] : [stat(String(WAREAS.length), b.index.areasH, SEA)]));
  const title = c ? c.name : area ? wat(area, lang).h1 : b.index.h1;
  const sub = c ? wit(c, lang).kicker : b.portal.h;
  return render(frame(lang, `${where} · ${b.nav}`, title, sub, bottom, dot));
}
/** Beach club pages: name (or the area / section title), what it is like, the last sunbed price and since when. */
export async function clubsCard(p: import("./beachclubs").ClubPage, lang: Lang) {
  const { BC, CLUBS, CAREAS, inCArea, clt, cat, careaName, euro } = await import("./beachclubs");
  const { BY_SLUG } = await import("./climate");
  const b = BC[lang], c = p.kind === "c" ? p.c : null, area = p.kind === "area" || p.kind === "c" ? p.area : null;
  const dot = c && c.lat != null && c.lng != null ? placeNear(c.lat, c.lng) : area?.weather ? BY_SLUG.get(area.weather) : undefined;
  const where = area ? careaName(area, lang) : T[lang].country;
  const bottom = c
    ? h("div", { gap: 28 }, ...(c.bed?.eur != null ? [stat(euro(lang, c.bed.eur, c.bed.to), b.ui.beds, BAND)] : []), ...(c.since ? [stat(String(c.since), b.ui.since, SEA)] : []))
    : h("div", { gap: 28 }, stat(String(area ? inCArea(area.slug).length : CLUBS.length), b.index.listH, BAND), ...(area ? [] : [stat(String(CAREAS.length), b.index.areasH, SEA)]));
  const title = c ? c.name : area ? cat(area, lang).h1 : b.index.h1;
  const sub = c ? clt(c, lang).kicker : b.portal.h;
  return render(frame(lang, `${where} · ${b.nav}`, title, sub, bottom, dot));
}
/** Water park pages: name (or the section title), what it is like, the adult ticket and since when. */
export async function parksCard(p: import("./waterparks").ParkPage, lang: Lang) {
  const { WP, PARKS, LINKED, pat } = await import("./waterparks");
  const { euro } = await import("./beachclubs");
  const { BY_SLUG } = await import("./climate");
  const b = WP[lang], c = p.kind === "p" ? p.p : null, area = c ? BY_SLUG.get(c.area) : undefined;
  const dot = c && c.lat != null && c.lng != null ? placeNear(c.lat, c.lng) : undefined;
  const bottom = c
    ? h("div", { gap: 28 }, ...(c.tickets && !c.tickets.halfHour ? [stat(euro(lang, c.tickets.adult), b.index.cols.adult, BAND)] : []), ...(c.since ? [stat(String(c.since), b.ui.since, SEA)] : []))
    : h("div", { gap: 28 }, stat(String(PARKS.length + LINKED.length), b.nav, BAND));
  return render(frame(lang, `${area ? nm(area, lang) : T[lang].country} · ${b.nav}`, c ? c.name : b.index.h1, c ? pat(c, lang).kicker : b.portal.h, bottom, dot));
}
/** Hotels: one page, with the number of hotels and areas. */
export async function hotelsCard(lang: Lang) {
  const { HO, STAYS, STAY_AREAS } = await import("./hotels");
  const { BE } = await import("./beaches"); // its word for "areas", in the plural
  const d = HO[lang], bottom = h("div", { gap: 28 }, stat(String(STAYS.length), d.nav, BAND), stat(String(STAY_AREAS.length), BE[lang].index.areasH, SEA));
  return render(frame(lang, `${T[lang].country} · ${d.nav}`, d.index.h1, d.portal.d.replace("{n}", String(STAYS.length)), bottom));
}

/** Golf: the club's name and town, the price of 18 holes; the guide page and the section's front page have the count. */
export async function golfCard(p: import("./golf").GolfPage, lang: Lang) {
  const { GO, CLUBS, gt } = await import("./golf");
  const { euro } = await import("./beachclubs");
  const { BY_SLUG } = await import("./climate");
  const b = GO[lang], c = p.kind === "c" ? p.c : null, area = c ? BY_SLUG.get(c.area) : undefined;
  const dot = c ? placeNear(c.lat, c.lng) : undefined;
  const price = c?.fee ? (c.fee.low === c.fee.high ? euro(lang, c.fee.low) : `${euro(lang, c.fee.low)}–${euro(lang, c.fee.high)}`) : c?.from ? euro(lang, c.from.price) : "";
  const bottom = c
    ? h("div", { gap: 28 }, ...(price ? [stat(price, c.fee ? b.index.cols.fee : b.index.cols2.from, BAND)] : []), ...(c.since ? [stat(String(c.since), b.ui.since, SEA)] : []))
    : h("div", { gap: 28 }, stat(String(CLUBS.length), b.nav, BAND));
  return render(frame(lang, `${area ? nm(area, lang) : T[lang].country} · ${b.nav}`, c ? c.name : p.kind === "guide" ? b.guide.h1 : b.index.h1, c ? gt(c, lang).kicker : b.portal.h, bottom, dot));
}
/** Rooftop bars: the bar's name, its floor and whether it is open in winter; the section's front page has the count. */
export async function roofCard(p: import("./rooftops").RoofPage, lang: Lang) {
  const { RB, BARS, rt } = await import("./rooftops");
  const b = RB[lang], c = p.kind === "b" ? p.b : null, dot = c ? placeNear(c.lat, c.lng) : undefined;
  const bottom = c
    ? h("div", { gap: 28 }, ...(c.floor != null ? [stat(String(c.floor), b.ui.f.floor, BAND)] : []), stat(b.ui.winter1[c.winter], b.index.cols.winter, SEA))
    : h("div", { gap: 28 }, stat(String(BARS.length), b.nav, BAND));
  return render(frame(lang, `${c ? b.ui.areas[c.area] : T[lang].country} · ${b.nav}`, c ? c.name : b.index.h1, c ? rt(c, lang).kicker : b.portal.h, bottom, dot));
}
/** Diving: the site's name, its greatest depth; the guide page and the section's front page have the count. */
export async function diveCard(p: import("./diving").DivePage, lang: Lang) {
  const { DV, SITES, vt, siteName, levelName } = await import("./diving");
  const b = DV[lang], c = p.kind === "s" ? p.s : null, dot = c ? placeNear(c.lat, c.lng) : undefined;
  const bottom = c
    ? h("div", { gap: 28 }, stat(c.depth.min == null ? b.ui.depthTo(String(c.depth.max)) : b.ui.depth(String(c.depth.min), String(c.depth.max)), b.ui.f.depth, SEA), stat(levelName(c, lang), b.index.cols.level, BAND))
    : h("div", { gap: 28 }, stat(String(SITES.length), b.nav, SEA));
  return render(frame(lang, `${c ? b.ui.areas[c.area] : T[lang].country} · ${b.nav}`, c ? siteName(c, lang) : p.kind === "guide" ? b.guide.h1 : b.index.h1, c ? vt(c, lang).kicker : b.portal.h, bottom, dot));
}
/** Guides: the article's title and its first two facts; the list has the count. */
export async function guidesCard(p: import("./guides").GuidePage, lang: Lang) {
  const { GD, GUIDES, gdt } = await import("./guides");
  const b = GD[lang], g = p.kind === "g" ? p.g : null, x = g ? gdt(g, lang) : null;
  const bottom = h("div", { gap: 28 }, stat(String(g ? g.items.length : GUIDES.length), x ? x.crumb : b.nav, BAND));
  return render(frame(lang, `${T[lang].country} · ${b.nav}`, x ? x.h1 : b.index.h1, x ? x.kicker : b.portal.h, bottom));
}
export async function bikesCard(p: import("./bikes").BikePage, lang: Lang) {
  const { B, COMPANIES, inBTown, ct, bt, rlt } = await import("./bikes");
  const { BY_SLUG } = await import("./climate");
  const b = B[lang], c = p.kind === "c" ? p.c : null, town = p.kind === "town" || p.kind === "c" ? p.town : null;
  const dot = town?.weather ? BY_SLUG.get(town.weather) : undefined;
  const where = town ? (dot && town.weather === town.slug ? nm(dot, lang) : town.name) : T[lang].country;
  const bottom = c
    ? h("div", { gap: 28 }, ...(c.since ? [stat(String(c.since), b.ui.since, BAND)] : []), stat(String(c.vehicles.length), b.ui.vehicles, SEA))
    : p.kind === "rules" ? h("div", {}) : h("div", { gap: 28 }, stat(String(town ? inBTown(town.slug).length : COMPANIES.length), b.index.listH, BAND));
  const title = c ? c.name : town ? bt(town, lang).h1 : p.kind === "rules" ? rlt(lang).h : b.index.h1;
  const sub = c ? ct(c, lang).kicker : p.kind === "rules" ? b.index.rulesCta : b.index.listH;
  return render(frame(lang, `${where} · ${b.nav}`, title, sub, bottom, dot));
}
