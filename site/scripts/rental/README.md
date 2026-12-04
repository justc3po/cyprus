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

Months with fewer than a quarter of a town's usual offers are shown as "—" (`monthsFor` in `src/lib/rental.ts`):
far-ahead months come back with a handful of early-publishing companies and an inflated cheapest price.

City ids: Larnaca 136221 (airport place 7052), Paphos 63951 (airport 7053), Limassol 76541, Ayia Napa 351291,
Protaras 548914, Nicosia 71771.
