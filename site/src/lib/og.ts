// Social preview cards (1200×630 PNG) rendered at build time with satori (layout → SVG) and sharp (SVG → PNG).
// One card per page and language; fonts are the site's own (Archivo for Latin headings, Inter for Cyrillic and body).
import satori from "satori";
import sharp from "sharp";
import { readFileSync } from "node:fs";
import { createRequire } from "node:module";
import { T, ISLAND_MINI as I, PLACES, val, fmt, nm, colorFor, islandMonth, type Lang, type Place } from "./climate";

const require = createRequire(import.meta.url);
const font = (pkg: string, file: string) => readFileSync(require.resolve(`${pkg}/files/${file}`));
// Each script is its own family name: satori falls back from one family to the next per glyph, in the order of fontFamily.
const f = (name: string, pkg: string, file: string, weight: 500 | 700 | 800) => ({ name, data: font(pkg, file), weight, style: "normal" as const });
const FONTS = [
  f("Archivo", "@fontsource/archivo", "archivo-latin-800-normal.woff", 800),
  f("ArchivoExt", "@fontsource/archivo", "archivo-latin-ext-800-normal.woff", 800),
  ...([500, 700] as const).flatMap((w) => [
    f("Inter", "@fontsource/inter", `inter-latin-${w}-normal.woff`, w),
    f("InterExt", "@fontsource/inter", `inter-latin-ext-${w}-normal.woff`, w),
    f("InterCyr", "@fontsource/inter", `inter-cyrillic-${w}-normal.woff`, w),
    f("InterGreek", "@fontsource/inter", `inter-greek-${w}-normal.woff`, w),
    f("Heebo", "@fontsource/heebo", `heebo-hebrew-${w}-normal.woff`, w),
  ]),
];
const BODY = "Inter, InterExt, InterCyr, InterGreek, Heebo", DISPLAY = `Archivo, ArchivoExt, ${BODY}`;
const INK = "#10212b", BG = "#f4f7f8", MUTED = "#566a74", BAND = "#f2a35e", SEA = "#2b7fb8";

type Node = { type: string; props: Record<string, unknown> };
const h = (type: string, style: Record<string, unknown>, ...children: (Node | string | null | false)[]): Node =>
  ({ type, props: { style: { display: "flex", ...style }, children: children.filter((c) => c !== null && c !== false) } });

function island(dot?: Place) {
  const W = 400, k = W / I.w, H = Math.round(I.h * k);
  const d = dot ? `<circle cx="${(dot.x - I.x0) * k}" cy="${(dot.y - I.y0) * k}" r="13" fill="${INK}" stroke="#fff" stroke-width="5"/>` : "";
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}" viewBox="0 0 ${W} ${H}"><path d="${I.d}" transform="scale(${k})" fill="${BAND}" stroke="${BAND}" stroke-width="${6 / k}" stroke-linejoin="round"/>${d}</svg>`;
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
        h("div", { fontSize: 24, fontWeight: 500, color: MUTED, letterSpacing: 3 }, upper(kicker, lang)),
        h("div", { fontSize: title.length > 18 ? 60 : title.length > 12 ? 72 : 88, fontFamily: DISPLAY, fontWeight: 800, color: INK, lineHeight: 1.04, letterSpacing: -1 }, title),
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
  const { R, statsFor, pageNames } = await import("./rental");
  const { BY_SLUG } = await import("./climate");
  const r = R[lang], t = T[lang];
  const { h1 } = pageNames(lang, p, (s) => (BY_SLUG.get(s) ? nm(BY_SLUG.get(s)!, lang) : s));
  const st = p.kind === "guide" ? null : statsFor(lang, p);
  const bottom = st
    ? h("div", { gap: 28 }, stat(fmt(st.count, lang), r.ui.stats.cars, BAND), stat(`€${st.from}`, r.ui.stats.from, SEA), stat(st.noDeposit, r.ui.stats.noDeposit, "#7fa9c9"), stat(st.automatic, r.ui.stats.automatic, "#9b5fc0"))
    : h("div", {});
  const dot = p.place ? BY_SLUG.get(p.place) : undefined;
  return render(frame(lang, `${t.country} · ${r.nav}`, h1, st ? r.ui.statsH(p.city ? (dot ? nm(dot, lang) : h1) : t.country) : r.ui.guidesH, bottom, dot));
}

/** Restaurant pages: name (or the hub title), what kind of place it is, the year it opened and and how many Instagram posts the page shows. */
export async function foodCard(p: import("./food").FoodPage, lang: Lang) {
  const { F } = await import("./food");
  const { BY_SLUG } = await import("./climate");
  const f = F[lang], r = p.r, dot = BY_SLUG.get("ayia-napa");
  const town = dot ? nm(dot, lang) : "Ayia Napa";
  const bottom = r
    ? h("div", { gap: 28 }, ...(r.since ? [stat(String(r.since), f.ui.since, BAND)] : []), stat(String(r.posts.length), "Instagram", "#c13584"))
    : h("div", { gap: 28 }, stat(String((await import("../data/food")).FOOD.length), f.nav, BAND));
  return render(frame(lang, `${town} · ${f.nav}`, r ? r.name : f.hub.h1, r ? f.r[r.slug].kicker : f.hub.listH, bottom, dot));
}
