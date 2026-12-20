# Car rental snapshot (`src/data/rental.json`)

The car rental section shows the live Localrent widget (`<lr-whitelabel>`, affiliate 2777, country 117) and, inside
it, a snapshot of real offers: the cheapest cars, counts (no deposit, no credit card, automatic, free cancellation,
city delivery, by class) and the cheapest price per day by month, for Larnaca, Paphos, Limassol, Ayia Napa, Protaras,
Nicosia and the Larnaca (LCA) and Paphos (PFO) airports.

**Source:** the official Localrent connector (MCP tools `search_cars`, `get_filters`, `search_locations`), not the
public search API with the signature taken from the widget bundle (Praslin's `sync-fleet.mjs`): that key was never
issued to us.

**Refresh:** ask Claude to "refresh the rental snapshot". It repeats the collection with the connector:
for each city a 7-day search ~6 weeks ahead (24 cheapest offers + counts with `limit: 1`), the airports with
`pickup_place_id`, and 12 monthly searches from the 15th. Same JSON shape; then build and deploy.

**Typical prices** (`stats` per town, `priceGrid`/`quartiles`/`depositGrid` per airport): counts with `cost_max`
at €15, 20, 25, 30, 35, 40, 50, 60, 80, 100, 150 a day, then bisection to the whole euro for p25 / median / p75;
`max_deposit` at €0–2,000; `min_year` from 2015; `insurance` cdw / super_cdw / full_coverage; `unlimited_mileage`;
`gearbox` manual and automatic (median); `classes: compact` (median); a week from 15 August (grid + quartiles).
All with `limit: 1` (only `count` is needed). Full collection brief: `scripts/rental/brief.md` (update its dates before a refresh).
`deepFor` in `src/lib/rental.ts` turns these counts into the page numbers (island: grids summed over towns,
quantiles interpolated between steps).

Months with fewer than a quarter of a town's usual offers are shown as "—" (`monthsFor` in `src/lib/rental.ts`):
far-ahead months come back with a handful of early-publishing companies and an inflated cheapest price.

City ids: Larnaca 136221 (airport place 7052), Paphos 63951 (airport 7053), Limassol 76541, Ayia Napa 351291,
Protaras 548914, Nicosia 71771.
