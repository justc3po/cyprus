# Cyprus car rental snapshot — collection brief

Use ONLY the Localrent connector tool `search_cars` (MCP server 16d81cef…, load it with ToolSearch
"select:mcp__16d81cef-5ba2-44f1-b4e7-643eabbc04ab__search_cars"). Never call localrent.com APIs directly, never use
curl/fetch, never use any Localrent GitLab. Always pass `locale: "en"`. Use `limit: 1` for every counting call
(you only need `count` and the first car's `price_per_day`); `limit: 24` only for the cheapest-cars list.

Main window: `pickup_date: "2027-01-29"`, `dropoff_date: "2027-02-05"` (7 days). Below "main" = these dates.
Prices: `price_per_day` (EUR, includes delivery). `cost_max: X` = cars with price per day ≤ X.

Write one JSON file per area to `<scratch folder>/rental/<slug>.json`
(create the folder with mkdir -p). Copy numbers exactly from tool results; never estimate or invent. If a call fails,
retry once, then put `null` and note it in `"notes"`.

## A. Base (same shape as today's site data)
- `count`, `minDay`: main search, no filters (count, first car price_per_day).
- `counts`: for each of `noDeposit` (no_deposit:true), `noCreditCard` (no_credit_card:true), `automatic`
  (gearbox automatic), `manual` (gearbox manual), `freeCancel` (free_cancellation:true), `cityDelivery`
  (city_delivery:true): `{ "count": n, "from": first car price_per_day }` (`null` if count 0).
- `classes`: for each of compact, family, suv, premium, minivan, cabriolet (classes:[x]): `{count, from}`.
- `months`: 12 searches, pickup the 15th of each month Jan…Dec 2027, dropoff +7 days (e.g. 2027-01-15 → 2027-01-22,
  2027-02-15 → 2027-02-22): `[{ "month": 0..11, "pickup": "2027-MM-15", "count": n, "minDay": first car price }]`.
- `cars`: main search, `limit: 24`, default sort. For each car:
  `{ id, name, year, seats, transmission, pricePerDay: price_per_day, priceTotal: price_total, deposit,
     creditCard: credit_card_required, cashDeposit: deposit_cash_payment, freeCancel: free_cancellation,
     cityDelivery: free_city_delivery, photo, placeId: pickup_place_id, insurance: insurance.slug or null }`.
  Copy photo URLs character for character.

## B. Deeper statistics (main window unless said otherwise)
Price grid G = [15, 20, 25, 30, 35, 40, 50, 60, 80, 100, 150].
- `priceGrid`: `{ "15": count with cost_max 15, "20": …, … }` for every value of G.
- `quartiles`: p25, median, p75 of price per day, each to €1: the smallest whole euro X with
  count(cost_max X) ≥ q·count (q = 0.25, 0.5, 0.75). Find X by bisection between the two grid values that bracket
  it (whole euros). Record `{ "p25": X, "median": X, "p75": X }`.
- `depositGrid`: counts with `max_deposit` D for D in [0, 200, 300, 400, 500, 600, 800, 1000, 1500, 2000].
- `yearGrid`: counts with `min_year` Y for Y in [2015, 2018, 2020, 2022, 2023, 2024, 2025].
- `insurance`: counts with `insurance:["cdw"]`, `["super_cdw"]`, `["full_coverage"]` separately.
- `unlimitedMileage`: count with `unlimited_mileage:true`.
- `manual`: with `gearbox:"manual"`: `count`, its `priceGrid` (same G) and its `median` (same bisection), only
  if count ≥ 20, else `median: null`.
- `automatic`: with `gearbox:"automatic"`: `count` and `median` (bisection; you may start from the overall grid).
- `compact`: with `classes:["compact"]`: `count` and `median`.
- `august`: pickup 2027-08-15, dropoff 2027-08-22: `count`, `priceGrid` (G) and `quartiles` as above.

## C. Airport (only for the slugs that have one)
Same main dates plus `pickup_place_id` (and `dropoff_place_id`, same value):
`airport: { placeId, name, count, minDay, counts: {noCreditCard, noDeposit, automatic} (as in A),
 cars: 24 cheapest (as in A), priceGrid, quartiles, depositGrid }`.
Name: Larnaca → "Larnaca International Airport (LCA)", place 7052; Paphos → "Paphos International Airport (PFO)", place 7053.

## Output
```json
{ "slug": "...", "id": <city_id>, "name": "...", "fetched": "2026-12-17",
  "window": {"pickup":"2027-01-29","dropoff":"2027-02-05","days":7},
  "count": …, "minDay": …, "counts": {…}, "classes": {…}, "months": […], "cars": […],
  "stats": { "priceGrid":…, "quartiles":…, "depositGrid":…, "yearGrid":…, "insurance":…, "unlimitedMileage":…,
             "manual":…, "automatic":…, "compact":…, "august":… },
  "airport": {…} (only if applicable), "notes": [] }
```
Check the file parses (`python3 -m json.tool`). Report back in 5 lines: file paths, the main count and median per
area, and anything odd (e.g. a grid that is not non-decreasing, a count of 0).
