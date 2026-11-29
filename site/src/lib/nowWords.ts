// Server side: the live widgets' words for one language, as plain JSON for a data-w attribute (now.ts reads it).
// Dictionary functions are rendered with placeholders ({t}, {h}, {d}) so the browser needs no dictionary code.
import { D, LI, type Lang } from "../i18n";
import type { Words } from "./now";

export function nowWords(lang: Lang, norms?: (string | null)[]): Words {
  const w = D[lang].now;
  const X = 777;
  return {
    feels: w.feels, today: w.today, wind: w.wind, gusts: w.gusts, kmh: w.kmh, hum: w.hum, rain: w.rain, mm: w.mm, uv: w.uv, waves: w.waves, m: D[lang].m,
    sun: w.sun, hourly: w.hourly, week: w.week, nowH: w.nowH, dirs: w.dirs, uvw: w.uvw, max: w.max,
    rainNow: w.rainNow, dry: w.dry, error: w.error, retry: w.retry, loading: w.loading,
    updated: w.updated("{t}"), rainNext: [w.rainNext("{h}", false), w.rainNext("{h}", true)], wmo: w.wmo,
    locale: LI[lang].locale, dec: LI[lang].dec,
    normal: norms?.map((n, m) => (n == null ? ["", "", ""] : [w.normal(0, m, n), w.normal(X, m, n).replace(String(X), "{d}"), w.normal(-X, m, n).replace(String(X), "{d}")])) as [string, string, string][] | undefined,
  };
}
