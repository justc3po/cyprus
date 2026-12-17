// /data/cyprus-climate.csv — the typical weather of every place by month, the same numbers the pages show.
// One row per place and month. Licence: ODbL 1.0 (the place list comes from OpenStreetMap); the climate values
// are derived from Open-Meteo (ECMWF, CC BY 4.0) and calibrated to Cyprus Department of Meteorology station normals.
import type { APIRoute } from "astro";
import { PLACES, val, latOf, lonOf } from "../../lib/climate";

const KIND = { 1: "village", 2: "town", 3: "city" } as const;
const r1 = (v: number | null) => (v == null ? "" : String(Math.round(v * 10) / 10));
const q = (s: string) => (/[",\n]/.test(s) ? `"${s.replace(/"/g, '""')}"` : s);

export const GET: APIRoute = () => {
  const head = ["slug", "name_en", "name_el", "kind", "lat", "lon", "elevation_m", "month", "day_temp_c", "night_temp_c", "sea_temp_c", "rain_days", "rain_mm", "humidity_pct", "uv_index"];
  const rows = PLACES.flatMap((p) => [...Array(12).keys()].map((m) => [
    p.slug, q(p.en), q(p.el), KIND[p.kind], latOf(p).toFixed(4), lonOf(p).toFixed(4), String(p.alt), String(m + 1),
    r1(val(p, m, "tx")), r1(val(p, m, "tn")), r1(val(p, m, "sea")), r1(val(p, m, "rd")), r1(val(p, m, "pr")), r1(val(p, m, "rh")), r1(val(p, m, "uv")),
  ].join(",")));
  return new Response([head.join(","), ...rows].join("\n") + "\n", { headers: { "Content-Type": "text/csv; charset=utf-8" } });
};
