// Hikes: the nature trails that Cyprus Tourism features on visitcyprus.com (all 32 of its trail pages), plus the trails
// that hiking apps and local hiking communities walk most (Komoot top 10, AllTrails review counts, monopatia.info
// "popular right now", the Cyprus hiking Telegram groups) and a few well-known ones that are missing from both
// (December 2026 research, see site/research/hikes/sources.md). Only official facts go here, checked in this order:
//   1. Department of Forests pages on gov.cy: the 84 trails in state forests (Greek, difficulty 1–4) and the 31
//      community trails outside them (English, difficulty 1–3);
//   2. the Department of Forests GIS layers (trail numbers = `forestryNo`, trailhead points = `start`);
//   3. visitcyprus.com trail pages (start GPS point, altitudes);
//   4. the Cyprus Nature Trails brochure (2023) and the hiking map (2026) of the Deputy Ministry of Tourism
//      (best season, drinking water, altitude range).
// Difficulty is mapped to three levels: Forestry 1 → easy, 2 → moderate, 3–4 → hard; community/tourism scale 1–3 as is.
// The source value stays in a comment. AllTrails, Komoot, Wikiloc and monopatia.info are used only to decide `popular`:
// never copy their text, ratings or tracks. visitcyprus texts are "All rights reserved": facts only.
// Start points are trailheads from the Forestry GIS (layer 3) or the visitcyprus start GPS point, never guessed.
// Status as of HIKES_CHECKED; Troodos trails close every winter, so recheck the Forestry announcements before a deploy.
// Credit on the page: "Trail data: Department of Forests, Republic of Cyprus; Cyprus Deputy Ministry of Tourism".
// Texts are in i18n/hikes/<lang>.ts; a hike is published only when every language has its text.
import type { Region } from "./places";
import type { IgPost } from "./food";

export type Difficulty = "easy" | "moderate" | "hard";
export type HikeStatus =
  | { kind: "open" }
  | { kind: "closed" | "partly"; since: string /* YYYY-MM-DD */; until?: string; source: string /* URL */ };
export interface Source { name: string; url: string }
export interface Hike {
  /** kebab slug, English */
  id: string;
  /** PathNo in the Department of Forests GIS (0xx state forests, 5xx–7xx community trails) */
  forestryNo?: number;
  region: Region;
  km: number;
  /** min–max walking time in minutes, as the source gives it; the same number twice if it gives one value */
  minutes: [number, number];
  difficulty: Difficulty;
  loop: boolean;
  start: { lat: number; lng: number };
  /** lowest–highest point, m */
  alt?: [number, number];
  /** drinking water on the trail (or at its start) per source */
  water?: boolean;
  /** strong popularity signal on hiking apps / in hiking communities */
  popular: boolean;
  status: HikeStatus;
  sources: Source[];
  /** public Instagram posts of this trail (shown only after "Show photos"); popularity research, see research/hikes/instagram.md */
  posts?: IgPost[];
}

export const HIKES_CHECKED = "2026-12-25";

const GOV_IN: Source = { name: "Department of Forests — Nature trails in state forests (gov.cy, in Greek)", url: "https://www.gov.cy/moa-fd/documents/forests-department-monopatia/" };
const GOV_OUT: Source = { name: "Department of Forests — Nature trails outside state forests (gov.cy)", url: "https://www.gov.cy/moa-fd/en/documents/forests-department-monopatia/" };
const GIS: Source = { name: "Department of Forests — Recreation sites map (trails and trailheads)", url: "https://experience.arcgis.com/experience/f1cebf423e374f6c8d948b265ccbd3ca" };
const BROCHURE: Source = { name: "Cyprus Nature Trails — Akamas, Troodos, Kavo Gkreko (Department of Forests / Deputy Ministry of Tourism, 2023, PDF)", url: "https://www.visitcyprus.com/files/hiking_WEB_ONLY.pdf" };
const MAP_2026: Source = { name: "Cyprus Nature Trails hiking map (Deputy Ministry of Tourism, 2026, PDF)", url: "https://www.visitcyprus.com/wp-content/uploads/2026/03/Hiking-Map-Nature-Trails.pdf" };
const CLOSED_TROODOS_URL = "https://www.gov.cy/georgia-agrotiki-anaptyxi-perivallon/anakoinosi-tou-tmimatos-dason-anaforika-me-kleista-monopatia-meletis-tis-fysis/";
const CLOSED_TROODOS: Source = { name: "Department of Forests — Closed nature trails in Troodos from 17 December 2026 (gov.cy, in Greek)", url: CLOSED_TROODOS_URL };
/** the 15 Troodos-area trails closed "until further notice" (snow, frost, erosion, landslides) */
const WINTER_2026: HikeStatus = { kind: "closed", since: "2026-12-17", source: CLOSED_TROODOS_URL };
const OPEN: HikeStatus = { kind: "open" };
const ig = (id: string, by: string, date: string, reel: boolean, embed = true): IgPost => ({ id, by, date, own: false, reel, ...(embed ? {} : { embed: false }) });
const vc = (name: string, slug: string, path = "nature/nature-trails-2/"): Source =>
  ({ name: `Visit Cyprus — ${name} nature trail`, url: `https://www.visitcyprus.com/discover-cyprus/${path}${slug}/` });

export const HIKES: Hike[] = [
  // ───────────── Troodos (incl. Platres, Madari/Adelfoi forest, Pitsilia, Xyliatos) ─────────────
  {
    // gov.cy 3 km, 1.5 h, difficulty 3/4; visitcyprus and 2026 map 3/3, brochure 2–3/3. Start (a), the top end;
    // (b) is at Psilo Dentro above Pano Platres (GIS 34.89578, 32.86854). No drinking water (brochure).
    id: "kalidonia-caledonia-waterfall", forestryNo: 22, region: "troodos", km: 3, minutes: [90, 90], difficulty: "hard", loop: false,
    start: { lat: 34.91467, lng: 32.87057 }, alt: [1238, 1571], water: false, popular: true, status: WINTER_2026,
    sources: [GOV_IN, vc("Kalidonia", "kalidonia-linear-lemesos-limassol-district-troodos-forest-nature-trail"), MAP_2026, BROCHURE, CLOSED_TROODOS],
    posts: [ig("DbfWGotIN2A", "estella.ch_", "2026-08-01", true), ig("DYZr9p6MsTh", "christinasots", "2026-05-16", true)],
  },
  {
    // Length: gov.cy detail section, visitcyprus, map and brochure 14 km; the gov.cy summary table says 13.5 km
    // (GIS line 13.6 km). 4–5 h, difficulty 2/4 (also 2/3 on visitcyprus). Drinking-water tap 3 km from the start (gov.cy).
    id: "atalanti", forestryNo: 20, region: "troodos", km: 14, minutes: [240, 300], difficulty: "moderate", loop: true,
    start: { lat: 34.92424, lng: 32.88088 }, alt: [1720, 1820], water: true, popular: true, status: WINTER_2026,
    sources: [GOV_IN, vc("Atalanti", "atalanti-circular-lemesos-limassol-lefkosia-nicosia-districts-troodos-forest-nature-trail"), MAP_2026, BROCHURE, CLOSED_TROODOS],
    posts: [ig("DdMYA4sug7o", "sotirisc_", "2026-09-12", true), ig("DWl8xG5Ccwn", "worlditout", "2026-04-01", true)],
  },
  {
    // 7 km, 2.5–3 h, difficulty 1/4 (1/3 on visitcyprus). Altitude from the 2026 map. No drinking water (brochure).
    id: "artemis", forestryNo: 19, region: "troodos", km: 7, minutes: [150, 180], difficulty: "easy", loop: true,
    start: { lat: 34.93317, lng: 32.87199 }, alt: [1820, 1860], water: false, popular: true, status: WINTER_2026,
    sources: [GOV_IN, vc("Artemis", "artemis-circular-lemesos-limassol-district-troodos-forest-nature-trail"), MAP_2026, BROCHURE, CLOSED_TROODOS],
    posts: [ig("C5TOQjBMzoZ", "_christospan_2017", "2024-04-03", true)],
  },
  {
    // 3 km one way, 1 h, difficulty 1/4. The brochure gives 2 h (there and back). No drinking water (brochure).
    id: "persephone", forestryNo: 21, region: "troodos", km: 3, minutes: [60, 60], difficulty: "easy", loop: false,
    start: { lat: 34.92045, lng: 32.8812 }, alt: [1660, 1720], water: false, popular: true, status: WINTER_2026,
    sources: [GOV_IN, vc("Persephone", "persephone-linear-lemesos-limassol-district-troodos-forest-nature-trail"), MAP_2026, BROCHURE, CLOSED_TROODOS],
    posts: [ig("DZVGBYXurUM", "sona_the_friendly_dog", "2026-06-08", true), ig("DfFg4_vEaiB", "viktoriia.photography", "2026-10-29", false)],
  },
  {
    // Community trail: the 2023 brochure names the Pano Platres community as its authority, the GIS the Kato Platres
    // council; it starts in Pano Platres, just before Panagia Faneromeni church on the road to Kato Platres.
    // gov.cy 1.2 km, 0.5 h, difficulty 3/3, as on the 2026 map; the 2023 brochure says
    // 45 min and difficulty 1/3. Start: the GIS trailhead in Pano Platres (the other one, 34.88384, 32.86519, is by
    // the waterfall). Not on the closure list of 2026-12-17. No drinking water (brochure).
    id: "millomeris-waterfall", forestryNo: 621, region: "troodos", km: 1.2, minutes: [30, 30], difficulty: "hard", loop: false,
    start: { lat: 34.88614, lng: 32.86387 }, alt: [980, 1070], water: false, popular: true, status: OPEN,
    sources: [GOV_OUT, MAP_2026, BROCHURE, GIS],
    posts: [ig("Dd6tQgjKz0_", "nniikoleta", "2026-09-30", true), ig("DZFmbDtI2ok", "natura_escape.cy", "2026-06-02", true), ig("DfDJa8bKCQI", "boramarkovicphotography", "2026-10-28", true)],
  },
  {
    // 9 km, 3–4 h, difficulty 3/4 (GIS line 7.5 km). Altitude from visitcyprus; the map gives 1190–1690 m.
    id: "psilo-dentro-pouziaris", forestryNo: 23, region: "troodos", km: 9, minutes: [180, 240], difficulty: "hard", loop: true,
    start: { lat: 34.89596, lng: 32.86915 }, alt: [1178, 1718], water: false, popular: true, status: WINTER_2026,
    sources: [GOV_IN, vc("Psilondentro (Tall Tree) – Pouziaris", "psilondentro-tall-tree-pouziaris-circular-lemesos-limassol-district-troodos-forest-nature-trail"), MAP_2026, BROCHURE, CLOSED_TROODOS],
    posts: [ig("DgErY1wCPtG", "mountainexpeditionscyprus", "2026-11-23", false), ig("DOLRH06DXAR", "zhanna_genz", "2025-09-04", false), ig("DNQCMHRo5QL", "michaelides_alexis", "2025-08-12", false)],
  },
  {
    // The Madari ridge network: four linear trails that make one loop. Length = the four segments in the gov.cy table
    // (3.8 + 1.8 + 3.6 + 3.8 = 13 km; the 2026 map also says 13 km; GIS 12.4 km); 5.5 h and difficulty 3/3 from the map.
    // The gov.cy "Madari (circular)" section (3.5 km, 1.5 h) describes only one stretch. Start at Doxa soi o Theos
    // (map), where gov.cy notes a drinking-water tap. The Doxa soi o Theos – Madari segment is closed since 2026-12-17.
    id: "madari-ridge-loop", forestryNo: 35, region: "troodos", km: 13, minutes: [330, 330], difficulty: "hard", loop: true,
    start: { lat: 34.95588, lng: 32.96325 }, alt: [1030, 1610], water: true, popular: true,
    status: { kind: "partly", since: "2026-12-17", source: CLOSED_TROODOS_URL },
    sources: [GOV_IN, MAP_2026, GIS, CLOSED_TROODOS],
    posts: [ig("C1v9buTIsLI", "prettierway", "2024-01-05", true)],
  },
  {
    // gov.cy 3 km, 1.5 h, difficulty 2/4; visitcyprus 3 km, difficulty 3/3; the 2026 map 3.5 km, difficulty 3/3.
    id: "teisia-tis-madaris", forestryNo: 36, region: "troodos", km: 3, minutes: [90, 90], difficulty: "moderate", loop: true,
    start: { lat: 34.9513, lng: 32.99918 }, alt: [1470, 1630], popular: true, status: WINTER_2026,
    sources: [GOV_IN, vc("Teisia tis Madaris", "teisia-tis-madaris-circular-lefkosia-nicosia-lemesos-limassol-districts-adelfoi-forest-nature-trail"), MAP_2026, CLOSED_TROODOS],
    posts: [ig("Dg9sbBPoaQq", "_.devera._a", "2026-12-15", true)],
  },
  {
    // Segment (d) of the Madari loop (GIS PathNo 035, so no forestryNo of its own). gov.cy table 3.8 km, linear;
    // 2 h and difficulty 3/3 from visitcyprus. Drinking-water tap at Doxa soi o Theos (gov.cy, Madari section).
    id: "doxa-soi-o-theos-madari", region: "troodos", km: 3.8, minutes: [120, 120], difficulty: "hard", loop: false,
    start: { lat: 34.95588, lng: 32.96325 }, alt: [1338, 1609], water: true, popular: false, status: WINTER_2026,
    sources: [GOV_IN, vc("Doxa soi o Theos – Madari fire lookout", "doxa-soi-o-theos-pyrofylakio-fire-lookout-station-madaris-linear-lefkosia-nicosia-district-adelfoi-forest-nature-trail"), CLOSED_TROODOS],
    posts: [ig("DP6m_l-ClOE", "chooseyourcyprus", "2025-10-17", true), ig("DDVF7AxsO_2", "thesimplylivingfamily", "2024-12-08", true)],
  },
  {
    // Wheelchair-accessible loop. 1.5 km, 0.5 h, difficulty 1/4; best April–October, no drinking water (brochure).
    id: "livadi", forestryNo: 25, region: "troodos", km: 1.5, minutes: [30, 30], difficulty: "easy", loop: true,
    start: { lat: 34.93855, lng: 32.89036 }, alt: [1685, 1705], water: false, popular: false, status: WINTER_2026,
    sources: [GOV_IN, vc("Livadi", "livadi-circular-lefkosia-nicosia-district-troodos-forest-nature-trail"), BROCHURE, CLOSED_TROODOS],
  },
  {
    // gov.cy 3 km, 1 h, difficulty 1/4; visitcyprus 1.5 h, 1–2/3; the 2026 map 1.5 h, 2/3. Altitude from visitcyprus.
    id: "kampos-tou-livadiou", forestryNo: 24, region: "troodos", km: 3, minutes: [60, 60], difficulty: "easy", loop: true,
    start: { lat: 34.93624, lng: 32.88913 }, alt: [1680, 1700], water: false, popular: false, status: WINTER_2026,
    sources: [GOV_IN, vc("Kampos tou Livadiou", "kampos-tou-livadiou-circular-lemesos-limassol-lefkosia-nicosia-district-troodos-forest-nature-trail"), MAP_2026, BROCHURE, CLOSED_TROODOS],
    posts: [ig("DgcaWSQoh5m", "cypruslikealocal", "2026-12-02", true), ig("DgGFnVrkYe_", "scherbakovakaterina", "2026-11-23", false)],
  },
  {
    // 8 km, 3 h to the Platania – Agios Nikolaos dirt road, difficulty 3/4. Altitude from visitcyprus. The "1115–1495 m"
    // read from the 2026 map text cannot be right for a trail that starts at about 1,700 m, so it is not used.
    id: "mnimata-piskopon", forestryNo: 26, region: "troodos", km: 8, minutes: [180, 180], difficulty: "hard", loop: false,
    start: { lat: 34.9386, lng: 32.89034 }, alt: [828, 1723], water: false, popular: false, status: WINTER_2026,
    sources: [GOV_IN, vc("Mnimata Piskopon", "mnimata-piskopon-linear-lefkosia-nicosia-district-troodos-forest-nature-trail"), MAP_2026, CLOSED_TROODOS],
  },
  {
    // gov.cy 9 km, 3 h (12 km, 4 h down to Kakopetria), difficulty 3/4; the 2026 map says 9.5 km and 4 h.
    id: "kannoures-agios-nikolaos-tis-stegis", forestryNo: 27, region: "troodos", km: 9, minutes: [180, 180], difficulty: "hard", loop: false,
    start: { lat: 34.93606, lng: 32.88369 }, alt: [872, 1654], water: false, popular: false, status: WINTER_2026,
    sources: [GOV_IN, vc("Kannoures – Agios Nikolaos tis Stegis", "kannoures-agios-nikolaos-tis-stegis-linear-lemesos-limassol-lefkosia-nicosia-districts-troodos-forest-nature-trail"), MAP_2026, BROCHURE, CLOSED_TROODOS],
    posts: [ig("DghOfH_h0zm", "lena_kukharenk0", "2026-12-04", true), ig("DfxEVnciiFF", "sunchargedlife", "2026-11-15", false), ig("DQSJ6sNDApZ", "stefaniespyrou", "2025-10-26", false)],
  },
  {
    // gov.cy detail: two finishes, 4.5 or 5.5 km, 1.5–2 h, difficulty 3/4 ("very steep downhill"). The gov.cy summary
    // table says 10 km, the brochure 5.2/5.5 km. We give the shorter finish.
    id: "prodromos-dam-stavroulia", forestryNo: 18, region: "troodos", km: 4.5, minutes: [90, 120], difficulty: "hard", loop: false,
    start: { lat: 34.94785, lng: 32.84727 }, alt: [1262, 1592], water: false, popular: false, status: WINTER_2026,
    sources: [GOV_IN, vc("Prodromos Dam – Stavroulia", "fragma-dam-prodromou-stavroulia-linear-lemesos-limassol-lefkosia-nicosia-districts-troodos-forest-nature-trail"), BROCHURE, CLOSED_TROODOS],
  },
  {
    // gov.cy detail and visitcyprus 3 km, 1–1.5 h, difficulty 2; the gov.cy table says 12.2 km, the brochure 6/6.2 km
    // and 2.5 h, the GIS line 5.7 km. Altitude from visitcyprus.
    id: "prodromos-zoumi", forestryNo: 17, region: "troodos", km: 3, minutes: [60, 90], difficulty: "moderate", loop: false,
    start: { lat: 34.95218, lng: 32.83371 }, alt: [1314, 1499], water: false, popular: false, status: WINTER_2026,
    sources: [GOV_IN, vc("Prodromos – Zoumi", "prodromos-zoumi-linear-lemesos-limassol-lefkosia-nicosia-districts-troodos-forest-nature-trail"), BROCHURE, CLOSED_TROODOS],
  },
  {
    // gov.cy 4.3 km, 1.5–2 h, difficulty 1/4; visitcyprus and brochure 4.5 km. Follows a forest road open to traffic
    // (brochure). Not on the closure list of 2026-12-17.
    id: "trooditissa-foini", forestryNo: 16, region: "troodos", km: 4.3, minutes: [90, 120], difficulty: "easy", loop: false,
    start: { lat: 34.91218, lng: 32.83717 }, alt: [944, 1330], water: false, popular: false, status: OPEN,
    sources: [GOV_IN, vc("Trooditissa – Foini", "trooditissa-foini-linear-lemesos-limassol-district-troodos-forest-nature-trail"), BROCHURE],
    posts: [ig("DZQPsyZsT1g", "maral_ceulen", "2026-06-06", true), ig("Db20VvLiFus", "cyprusfaq", "2026-08-10", false)],
  },
  {
    // Community trail no. 4 (Limassol) on the gov.cy list of trails outside the state forests: linear, 2.5 km, 1 h,
    // difficulty 1/3, start "outside the village of Treis Elies". Not in the Forestry GIS (no PathNo), not on visitcyprus.
    // Start: the north end of the OpenStreetMap path "Treis Ellies Natural Trail" (relation 4230245, way 81149667), at a
    // guidepost about 400 m south of the village; the OSM line (about 1.8 km) runs down the valley past the two bridges
    // (OSM "Medieval Bridge" nodes) and the Agios Andronikos ruins to the E4 track, about 200 m from the Venetian Bridges
    // trailhead at Kaminaria. Not on the closure list of 2026-12-17 (the E4 it meets at the lower end is). No source gives
    // altitude or drinking water.
    id: "treis-elies", region: "troodos", km: 2.5, minutes: [60, 60], difficulty: "easy", loop: false,
    start: { lat: 34.92838, lng: 32.79344 }, popular: false, status: OPEN,
    sources: [GOV_OUT, { name: "Visit Cyprus — Treis Elies village", url: "https://www.visitcyprus.com/discover-cyprus/rural/villages-rural/treis-elies-village-2/" }, { name: "OpenStreetMap — Treis Ellies Natural Trail (relation 4230245), © OpenStreetMap contributors", url: "https://www.openstreetmap.org/relation/4230245" }],
    posts: [ig("Dg-w_bPhFCu", "boramarkovicphotography", "2026-12-15", true), ig("DXRPxxLCN2F", "cyprus_nature_nikolas_pachipis", "2026-04-18", true)],
  },
  {
    // Paphos forest, near Kykkos. gov.cy table (no. 38) and detail section 5.3 km, linear, 2 h, difficulty 2/4; the GIS line
    // (PathNo 013) measures 4.9 km. Start: GIS trailhead 1080131, opposite the Xystarouda picnic site on the Pedoulas –
    // Kykkos road (E912); the OSM trailhead (node "Ξυσταρούδα - Αγίασμα - Βαιλική", operator Τμήμα Δασών) is 15 m away.
    // The other end (GIS 34.99381, 32.75275) is by the Agios Vasileios (Vasilitzi) chapel. Loop back on the main road:
    // +6.1 km, 2–2.5 h (gov.cy). Not on the closure list of 2026-12-17. Water left out: the Forestry picnic-site layer
    // marks Xystarouda (924 m) without potable water, a regional excursion site says it has drinking water.
    id: "xystarouda-vasiliki", forestryNo: 13, region: "troodos", km: 5.3, minutes: [120, 120], difficulty: "moderate", loop: false,
    start: { lat: 34.97926, lng: 32.77983 }, popular: false, status: OPEN,
    sources: [GOV_IN, GIS, { name: "cyprusisland.net — Xystarouda – Agiasma – Vasiliki nature trail", url: "https://cyprusisland.net/cyprus-nature-trails/xystarouda-agiasma-vasiliki-nature-trail" }],
    posts: [ig("DfVKih2qFqr", "boramarkovicphotography", "2026-11-04", true)],
  },
  {
    // gov.cy table 1.5 km, linear (no detail section); 1 h and difficulty 2/3 from visitcyprus. The brochure's "8 km" is a
    // typo. Drinking water at the start, at Chrysovrysi spring (brochure). Start = visitcyprus point = GIS trailhead.
    // GIS PathNo 086 ("Chrysovrysi – Amiantos").
    id: "chrysovrysi", forestryNo: 86, region: "troodos", km: 1.5, minutes: [60, 60], difficulty: "moderate", loop: false,
    start: { lat: 34.92974, lng: 32.92482 }, alt: [1068, 1315], water: true, popular: false, status: OPEN,
    sources: [GOV_IN, vc("Chrysovrysi", "chrysovrysi-linear-lemesos-limassol-district-troodos-forest-nature-trail"), BROCHURE],
  },
  {
    // 2.5 km, 1 h, difficulty 2/4. River crossings, water rises in winter (brochure).
    id: "loumata-ton-aeton", forestryNo: 28, region: "troodos", km: 2.5, minutes: [60, 60], difficulty: "moderate", loop: false,
    start: { lat: 34.9154, lng: 32.932 }, alt: [1012, 1106], water: false, popular: false, status: WINTER_2026,
    sources: [GOV_IN, vc("Loumata ton Aeton", "loumata-ton-aeton-linear-lemesos-limassol-district-troodos-forest-nature-trail"), BROCHURE, CLOSED_TROODOS],
    posts: [ig("DWRjLKRCGwj", "cyprustourism", "2026-03-24", true), ig("DerAOedoSmb", "lostinhorizons.pm", "2026-10-19", true)],
  },
  {
    // 7 km, 3 h, difficulty 3/4. Start (a) at Panagia tou Araka, Lagoudera.
    id: "panagia-tou-araka-stavros-tou-agiasmati", forestryNo: 38, region: "troodos", km: 7, minutes: [180, 180], difficulty: "hard", loop: false,
    start: { lat: 34.96533, lng: 33.00692 }, alt: [854, 1164], popular: false, status: OPEN,
    sources: [GOV_IN, vc("Panagia tou Araka – Stavros tou Agiasmati", "panagia-tou-araka-stavros-tou-agiasmati-linear-lefkosia-nicosia-district-adelfoi-forest-nature-trail"), MAP_2026],
    posts: [ig("DVwkwnbCW-l", "worlditout", "2026-03-11", true)],
  },
  {
    // gov.cy detail 5 km (table 5.1 km), 2.5 h, difficulty 3/4 ("steep uphill").
    id: "agia-eirini-limeria", forestryNo: 33, region: "troodos", km: 5, minutes: [150, 150], difficulty: "hard", loop: false,
    start: { lat: 34.9806, lng: 32.96881 }, alt: [906, 1217], popular: false, status: OPEN,
    sources: [GOV_IN, vc("Agia Eirini – Limeria", "agia-eirini-limeria-linear-lefkosia-nicosia-district-adelfoi-forest-nature-trail"), MAP_2026],
  },
  {
    // gov.cy 3.8 km, 1.5 h, difficulty 2/4 (visitcyprus 1–1.5 h). Start: the GIS trailhead (visitcyprus gives 35.00932, 33.03642).
    // No drinking water on the loop itself; the dam's picnic site below, linked by a 200 m path, has water fountains
    // (Forestry picnic-site data: potable water; Visit Cyprus accessibility survey).
    id: "xyliatos-dam", forestryNo: 39, region: "troodos", km: 3.8, minutes: [90, 90], difficulty: "moderate", loop: true,
    start: { lat: 35.00871, lng: 33.03809 }, alt: [543, 601], water: false, popular: false, status: OPEN,
    sources: [GOV_IN, vc("Xyliatos", "xyliatos-circular-lefkosia-nicosia-district-adelfoi-forest-nature-trail"), MAP_2026],
    posts: [ig("DWv7BsaDYWr", "natasha.makar0va", "2026-04-05", true), ig("DfUqkO8gw1Y", "xufoxy", "2026-11-04", true), ig("DX9vkFHobnR", "cyprus_nature_nikolas_pachipis", "2026-05-05", true)],
  },

  // ───────────── Akamas & Polis ─────────────
  {
    // gov.cy 7.5 km, 3–4 h, difficulty 3/4 (map 3/3; brochure 2/3, 3 h). Altitude from visitcyprus. The taps on the way
    // carry non-drinking water (gov.cy; the brochure says "drinking water: yes"). Section Moutti tis Sotiras – Kakoskali –
    // Baths of Aphrodite closed 2026-11-09 … 2026-12-31 for forest-road works (notice on the visitcyprus page).
    id: "aphrodite-akamas", forestryNo: 1, region: "latchi", km: 7.5, minutes: [180, 240], difficulty: "hard", loop: true,
    start: { lat: 35.05611, lng: 32.34595 }, alt: [35, 333], water: false, popular: true,
    status: { kind: "partly", since: "2026-11-09", until: "2026-12-31", source: "https://www.visitcyprus.com/discover-cyprus/nature/nature-trails-2/aphrodite-circular-pafos-paphos-district-akamas-forest-nature-trail/" },
    sources: [GOV_IN, vc("Aphrodite (Akamas)", "aphrodite-circular-pafos-paphos-district-akamas-forest-nature-trail"), MAP_2026, BROCHURE],
    posts: [ig("DT0D1M-DTr8", "cyprusadventures.insta", "2026-01-22", true), ig("DZb4FIDIzf3", "claudia.tafel", "2026-06-10", true), ig("DZmx9bANFA2", "thegingerwanderlust", "2026-06-15", true)],
  },
  {
    // gov.cy 7.5 km, 3–4 h, difficulty 3/4, circular with the last 400 m on the road. Start 400 m before the Baths
    // (GIS trailhead; visitcyprus gives the Aphrodite start point). Kefalovrysia tap: non-drinking water (gov.cy). E4.
    id: "adonis", forestryNo: 2, region: "latchi", km: 7.5, minutes: [180, 240], difficulty: "hard", loop: true,
    start: { lat: 35.05261, lng: 32.34783 }, alt: [35, 319], water: false, popular: true, status: OPEN,
    sources: [GOV_IN, vc("Adonis", "adonis-circular-pafos-paphos-district-akamas-forest-nature-trail"), MAP_2026, BROCHURE],
    posts: [ig("DWBuZL3jdA0", "robmowe", "2026-03-18", true)],
  },
  {
    // gov.cy detail 1.1 km, 0.5–1 h, difficulty 2/4; visitcyprus 1.2 km, 45 min, 1–2/3; the gov.cy table says 4 km
    // (GIS line 4 km, up the valley past the gorge). Closed by the Department of Forests from 2025-12-06 (gov.cy notice of
    // 5 Dec 2025: weather, more water flow, slippery ground and the risk of falling rocks); its notice of 6 May 2026
    // (…farangi-tou-avaka-3/) says it stays closed; visitcyprus still says "Temporarily closed". Altitude from the
    // brochure (45–25 m; it also lists a drinking-water fountain at the car park, not confirmed since the closure, so no
    // water flag); visitcyprus gives 47 and 45 m.
    id: "avakas-gorge", forestryNo: 5, region: "latchi", km: 1.1, minutes: [30, 60], difficulty: "moderate", loop: false,
    start: { lat: 34.9205, lng: 32.3377 }, alt: [25, 45], popular: true,
    status: { kind: "closed", since: "2025-12-06", source: "https://www.gov.cy/georgia-agrotiki-anaptyxi-perivallon/kleisto-to-monopati-farangi-tou-avaka-2/" },
    sources: [GOV_IN, vc("Avakas Gorge", "avakas-gorge-linear-pafos-paphos-district-akamas-forest-nature-trail"), BROCHURE, { name: "Cyprus Mail — Avakas gorge trail closed due to bad weather (2026-03-30)", url: "https://cyprus-mail.com/2026/03/30/avakas-gorge-trail-closed-due-to-bad-weather-conditions" }],
    posts: [ig("DNGEdEZo6PB", "mickavass", "2025-08-08", true), ig("DcX0KRIob1t", "adventure_with_liv", "2026-08-22", true), ig("DXT5YUwCDqt", "cyprus_nature_nikolas_pachipis", "2026-04-19", true)],
  },
  {
    // Long route: gov.cy table 7.5 km; the gov.cy detail writes "5km.(7,5)" and 2 h; difficulty 2/4; the brochure says
    // 7.5 km and 3 h, visitcyprus and the map 6 km and 2 h. Short route 2.5 km, 1 h. Drinking (spring) water at the picnic
    // site per the brochure and visitcyprus; the Forestry picnic-site data marks it without potable water. E4.
    id: "smigies", forestryNo: 3, region: "latchi", km: 7.5, minutes: [120, 120], difficulty: "moderate", loop: true,
    start: { lat: 35.024, lng: 32.33318 }, alt: [273, 388], water: true, popular: false, status: OPEN,
    sources: [GOV_IN, vc("Smigies", "smigies-circular-pafos-paphos-district-akamas-forest-nature-trail", ""), MAP_2026, BROCHURE],
    posts: [ig("DaTBuGTMKEP", "gonewithpaws", "2026-07-02", true)],
  },
  {
    // gov.cy 3 km, 1.5 h, difficulty 2/4 (visitcyprus and map 2 h). Drinking water at the Smigies picnic site (brochure,
    // visitcyprus); the Forestry picnic-site data marks it without potable water.
    id: "pissouromoutti", forestryNo: 4, region: "latchi", km: 3, minutes: [90, 90], difficulty: "moderate", loop: true,
    start: { lat: 35.02341, lng: 32.3334 }, alt: [285, 400], water: true, popular: false, status: OPEN,
    sources: [GOV_IN, vc("Pissouromoutti", "pissouromoutti-circular-pafos-paphos-district-akamas-forest-nature-trail"), MAP_2026, BROCHURE],
  },

  // ───────────── Paphos (rest of the district, incl. Paphos forest) ─────────────
  {
    // gov.cy 17 km, 6 h, difficulty 3/4 (GIS line 19.4 km). Start at Kaminaria (GIS trailhead); the other end is Vretsia
    // (34.88967, 32.66258). Stages: Kaminaria – Elia bridge 3.2 km/1 h, – Kelefos bridge 3.9 km/2 h, – Roudias bridge
    // 6.9 km/2 h, – Vretsia 3 km/1 h.
    id: "venetian-bridges", forestryNo: 11, region: "paphos", km: 17, minutes: [360, 360], difficulty: "hard", loop: false,
    start: { lat: 34.91914, lng: 32.7841 }, popular: true, status: OPEN,
    sources: [GOV_IN, GIS],
    posts: [ig("DXEQRACCPma", "cyprus_nature_nikolas_pachipis", "2026-04-13", true), ig("DafwFO8DIFZ", "longimarus", "2026-07-07", false), ig("DgVNP1OIHAs", "cyprus_nature_nikolas_pachipis", "2026-11-29", true), ig("DVTo0KhiHJ_", "cyprus_nature_nikolas_pachipis", "2026-02-28", true), ig("DVWFUcWiHKe", "cyprus_nature_nikolas_pachipis", "2026-03-01", true)],
  },
  {
    // Community trail (Pano Panagia). gov.cy 9.8 km, 3 h, difficulty 3/3 (GIS line 11.3 km). Altitude about 800–1,100 m
    // from the Cyprus Tourism itineraries (PDF).
    id: "vouni-panagias", forestryNo: 520, region: "paphos", km: 9.8, minutes: [180, 180], difficulty: "hard", loop: true,
    start: { lat: 34.91797, lng: 32.63089 }, alt: [800, 1100], popular: true, status: OPEN,
    sources: [GOV_OUT, GIS],
  },
  {
    // gov.cy detail 7.1 km (table 7.2 km, GIS 7.3 km), 2–2.5 h, difficulty 1/4. Drinking water and toilets at the
    // park's picnic site (gov.cy). Start at the tourist pavilion by the rock (GIS trailhead).
    id: "petra-tou-romiou", forestryNo: 14, region: "paphos", km: 7.1, minutes: [120, 150], difficulty: "easy", loop: false,
    start: { lat: 34.66631, lng: 32.6279 }, water: true, popular: false, status: OPEN,
    sources: [GOV_IN, GIS],
    posts: [ig("DWlFCCoAZ3M", "_destinationdelights", "2026-03-31", true)],
  },
  {
    // Not in the Forestry lists. visitcyprus: 7.6 km, 3 h, difficulty 2/3, start at the Environmental Information
    // Centre of Episkopi (Paphos); start point from visitcyprus.
    id: "ezousa", region: "paphos", km: 7.6, minutes: [180, 180], difficulty: "moderate", loop: true,
    start: { lat: 34.79165, lng: 32.52318 }, popular: false, status: OPEN,
    sources: [vc("Ezousa walking trail", "ezousa-walking-trail-circular-pafos-paphos-district-nature-trail")],
  },
  {
    // Above Stavros tis Psokas. gov.cy 2.5 km, 1 h, difficulty 1/4. Start at Selladi tou Stavrou (GIS trailhead).
    id: "moutti-tou-stavrou", forestryNo: 9, region: "paphos", km: 2.5, minutes: [60, 60], difficulty: "easy", loop: true,
    start: { lat: 35.03303, lng: 32.63505 }, popular: false, status: OPEN,
    sources: [GOV_IN, GIS],
  },

  // ───────────── Limassol ─────────────
  {
    // gov.cy: to Germasogeia dam 11 km, 3–3.5 h, difficulty 3/4 ("very steep downhill at the start"); a 3.7 km loop,
    // 1.5 h, difficulty 2/4. gov.cy puts the start about 5 km from the Parekklisia – Kellaki road, visitcyprus about 3 km.
    id: "kyparissia-germasogeia-dam", forestryNo: 31, region: "limassol", km: 11, minutes: [180, 210], difficulty: "hard", loop: false,
    start: { lat: 34.79501, lng: 33.13658 }, alt: [140, 692], popular: false, status: OPEN,
    sources: [GOV_IN, vc("Kyparissia – Germasogeia dam", "kyparissia-ydatofraktis-dam-germasogeias-linear-lemesos-limassol-district-lemesos-forest-nature-trail")],
    posts: [ig("DItqbLhozXT", "xenia_hadj", "2025-04-21", false), ig("Dd4WxJgKBCB", "boramarkovicphotography", "2026-09-29", true)],
  },
  {
    // Kourion. gov.cy 2 km, 40 min, difficulty 1/4. Start opposite the Sanctuary of Apollo Hylates (GIS trailhead).
    id: "apollon-hylates-kourion", forestryNo: 30, region: "limassol", km: 2, minutes: [40, 40], difficulty: "easy", loop: false,
    start: { lat: 34.67309, lng: 32.86489 }, popular: false, status: OPEN,
    sources: [GOV_IN, GIS],
    posts: [ig("DPqmsYCjCsu", "moments_i_n_history", "2025-10-11", false)],
  },

  // ───────────── Nicosia (Machairas forest) ─────────────
  {
    // gov.cy 7 km, 2.5 h, difficulty 3/4 ("steep downhill, especially towards the end"). Drinking-water tap at the
    // Kionia picnic site, the start (gov.cy). E4.
    id: "kionia-profitis-ilias", forestryNo: 44, region: "nicosia", km: 7, minutes: [150, 150], difficulty: "hard", loop: false,
    start: { lat: 34.92022, lng: 33.19761 }, alt: [677, 1251], water: true, popular: false, status: OPEN,
    sources: [GOV_IN, vc("Kionia – Profitis Ilias", "kionia-profitis-ilias-linear-lefkosia-nicosia-district-machairas-forest-nature-trail")],
  },
  {
    // Community trail. gov.cy 3 km, 1 h, difficulty 3/3. Start (a), 500 m from Machairas Monastery (GIS trailhead);
    // the other end is Lazanias village (34.94865, 33.17419). E4.
    id: "machairas-lazanias", forestryNo: 706, region: "nicosia", km: 3, minutes: [60, 60], difficulty: "hard", loop: false,
    start: { lat: 34.94153, lng: 33.18746 }, popular: false, status: OPEN,
    sources: [GOV_OUT, GIS],
    posts: [ig("DT8fkixDZle", "vadomonshikers", "2026-01-25", true)],
  },

  // ───────────── Larnaca ─────────────
  {
    // gov.cy detail 3 km, 1 h, difficulty 2/4 (table 3.4 km). Start at Agia Varvara church (GIS trailhead at the foot
    // of the hill; the other one, 34.8874, 33.43709, is by Stavrovouni Monastery).
    id: "agia-varvara-stavrovouni", forestryNo: 48, region: "larnaca", km: 3, minutes: [60, 60], difficulty: "moderate", loop: false,
    start: { lat: 34.89559, lng: 33.42661 }, popular: false, status: OPEN,
    sources: [GOV_IN, GIS],
    posts: [ig("DYl3VINFOhR", "visitcypruscom", "2026-05-21", true)],
  },
  {
    // gov.cy 8.2 km, 2–2.5 h, difficulty 1/4. Start at the Oroklini picnic site (GIS trailhead).
    id: "oroklini", forestryNo: 58, region: "larnaca", km: 8.2, minutes: [120, 150], difficulty: "easy", loop: true,
    start: { lat: 34.9841, lng: 33.6485 }, popular: false, status: OPEN,
    sources: [GOV_IN, GIS],
  },
  {
    // Community trail. gov.cy 2 km, 45 min, difficulty 2/3. Start by the archaeological site (GIS trailhead; the other
    // one, 34.79664, 33.33552, is at the village end).
    id: "choirokoitia", forestryNo: 704, region: "larnaca", km: 2, minutes: [45, 45], difficulty: "moderate", loop: false,
    start: { lat: 34.79545, lng: 33.34324 }, popular: false, status: OPEN,
    sources: [GOV_OUT, GIS],
    posts: [ig("DdJht3ViKoc", "dkg159", "2026-09-11", false)],
  },
  {
    // Community trail "Lefkara – Metamorfoseos tou Sotiros church" (GIS PathNo 707 "Lefkara" also holds the Lefkara –
    // Kato Drys trail). gov.cy 2.3 km, 1.5 h, difficulty 2/3, circular with the last 600 m on the Vavatsinia road.
    id: "lefkara-metamorfosis", forestryNo: 707, region: "larnaca", km: 2.3, minutes: [90, 90], difficulty: "moderate", loop: true,
    start: { lat: 34.8628, lng: 33.30626 }, popular: false, status: OPEN,
    sources: [GOV_OUT, GIS],
  },

  // ───────────── Ayia Napa & Cape Greco (Kavo Gkreko national forest park, Protaras) ─────────────
  {
    // gov.cy 4 km, 1.5 h, difficulty 1/4. Start (a) Agioi Anargyroi church (GIS trailhead); (b) the Sea Caves
    // (34.9682, 34.05483). Altitude from visitcyprus. No drinking water (brochure).
    id: "sea-caves-agioi-anargyroi", forestryNo: 62, region: "ayia-napa", km: 4, minutes: [90, 90], difficulty: "easy", loop: false,
    start: { lat: 34.97545, lng: 34.0759 }, alt: [13, 30], water: false, popular: true, status: OPEN,
    sources: [GOV_IN, vc("Sea Caves – Agioi Anargyroi", "sea-caves-agioi-anargyroi-linear-ammochostos-famagusta-district-cape-gkreko-national-forest-park-nature-trail"), MAP_2026, BROCHURE],
    posts: [ig("DKo-V-WImgV", "kulcsarzoltan69", "2025-06-08", true), ig("DeRvG5DKs_8", "chooseyourcyprus", "2026-10-09", true)],
  },
  {
    // gov.cy table 4.8 km, circular (the gov.cy detail section describes only the 1.4 km coastal link, 0.5 h);
    // 2 h and difficulty 1/3 from visitcyprus and the map. Start at Konnos beach (GIS trailhead). Altitude from the
    // brochure and the 2026 map (60–5 m; visitcyprus gives only 3–28 m).
    id: "konnoi-agioi-anargyroi", forestryNo: 63, region: "ayia-napa", km: 4.8, minutes: [120, 120], difficulty: "easy", loop: true,
    start: { lat: 34.98299, lng: 34.06942 }, alt: [5, 60], water: false, popular: true, status: OPEN,
    sources: [GOV_IN, vc("Konnoi – Agioi Anargyroi", "konnoi-agioi-anargyroi-circular-ammochostos-famagusta-district-cape-gkreko-national-forest-park-nature-trail"), MAP_2026, BROCHURE],
    posts: [ig("DfuHWiNDDxV", "evgeni.fab", "2026-11-14", false)],
  },
  {
    // gov.cy table 1.7 km (as visitcyprus, brochure, GIS 1.8 km); the gov.cy detail section says 2.4 km. 45 min,
    // difficulty 1/4. Altitude from the brochure (visitcyprus gives only 27–30 m).
    id: "konnoi-cyclops-cave", forestryNo: 59, region: "ayia-napa", km: 1.7, minutes: [45, 45], difficulty: "easy", loop: true,
    start: { lat: 34.98377, lng: 34.06772 }, alt: [0, 30], water: false, popular: false, status: OPEN,
    sources: [GOV_IN, vc("Konnoi – Cyclops Cave", "konnoi-cyclops-cave-circular-ammochostos-famagusta-district-cape-gkreko-national-forest-park-nature-trail"), MAP_2026, BROCHURE],
    posts: [ig("DcMGFzvAlua", "constantinos_odysseos", "2026-08-18", true), ig("CQtkepBtzDF", "lostincyprus", "2021-06-29", false), ig("DTTKvRoCLDj", "cyprus_nature_nikolas_pachipis", "2026-01-09", true)],
  },
  {
    // gov.cy table 2 km, LINEAR; visitcyprus, the brochure and the 2026 map call it circular around the hill.
    // We follow gov.cy. 1 h, difficulty 1/3 (visitcyprus). Start at the Visitor Centre parking (GIS trailhead;
    // the visitcyprus point is at Konnos and looks wrong).
    id: "aphrodite-cape-greco", forestryNo: 61, region: "ayia-napa", km: 2, minutes: [60, 60], difficulty: "easy", loop: false,
    start: { lat: 34.97048, lng: 34.071 }, alt: [10, 60], water: false, popular: false, status: OPEN,
    sources: [GOV_IN, vc("Aphrodite (Cape Greco)", "aphrodite-circular-ammochostos-famagusta-district-cape-gkreko-national-forest-park-nature-trail"), MAP_2026, BROCHURE],
    posts: [ig("DQZ1hLxCLLf", "just.debbie.sophie", "2025-10-29", false)],
  },
  {
    // gov.cy 2.5 km, 45 min, difficulty 2/4; visitcyprus and brochure 1.2 km, difficulty 1/3 (GIS line 1.2 km).
    // Steep cliffs on the south side (brochure). Altitude from the brochure.
    id: "kavos-cape-greco", forestryNo: 60, region: "ayia-napa", km: 2.5, minutes: [45, 45], difficulty: "moderate", loop: true,
    start: { lat: 34.96403, lng: 34.06797 }, alt: [30, 70], water: false, popular: false, status: OPEN,
    sources: [GOV_IN, vc("Kavos", "kavos-circular-ammochostos-famagusta-district-cape-gkreko-national-forest-park-nature-trail"), BROCHURE],
  },
  {
    // Community trail (Paralimni municipality). gov.cy 8.5 km, 3 h, difficulty 1/3 (GIS line 7.1 km).
    // Start (a), Profitis Ilias church in Protaras (GIS trailhead).
    id: "profitis-ilias-konnoi", forestryNo: 701, region: "ayia-napa", km: 8.5, minutes: [180, 180], difficulty: "easy", loop: false,
    start: { lat: 35.01853, lng: 34.04111 }, popular: false, status: OPEN,
    sources: [GOV_OUT, GIS],
  },
];
