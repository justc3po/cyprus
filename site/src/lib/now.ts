// Client-side helpers for the live "now / today" weather: Open-Meteo forecast + marine APIs, icons and words.
// Runs in the browser (static site), so each visitor's own browser calls Open-Meteo. The words come from the page
// (data-w, built by nowWords.ts from the language's dictionary), so no dictionary is shipped to the browser.

const FORECAST = "https://api.open-meteo.com/v1/forecast";
const MARINE = "https://marine-api.open-meteo.com/v1/marine";
const TTL = 10 * 60 * 1000;

async function cached<T>(url: string): Promise<T> {
  const key = "om:" + url;
  try {
    const hit = JSON.parse(sessionStorage.getItem(key) || "null");
    if (hit && Date.now() - hit.at < TTL) return hit.v as T;
  } catch {}
  const r = await fetch(url);
  if (!r.ok) throw new Error(`HTTP ${r.status}`);
  const v = (await r.json()) as T;
  try { sessionStorage.setItem(key, JSON.stringify({ at: Date.now(), v })); } catch {}
  return v;
}

export interface Forecast {
  current: { time: string; temperature_2m: number; apparent_temperature: number; relative_humidity_2m: number; weather_code: number; wind_speed_10m: number; wind_direction_10m: number; wind_gusts_10m: number; precipitation: number; is_day: number; uv_index: number };
  hourly: { time: string[]; temperature_2m: number[]; weather_code: number[]; precipitation_probability: number[]; is_day: number[] };
  daily: { time: string[]; weather_code: number[]; temperature_2m_max: number[]; temperature_2m_min: number[]; precipitation_probability_max: number[]; precipitation_sum: number[]; uv_index_max: number[]; sunrise: string[]; sunset: string[] };
}
export interface Marine { current: { time: string; sea_surface_temperature: number | null; wave_height: number | null } }

export function forecast(lat: number, lon: number, alt: number) {
  const q = new URLSearchParams({
    latitude: lat.toFixed(3), longitude: lon.toFixed(3), elevation: String(alt), timezone: "Asia/Nicosia", forecast_days: "7", wind_speed_unit: "kmh",
    current: "temperature_2m,apparent_temperature,relative_humidity_2m,weather_code,wind_speed_10m,wind_direction_10m,wind_gusts_10m,precipitation,is_day,uv_index",
    hourly: "temperature_2m,weather_code,precipitation_probability,is_day",
    daily: "weather_code,temperature_2m_max,temperature_2m_min,precipitation_probability_max,precipitation_sum,uv_index_max,sunrise,sunset",
  });
  return cached<Forecast>(`${FORECAST}?${q}`);
}
export function marine(lat: number, lon: number) {
  const q = new URLSearchParams({ latitude: lat.toFixed(3), longitude: lon.toFixed(3), timezone: "Asia/Nicosia", current: "sea_surface_temperature,wave_height" });
  return cached<Marine>(`${MARINE}?${q}`);
}
/** Current conditions for several places in one request (Open-Meteo accepts comma-separated coordinates). */
export function currentMany(pts: { lat: number; lon: number; alt: number }[]) {
  const q = new URLSearchParams({
    latitude: pts.map((p) => p.lat.toFixed(3)).join(","), longitude: pts.map((p) => p.lon.toFixed(3)).join(","), elevation: pts.map((p) => p.alt).join(","),
    timezone: "Asia/Nicosia", forecast_days: "1", current: "temperature_2m,weather_code,is_day", daily: "temperature_2m_max,temperature_2m_min",
  });
  return cached<{ current: { time: string; temperature_2m: number; weather_code: number; is_day: number }; daily: { temperature_2m_max: number[]; temperature_2m_min: number[] } }[]>(`${FORECAST}?${q}`)
    .then((r) => (Array.isArray(r) ? r : [r]));
}

/* ---------- words ---------- */
/** Words for the live widgets, serialised into the page (see nowWords.ts). "{t}", "{h}", "{d}" are placeholders. */
export interface Words {
  feels: string; today: string; wind: string; gusts: string; kmh: string; hum: string; rain: string; mm: string; uv: string; waves: string; m: string;
  sun: string; hourly: string; week: string; nowH: string; dirs: string[]; uvw: string[]; max: string;
  rainNow: string; dry: string; error: string; retry: string; loading: string;
  updated: string; rainNext: [string, string]; wmo: Record<number, string>; locale: string; dec: string;
  /** per month: [about normal, warmer by {d}, cooler by {d}] */
  normal?: [string, string, string][];
}
export const wordsOf = (el: Element | null): Words => JSON.parse((el as HTMLElement | null)?.dataset.w ?? "{}");
export const wmoText = (c: number, w: Words) => w.wmo[c] ?? w.wmo[3];
export const dirName = (deg: number, w: Words) => w.dirs[Math.round(deg / 45) % 8];
export const uvWord = (u: number, w: Words) => w.uvw[u < 3 ? 0 : u < 6 ? 1 : u < 8 ? 2 : u < 11 ? 3 : 4];
export const t0 = (v: number) => `${Math.round(v)}`.replace("-", "−");
export const hhmm = (iso: string) => iso.slice(11, 16);
export function weekday(iso: string, w: Words) {
  const [y, m, d] = iso.slice(0, 10).split("-").map(Number);
  return new Intl.DateTimeFormat(w.locale, { weekday: "short" }).format(new Date(y, m - 1, d)).replace(".", "").replace(/^./, (ch) => ch.toUpperCase());
}

/* ---------- icons (inline SVG, 32×32) ---------- */
const CLOUD = (dy = 0, dx = 0) => `<path transform="translate(${dx} ${dy})" d="M9 25h14a5 5 0 0 0 .6-9.96A7 7 0 0 0 10.2 16 4.5 4.5 0 0 0 9 25z" fill="var(--cloud)" stroke="var(--cloud-edge)" stroke-width="1.2" stroke-linejoin="round"/>`;
const SUN = (cx: number, cy: number, r: number) => {
  const rays = [...Array(8).keys()].map((i) => {
    const a = (i * Math.PI) / 4, c = Math.cos(a), s = Math.sin(a);
    return `M${(cx + c * (r + 2.2)).toFixed(1)} ${(cy + s * (r + 2.2)).toFixed(1)}L${(cx + c * (r + 4.6)).toFixed(1)} ${(cy + s * (r + 4.6)).toFixed(1)}`;
  }).join("");
  return `<path d="${rays}" stroke="var(--band)" stroke-width="1.8" stroke-linecap="round"/><circle cx="${cx}" cy="${cy}" r="${r}" fill="var(--band)"/>`;
};
const MOON = (cx: number, cy: number, r: number) => {
  const x = (cx + 0.35 * r).toFixed(1), y1 = (cy - 0.94 * r).toFixed(1), y2 = (cy + 0.94 * r).toFixed(1);
  return `<path d="M${x} ${y1}A${r} ${r} 0 1 0 ${x} ${y2}A${r} ${r} 0 0 1 ${x} ${y1}z" fill="var(--moon)"/>`;
};
const DROPS = (n: number) => [10, 15, 20, 25].slice(0, n).map((x) => `<path d="M${x} 26.5l-1.4 3.2" stroke="var(--seaLine)" stroke-width="1.8" stroke-linecap="round"/>`).join("");
const FLAKES = `<g fill="var(--muted)"><circle cx="11" cy="28" r="1.3"/><circle cx="16" cy="29.5" r="1.3"/><circle cx="21" cy="28" r="1.3"/></g>`;
const BOLT = `<path d="M17 21l-4 6h3.4l-1.6 4.5 5-6.5h-3.4l1.6-4z" fill="#f2c14e" stroke="#c9922a" stroke-width=".6" stroke-linejoin="round"/>`;
const FOG = `<path d="M6 15h20M4 20h22M7 25h18" stroke="var(--muted)" stroke-width="2" stroke-linecap="round"/>`;

export function icon(code: number, day: boolean, size = 32) {
  let g: string;
  const sky = (cx: number, cy: number, r: number) => (day ? SUN(cx, cy, r) : MOON(cx, cy, r));
  if (code === 0) g = day ? SUN(16, 16, 6) : MOON(16, 16, 8);
  else if (code === 1 || code === 2) g = sky(code === 1 ? 12 : 11.5, code === 1 ? 11 : 11.5, code === 1 ? 5 : 4.5) + CLOUD(code === 1 ? 3 : 1, 2);
  else if (code === 3) g = CLOUD(-1, -1) + CLOUD(1, 2);
  else if (code === 45 || code === 48) g = FOG;
  else if (code >= 95) g = CLOUD(-4) + BOLT;
  else if ((code >= 71 && code <= 77) || code === 85 || code === 86) g = CLOUD(-4) + FLAKES;
  else if (code >= 51 && code <= 57) g = CLOUD(-4) + DROPS(2);
  else if (code >= 80) g = sky(11.5, 9.5, 4.2) + CLOUD(-3, 2) + DROPS(3);
  else if (code >= 61) g = CLOUD(-4) + DROPS(code === 61 ? 2 : code === 63 ? 3 : 4);
  else g = CLOUD();
  return `<svg viewBox="0 0 32 32" width="${size}" height="${size}" aria-hidden="true" focusable="false">${g}</svg>`;
}
export const isWet = (code: number) => (code >= 51 && code <= 67) || code >= 80;
