// /data/cyprus-car-rental.csv — the car rental snapshot by town and airport (src/data/rental.json): cars in the
// search, cheapest and typical (median, quartiles) price per day, the share of offers with each condition, the deposit
// and model year half of the cars stay within, and the typical price for a week in August. Method: /car-rental/methodology/.
import type { APIRoute } from "astro";
import { CITIES, FETCHED, WINDOW, TOWN_SLUGS, RENT_PAGES, deepFor } from "../../lib/rental";

const pct = (n: number | null | undefined, of: number) => (n == null || !of ? "" : String(Math.round((100 * n) / of)));

export const GET: APIRoute = () => {
  const head = ["area", "type", "cars", "from_eur_per_day", "p25_eur_per_day", "median_eur_per_day", "p75_eur_per_day", "august_median_eur_per_day", "automatic_median_eur_per_day", "manual_median_eur_per_day", "deposit_half_at_most_eur", "deposit_300_or_less_pct", "model_year_half_from", "no_deposit_pct", "no_credit_card_pct", "automatic_pct", "free_cancellation_pct", "delivery_pct", "search_date", "pickup_date", "rental_days"];
  const tail = [FETCHED, WINDOW.pickup, String(WINDOW.days)];
  const rows: string[][] = [];
  const v = (x: number | null | undefined) => (x == null ? "" : String(x));
  const deep = (slug: string) => { const d = deepFor(RENT_PAGES.find((p) => p.slug === slug)!); return d ? [d.p25, d.median, d.p75, d.august, d.automatic, d.manual, d.depositHalf, d.lowDeposit, d.yearHalf].map(v) : Array(9).fill(""); };
  for (const slug of TOWN_SLUGS) {
    const c = CITIES[slug], k = c.counts;
    rows.push([c.name, "town", String(c.count), String(c.minDay), ...deep(slug), pct(k.noDeposit?.count, c.count), pct(k.noCreditCard?.count, c.count), pct(k.automatic?.count, c.count), pct(k.freeCancel?.count, c.count), pct(k.cityDelivery?.count, c.count), ...tail]);
    const a = c.airport;
    if (a) rows.push([a.name.replace(/,/g, ""), "airport", String(a.count), String(a.minDay), ...deep(`${slug}-airport`), pct(a.counts?.noDeposit?.count, a.count), pct(a.counts?.noCreditCard?.count, a.count), pct(a.counts?.automatic?.count, a.count), "", "", ...tail]);
  }
  return new Response([head.join(","), ...rows.map((r) => r.join(","))].join("\n") + "\n", { headers: { "Content-Type": "text/csv; charset=utf-8" } });
};
