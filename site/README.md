# Cyprus portal: weather section

An Astro site. The HTML for every weather page is rendered on the server at build time, so search engines get the full text, tables and SVG map without running JavaScript. JavaScript only switches the map layer (day, night, sea, rain, humidity) and runs the place search.

## Pages

| URL | What it shows |
| --- | --- |
| `/weather/` | Map for the current month, the island month by month, an A–Z list of all places |
| `/weather/<month>/`, e.g. `/weather/november/` | Map for that month, the warmest sea and warmest towns, a table of resorts |
| `/weather/<place>/`, e.g. `/weather/paphos/` | A 12-month chart and table, a short text for each month, best months, nearby places |
| `/ru/weather/...` | The same pages in Russian |
| `/weather/data.json` | Values the map loads when the layer changes |

Each page has `canonical` and `hreflang` links for EN and RU. Set the real domain with `SITE_URL=https://… npm run build`.

## Run

Needs Node 22.12 or newer (`.nvmrc`).

```bash
nvm use 22
npm install
npm run dev      # http://localhost:4321/weather/
npm run build    # writes dist/
```

The home page opens on the month of the build, so rebuild once a month (a scheduled CI job is enough).

To render pages on each request instead of at build time, add an adapter such as `@astrojs/node` and set `output: "server"` in `astro.config.mjs`.

## Data

`src/data/climate.json` is produced by the Python scripts in `scripts/climate/`:

1. `q.overpass` + `prep.py` — towns and villages from OpenStreetMap, heights from the Open-Meteo elevation API.
2. `outline.py` — the coastline from Natural Earth (`world-atlas@2.0.2`, countries-10m).
3. `regrid.py` + `fetch.py` — daily data for 2021–2025 from the Open-Meteo historical archive (ECMWF) on a 0.2° grid, and sea surface temperature for 2023–2025 at 13 coastal points from Open-Meteo Marine. The free API allows about 10,000 weighted calls a day, so `fetch.py` paces itself.
4. `agg.py` + `build.py` — monthly averages per grid cell and the final JSON. Air temperature is moved from the grid cell's height to each place's height at −0.65 °C per 100 m.
5. `validate.py` — compares the result with Cyprus Meteorological Service normals for Paphos, Larnaca, Athalassa (Nicosia) and Prodromos.

## Deploy

Every push to `main` on GitHub (`justc3po/cyprus`) is built by Cloudflare Pages (project `locals-cy`) and served at
<https://locals.cy/>. Build settings: root `site`, command `npx astro build && node scripts/seo-check.mjs`, output
`dist`, with `SITE_URL=https://locals.cy`, `BASE_PATH=/` and `NODE_VERSION=22`. Locally both URL settings default to
`http://localhost:4321` and `/`. The site is not published on GitHub Pages: a second copy there would compete with
locals.cy in search.
