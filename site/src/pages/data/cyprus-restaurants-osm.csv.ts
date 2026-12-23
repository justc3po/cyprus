// /data/cyprus-restaurants-osm.csv — places to eat and drink on OpenStreetMap by area of Cyprus (src/data/food-stats.json,
// made by scripts/food/osm-stats.py): kinds of place, restaurants by cuisine, chains and how complete the entries are.
// Data © OpenStreetMap contributors, Open Database License 1.0. Method: /restaurants/statistics/#method.
import type { APIRoute } from "astro";
import { AREAS, SOUTH, NORTH, ISLAND, FAMILIES, OSM_DATE, type Counts } from "../../lib/foodStats";

export const GET: APIRoute = () => {
  const head = ["area", "osm_relations", "places", "restaurants", "cafes", "fast_food", "bars_pubs", "other", "restaurants_with_cuisine", ...FAMILIES.map((f) => `cuisine_${f.replace(/[A-Z]/g, (c) => `_${c.toLowerCase()}`)}`), "chain_places", "chain_cafes", "with_opening_hours", "with_website", "with_phone", "osm_date"];
  const row = (name: string, rel: string, c: Counts) => [name, rel, c.places, c.restaurant, c.cafe, c.fastFood, c.bar, c.other, c.withCuisine, ...FAMILIES.map((f) => c.cuisine[f]), c.chain, c.cafeChain, c.hours, c.website, c.phone, OSM_DATE].map(String);
  const q = (s: string) => (/[",]/.test(s) ? `"${s.replace(/"/g, '""')}"` : s);
  const rows = [
    ...AREAS.map((a) => row(a.name, a.relations.join(" "), a)),
    row("South of the island", "", SOUTH), row("North of the island", "", NORTH), row("Cyprus", "", ISLAND),
  ];
  return new Response([head, ...rows].map((r) => r.map(q).join(",")).join("\n") + "\n", { headers: { "Content-Type": "text/csv; charset=utf-8" } });
};
