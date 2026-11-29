// Social preview cards (1200×630 PNG) rendered at build time with satori (layout → SVG) and sharp (SVG → PNG).
// One card per page and language; fonts are the site's own (Archivo for Latin headings, Inter for Cyrillic and body).
import satori from "satori";
import sharp from "sharp";
import { readFileSync } from "node:fs";
import { createRequire } from "node:module";
import { T, ISLAND_MINI as I, PLACES, val, fmt, nm, colorFor, islandMonth, type Lang, type Place } from "./climate";

const require = createRequire(import.meta.url);
const font = (pkg: string, file: string) => readFileSync(require.resolve(`${pkg}/files/${file}`));
const FONTS = [
  { name: "Archivo", data: font("@fontsource/archivo", "archivo-latin-800-normal.woff"), weight: 800 as const, style: "normal" as const },
  { name: "Inter", data: font("@fontsource/inter", "inter-latin-700-normal.woff"), weight: 700 as const, style: "normal" as const },
  { name: "InterCyr", data: font("@fontsource/inter", "inter-cyrillic-700-normal.woff"), weight: 700 as const, style: "normal" as const },
  { name: "Inter", data: font("@fontsource/inter", "inter-latin-500-normal.woff"), weight: 500 as const, style: "normal" as const },
  { name: "InterCyr", data: font("@fontsource/inter", "inter-cyrillic-500-normal.woff"), weight: 500 as const, style: "normal" as const },
];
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
  return h("div", { width: 1200, height: 630, boxSizing: "border-box", background: BG, padding: "48px 64px 44px", flexDirection: "column", fontFamily: "Inter, InterCyr" },
    h("div", { justifyContent: "space-between", alignItems: "flex-start", gap: 32 },
      h("div", { flexDirection: "column", gap: 12, flexShrink: 1 },
        h("div", { fontSize: 24, fontWeight: 500, color: MUTED, letterSpacing: 3, textTransform: "uppercase" }, kicker),
        h("div", { fontSize: title.length > 18 ? 60 : title.length > 12 ? 72 : 88, fontFamily: "Archivo, Inter, InterCyr", fontWeight: 800, color: INK, lineHeight: 1.04, letterSpacing: -1 }, title),
        h("div", { fontSize: 32, fontWeight: 500, color: INK, opacity: 0.85 }, sub),
      ),
      island(dot) as unknown as Node,
    ),
    h("div", { marginTop: "auto" }, bottom),
  );
}

const stat = (v: string, label: string, color: string) =>
  h("div", { flexDirection: "column", borderTop: `5px solid ${color}`, paddingTop: 10, minWidth: 190 },
    h("div", { fontSize: 58, fontFamily: "Archivo, Inter, InterCyr", fontWeight: 800, color: INK }, v),
    h("div", { fontSize: 24, fontWeight: 500, color: MUTED }, label));

export async function placeCard(p: Place, lang: Lang) {
  const R = lang === "ru";
  const tx = [...Array(12).keys()].map((m) => val(p, m, "tx"));
  const node = frame(lang, R ? "Кипр · погода" : "Cyprus · weather", nm(p, lang), R ? "Погода сейчас и по месяцам, °C днём" : "Weather now and by month, °C by day", bars(lang, tx), p);
  return render(node);
}
export async function monthCard(m: number, lang: Lang) {
  const R = lang === "ru", t = T[lang], i = islandMonth(m);
  const node = frame(lang, R ? "Погода на Кипре" : "Cyprus weather", t.monthName[m], R ? "Обычная погода на побережье" : "Typical weather on the coast",
    h("div", { gap: 36 }, stat(`${fmt(i.tx, lang)}°`, R ? "днём" : "by day", BAND), stat(`${fmt(i.tn, lang)}°`, R ? "ночью" : "at night", "#d6e0e4"), stat(`${fmt(i.sea, lang)}°`, R ? "море" : "sea", SEA), stat(fmt(i.rd, lang, 0), R ? "дней с дождём" : "rain days", "#7fa9c9")));
  return render(node);
}
export async function homeCard(lang: Lang) {
  const R = lang === "ru";
  const tx = [...Array(12).keys()].map((m) => islandMonth(m).tx);
  const node = frame(lang, R ? `${PLACES.length} городов и деревень` : `${PLACES.length} towns and villages`, R ? "Погода на Кипре" : "Cyprus weather",
    R ? "Сейчас и по месяцам · море · дожди" : "Now and by month · sea · rain", bars(lang, tx));
  return render(node);
}

async function render(node: Node) {
  const svg = await satori(node as never, { width: 1200, height: 630, fonts: FONTS });
  return sharp(Buffer.from(svg)).png({ palette: true, quality: 90, compressionLevel: 9 }).toBuffer();
}

export async function guideCard(key: "sea-temperature" | "best-time", lang: Lang) {
  const R = lang === "ru", M = [...Array(12).keys()];
  const node = key === "sea-temperature"
    ? frame(lang, R ? "Кипр · море" : "Cyprus · sea", R ? "Температура моря" : "Sea temperature", R ? "По месяцам и пляжам, °C" : "By month and beach, °C", bars(lang, M.map((m) => islandMonth(m).sea), "sea"))
    : frame(lang, R ? "Кипр · погода" : "Cyprus · weather", R ? "Когда ехать на Кипр" : "Best time to visit", R ? "Пляж, экскурсии и походы по месяцам" : "Beach, sightseeing and hiking by month", bars(lang, M.map((m) => islandMonth(m).tx)));
  return render(node);
}
