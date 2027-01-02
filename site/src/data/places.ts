// Places to visit: the sights that Cyprus's most-watched Instagram reels are about (December 2026 research, see
// site/research/places/), with a few posts per place that load only after a click (components/IgPost.astro), the exact
// point on Google Maps (coordinates from Wikipedia / OpenStreetMap / official pages) and facts from the sources listed.
// Texts are in i18n/places/<lang>.ts; a place is published only when every language has its text.
import type { IgPost } from "./food";

export type Region = "paphos" | "latchi" | "limassol" | "troodos" | "nicosia" | "larnaca" | "ayia-napa";
export type SpotType = "beach" | "nature" | "history" | "village" | "church" | "town" | "food" | "stay" | "nightlife" | "activity";
export interface Source { name: string; url: string }
export interface Spot {
  id: string;
  region: Region;
  types: SpotType[];
  lat: number;
  lng: number;
  /** "free", a price in EUR (adult ticket, as the source gives it), or null when not confirmed */
  fee: "free" | number | null;
  posts: IgPost[];
  sources: Source[];
  /** the site's own page for the place in another section: a restaurant, a beach ("<town>/<slug>"), a day-pass hotel ("<slug>") */
  link?: { kind: "food" | "dp" | "club" | "park" | "spa" | "beach" | "roof" | "wine"; path: string };
  /** Google Maps place (CID), when it was found by hand; it wins over the coordinates for the map link */
  gmaps?: string;
  /** the place's own website, or its Facebook page when it has none: the website button (components/SiteBtn.astro) */
  site?: string;
  fb?: string;
  /** an "Instagram place" that the guide to photo spots does not name (lib/places.ts adds the ones it does) */
  insta?: true;
  /** editors' choice: picked from the round-ups the site owner collects (lib/places.ts adds restaurants with the mark) */
  pick?: true;
  /** taken from @uniquecyprus_, an account the site owner picked places from (round 2) */
  uc?: true;
}

/** a visitor's post (the places have no accounts of their own here); embed=false when the author turned embedding off */
const ig = (id: string, by: string, date: string, reel: boolean, embed = true): IgPost => ({ id, by, date, own: false, reel, ...(embed ? {} : { embed: false }) });

export const SPOTS: Spot[] = [
  {
    id: "tombs-of-the-kings", region: "paphos", types: ["history"], lat: 34.77498, lng: 32.40731, fee: 2.5,
    posts: [ig("DI7Ef7NNCOM", "mr_droner_cy", "2025-04-26", true), ig("CrtNeFHIb1Z", "vanitaiuk", "2023-05-01", true)],
    sources: [
      { name: "Wikipedia — Tombs of the Kings (Paphos)", url: "https://en.wikipedia.org/wiki/Tombs_of_the_Kings_(Paphos)" },
      { name: "Visit Cyprus — Tombs of the Kings", url: "https://www.visitcyprus.com/discover-cyprus/culture/sites-and-monuments/tombs-of-the-kings/" },
    ],
  },
  {
    id: "paphos-mosaics", region: "paphos", types: ["history"], lat: 34.75599, lng: 32.40842, fee: 4.5,
    posts: [ig("Cp-D16NjDuG", "mr_droner_cy", "2023-03-19", true), ig("DaKilLSouFR", "loic.lehygge", "2026-06-29", true)],
    sources: [
      { name: "Wikipedia — Nea Paphos (ancient city)", url: "https://en.wikipedia.org/wiki/Nea_Paphos_(ancient_city)" },
      { name: "Visit Cyprus — Archaeological Park of Kato Pafos", url: "https://www.visitcyprus.com/discover-cyprus/culture/sites-and-monuments/archaeological-park-of-kato-pafos-paphos/" },
      { name: "Visit Cyprus — Pafos Mosaics", url: "https://www.visitcyprus.com/discover-cyprus/culture/sites-and-monuments/pafos-paphos-mosaics/" },
    ],
  },
  {
    id: "paphos-lighthouse", region: "paphos", types: ["history"], lat: 34.7605, lng: 32.40628, fee: 4.5, gmaps: "3905168537001583969",
    posts: [ig("CsTyJ3AtEes", "mr_droner_cy", "2023-05-16", true), ig("C-LGjfSpeeR", "visitcypruscom", "2024-08-02", true), ig("Dd6HZ7bttZx", "podrugi_cy", "2026-09-30", true)],
    sources: [
      { name: "Visit Cyprus: Archaeological Park of Kato Pafos", url: "https://www.visitcyprus.com/discover-cyprus/culture/sites-and-monuments/archaeological-park-of-kato-pafos-paphos/" },
      { name: "Cyprus Mail: Restoration of historic Paphos lighthouse continues", url: "https://cyprus-mail.com/2026/09/15/restoration-of-historic-paphos-lighthouse-continues" },
      { name: "The Lighthouse Directory: Cyprus", url: "https://www.ibiblio.org/lighthouse/cyp.htm" },
      { name: "Wikipedia: Paphos Lighthouse", url: "https://en.wikipedia.org/wiki/Paphos_Lighthouse" },
      { name: "OpenStreetMap: the tower and the coastal path", url: "https://www.openstreetmap.org/way/217500442" },
    ],
  },
  {
    id: "aphrodites-rock", region: "paphos", types: ["beach", "history"], lat: 34.66409, lng: 32.62707, fee: "free", link: { kind: "beach", path: "paphos/petra-tou-romiou" },
    posts: [ig("C0PA-iytbz3", "mr_droner_cy", "2023-11-29", true), ig("DgkqIEmHHZh", "about.cyprus", "2026-12-05", false), ig("Dg5ohPNmB96", "hotspotcyprus", "2026-12-13", false, false)],
    sources: [
      { name: "Wikipedia — Petra tou Romiou", url: "https://en.wikipedia.org/wiki/Petra_tou_Romiou" },
      { name: "Visit Cyprus — Birthplace of Aphrodite — Petra tou Romiou", url: "https://www.visitcyprus.com/discover-cyprus/culture/sites-and-monuments/birthplace-of-aphrodite-petra-tou-romiou/" },
    ],
  },
  {
    id: "sea-caves-peyia", region: "paphos", types: ["nature"], lat: 34.88331, lng: 32.33251, fee: "free",
    posts: [ig("Cncpq2wD4_q", "mr_droner_cy", "2023-01-15", true), ig("C7871qrtuft", "mr_droner_cy", "2024-06-08", true, false)],
    sources: [
      { name: "Wikipedia — Edro III", url: "https://en.wikipedia.org/wiki/Edro_III" },
      { name: "Wikipedia — Pegeia", url: "https://en.wikipedia.org/wiki/Pegeia" },
    ],
  },
  {
    id: "edro-iii-shipwreck", region: "paphos", types: ["nature"], lat: 34.87306, lng: 32.33932, fee: "free", gmaps: "13309592639108137967", insta: true,
    posts: [ig("DMAa2I3t03Y", "mr_droner_cy", "2025-07-12", true), ig("DcYyexcMhmd", "theislanderstories", "2026-08-23", true)],
    sources: [
      { name: "Wikipedia: Edro III", url: "https://en.wikipedia.org/wiki/EDRO_III" },
      { name: "Cyprus Mail: Paphos tops list of world's best sunrise and sunset destinations", url: "https://cyprus-mail.com/2026/07/23/paphos-tops-list-of-worlds-best-sunrise-and-sunset-destinations" },
      { name: "Pafos Buses: line 616B", url: "https://www.pafosbuses.com/pafos-city-suburbs-routes-1/616b" },
      { name: "OpenStreetMap: the ship and the path", url: "https://www.openstreetmap.org/way/471488134" },
    ],
  },
  {
    id: "oniro-peyia", region: "paphos", types: ["food"], lat: 34.87347, lng: 32.34178, fee: null, link: { kind: "food", path: "paphos/oniro-by-the-sea" }, gmaps: "9939801165652154210", site: "https://www.oniro.cy", insta: true,
    posts: [ig("DaX9EIcNzCL", "thegingerwanderlust", "2026-07-04", true)],
    sources: [
      { name: "Cyprus Mail: Paphos favourite back to the good old days", url: "https://cyprus-mail.com/2026/05/08/restaurant-review-paphos-favourite-back-to-the-good-old-days" },
      { name: "Oniro by the Sea: official site", url: "https://www.oniro.cy" },
    ],
  },
  {
    id: "avakas-gorge", region: "latchi", types: ["nature"], lat: 34.9205, lng: 32.3377, fee: null,
    posts: [ig("Df9l9zIRik-", "cyprusadventures.insta", "2026-11-20", true), ig("DXT5YUwCDqt", "cyprus_nature_nikolas_pachipis", "2026-04-19", true)],
    sources: [
      { name: "Visit Cyprus — Avakas Gorge nature trail (Temporarily closed)", url: "https://www.visitcyprus.com/discover-cyprus/nature/nature-trails-2/avakas-gorge-linear-pafos-paphos-district-akamas-forest-nature-trail/" },
      { name: "Wikipedia — Akamas", url: "https://en.wikipedia.org/wiki/Akamas" },
      { name: "Cyprus Mail — Forestry department not responsible for visitors to closed Avakas gorge (2026-05-06)", url: "https://cyprus-mail.com/2026/05/06/forestry-department-not-responsible-for-visitors-to-closed-avakas-gorge" },
      { name: "Cyprus Mail — Avakas gorge trail closed due to bad weather (2026-03-30)", url: "https://cyprus-mail.com/2026/03/30/avakas-gorge-trail-closed-due-to-bad-weather-conditions" },
    ],
  },
  {
    id: "lara-bay", region: "latchi", types: ["beach", "nature"], lat: 34.95822, lng: 32.31086, fee: "free", link: { kind: "beach", path: "paphos/lara-beach" },
    posts: [ig("CucD4K-Mkvj", "mr_droner_cy", "2023-07-08", true), ig("C-92h5KtPXe", "leonova_irina_lv", "2024-08-22", true), ig("DhDzMgahp11", "medtracs", "2026-12-17", false)],
    sources: [
      { name: "Wikipedia — Akamas", url: "https://en.wikipedia.org/wiki/Akamas" },
      { name: "Visit Cyprus — The Pafos Region", url: "https://www.visitcyprus.com/discover-cyprus/regions-cities/pafos-regions-cities/the-pafos-paphos-region/" },
      { name: "Cyprus Mail — Bathers flout Lara beach turtle nesting rules (2026-08-19)", url: "https://cyprus-mail.com/2026/08/19/bathers-flout-lara-beach-turtle-nesting-rules" },
      { name: "Cyprus Mail — Proposal for organised beach at Lara Bay under fire (2026-08-24)", url: "https://cyprus-mail.com/2026/08/24/proposal-for-organised-beach-at-lara-bay-under-fire" },
    ],
  },
  {
    id: "turtle-museum-ineia", region: "latchi", types: ["activity"], lat: 34.95578, lng: 32.39321, fee: null, gmaps: "11919491052780196199", site: "https://inniaturtlemuseum.com.cy",
    posts: [],
    sources: [
      { name: "Innia-Lara Turtle Museum: opening hours", url: "https://inniaturtlemuseum.com.cy/contact-us.html" },
      { name: "Cyprus Mail: Cyprus' first turtle museum opens", url: "https://cyprus-mail.com/2023/06/21/cyprus-first-turtle-museum-opens" },
      { name: "OpenStreetMap: Ineia", url: "https://www.openstreetmap.org/#map=18/34.95578/32.39321" },
    ],
  },
  {
    id: "pafos-zoo", region: "paphos", types: ["activity"], lat: 34.89382, lng: 32.34249, fee: 18.5, gmaps: "2475566146572303016", site: "https://www.pafoszoo.com/",
    posts: [ig("DIT-U1izHbD", "mirakhleif", "2025-04-11", true), ig("Dg4DeLgFkSa", "pafos.zoo", "2026-12-13", false), ig("Dg9HwlVGQkC", "pafos.zoo", "2026-12-15", true)],
    sources: [
      { name: "Pafos Zoo: about the zoo", url: "https://www.pafoszoo.com/about-pafos-zoo" },
      { name: "Pafos Zoo: opening hours and transfer bus", url: "https://www.pafoszoo.com/times" },
      { name: "Pafos Zoo: bird display times", url: "https://www.pafoszoo.com/show-times-pafos-zoo" },
      { name: "Pafos Zoo: animal interactions", url: "https://www.pafoszoo.com/animal-interactions" },
      { name: "Pafos Zoo: facilities", url: "https://www.pafoszoo.com/facilities" },
      { name: "Google Maps: Pafos Zoo, ticket price from the official site (December 2026)", url: "https://www.google.com/maps?cid=2475566146572303016" },
    ],
  },
  {
    id: "blue-lagoon-akamas", region: "latchi", types: ["beach", "nature"], lat: 35.08273, lng: 32.30747, fee: "free", link: { kind: "beach", path: "latchi/blue-lagoon-akamas" },
    posts: [ig("CpvbNPujdf7", "mr_droner_cy", "2023-03-13", true), ig("DZhR3EHthpM", "cypruslikealocal", "2026-06-13", true), ig("DZuRy6WIF9k", "loic.lehygge", "2026-06-18", true), ig("DaXEu0XqOBS", "chooseyourcyprus", "2026-07-04", true), ig("C60Txhct7v6", "chooseyourcyprus", "2024-05-10", true), ig("Db03LSHIhl2", "cyprus_nature_nikolas_pachipis", "2026-08-09", true)],
    sources: [
      { name: "Visit Cyprus — Blue Lagoon (dive site)", url: "https://www.visitcyprus.com/discover-cyprus/sports-training/sports-diving/blue-lagoon/" },
      { name: "Wikipedia — Latchi", url: "https://en.wikipedia.org/wiki/Latchi" },
      { name: "Cyprus Mail — Blue Lagoon Cyprus: where it is, how to get there", url: "https://cyprus-mail.com/blue-lagoon-cyprus-where-it-is-how-to-get-there-and-what-to-expect" },
      { name: "Cyprus Mail — Audit office flags unsafe roads, uncontrolled access in Akamas (2026-04-21)", url: "https://cyprus-mail.com/2026/04/21/audit-office-flags-unsafe-roads-uncontrolled-access-in-akamas" },
      { name: "Visit Cyprus — Aphrodite nature trail (closure notice)", url: "https://www.visitcyprus.com/discover-cyprus/nature/nature-trails-2/aphrodite-circular-pafos-paphos-district-akamas-forest-nature-trail/" },
    ],
  },
  {
    id: "omodos", region: "troodos", types: ["village", "church"], lat: 34.84768, lng: 32.80868, fee: "free",
    posts: [ig("Czx7eEpNhk9", "mr_droner_cy", "2023-11-18", true), ig("C_KJ4o_oguB", "myamazingcyprus", "2024-08-27", true)],
    sources: [
      { name: "Visit Cyprus — Omodos village", url: "https://www.visitcyprus.com/discover-cyprus/rural/villages-rural/omodos-village-2/" },
      { name: "Wikipedia — Omodos", url: "https://en.wikipedia.org/wiki/Omodos" },
    ],
  },
  {
    id: "caledonia-waterfall", region: "troodos", types: ["nature"], lat: 34.90306, lng: 32.86992, fee: "free",
    posts: [ig("DGbTqt7Nteu", "boramarkovicphotography", "2025-02-23", true)],
    sources: [
      { name: "Wikipedia — Caledonia Waterfalls", url: "https://en.wikipedia.org/wiki/Caledonia_Waterfalls" },
      { name: "Visit Cyprus — Kalidonia nature trail", url: "https://www.visitcyprus.com/discover-cyprus/nature/nature-trails-2/kalidonia-linear-lemesos-limassol-district-troodos-forest-nature-trail/" },
      { name: "Visit Cyprus — Platres village", url: "https://www.visitcyprus.com/discover-cyprus/rural/villages-rural/platres-village-2/" },
    ],
  },
  {
    id: "mount-olympus-troodos", region: "troodos", types: ["nature"], lat: 34.93661, lng: 32.86495, fee: "free",
    posts: [ig("DgswbtuCOTj", "boramarkovicphotography", "2026-12-08", true)],
    sources: [
      { name: "Wikipedia — Mount Olympus (Cyprus)", url: "https://en.wikipedia.org/wiki/Mount_Olympus_(Cyprus)" },
      { name: "Visit Cyprus — Artemis nature trail", url: "https://www.visitcyprus.com/discover-cyprus/nature/nature-trails-2/artemis-circular-lemesos-limassol-district-troodos-forest-nature-trail/" },
      { name: "Politis — Ski season begins at Troodos (2026-01-13)", url: "https://en.politis.com.cy/social-lens/979876/troodos-now-open-for-ski" },
    ],
  },
  {
    id: "kykkos-monastery", region: "troodos", types: ["church"], lat: 34.98334, lng: 32.7413, fee: "free", gmaps: "14053936189470766770", pick: true,
    posts: [ig("DMpkUR3JLxQ", "mytroodos", "2025-07-28", true), ig("DhRrm4glZrN", "prayerorthodoxy", "2026-12-23", false), ig("DfiHkYgqRoS", "boramarkovicphotography", "2026-11-09", true), ig("Dfpxfjpqhyt", "boramarkovicphotography", "2026-11-12", true)],
    sources: [
      { name: "Wikipedia — Kykkos Monastery", url: "https://en.wikipedia.org/wiki/Kykkos_Monastery" },
      { name: "Visit Cyprus — Kykkos Monastery", url: "https://www.visitcyprus.com/discover-cyprus/culture/sites-and-monuments/kykkos-monastery/" },
      { name: "Visit Cyprus — Museum of Kykkos Monastery", url: "https://www.visitcyprus.com/discover-cyprus/culture/museums-galleries/museum-of-kykkos-monastery/" },
      { name: "Cyprus Alive — Throni tis Panagias", url: "https://cyprusalive.com/location/throni-tis-panagias" },
    ],
  },
  {
    id: "kakopetria", region: "troodos", types: ["village", "church"], lat: 34.98863, lng: 32.90191, fee: "free",
    posts: [ig("CZSCoAbo9Bl", "mr_droner_cy", "2022-01-28", true), ig("DhU-H_mgE2m", "justinna_vi", "2026-12-24", false)],
    sources: [
      { name: "Wikipedia — Kakopetria", url: "https://en.wikipedia.org/wiki/Kakopetria" },
      { name: "Wikipedia — Painted Churches in the Troodos Region", url: "https://en.wikipedia.org/wiki/Painted_Churches_in_the_Troodos_Region" },
      { name: "Visit Cyprus — Kakopetria village", url: "https://www.visitcyprus.com/discover-cyprus/rural/villages-rural/kakopetria-village-2/" },
      { name: "Visit Cyprus — Agios Nikolaos tis Stegis Church", url: "https://www.visitcyprus.com/discover-cyprus/culture/sites-and-monuments/agios-nikolaos-tis-stegis-church/" },
    ],
  },
  {
    id: "kourion", region: "limassol", types: ["history"], lat: 34.66418, lng: 32.88799, fee: 4.5,
    posts: [ig("C3ipfI-N-Uw", "gp.hermes", "2024-02-19", true), ig("DTsNRJviApL", "uniquecyprus_", "2026-01-19", true)],
    sources: [
      { name: "Wikipedia — Kourion", url: "https://en.wikipedia.org/wiki/Kourion" },
      { name: "Visit Cyprus — Kourion Archaeological Site", url: "https://www.visitcyprus.com/discover-cyprus/culture/sites-and-monuments/kourion-archaeological-site/" },
      { name: "Visit Cyprus — Kourion Mosaics", url: "https://www.visitcyprus.com/discover-cyprus/rural/sites-monuments/kourion-mosaics-2/" },
    ],
  },
  {
    id: "kolossi-castle", region: "limassol", types: ["history"], lat: 34.6652, lng: 32.93434, fee: 2.5,
    posts: [ig("DhVCB1PgSuy", "wildlifebyjack", "2026-12-24", false)],
    sources: [
      { name: "Wikipedia — Kolossi Castle", url: "https://en.wikipedia.org/wiki/Kolossi_Castle" },
      { name: "Visit Cyprus — Kolossi Medieval Castle", url: "https://www.visitcyprus.com/discover-cyprus/culture/sites-and-monuments/kolossi-medieval-castle/" },
    ],
  },
  {
    id: "cape-aspro-pissouri", region: "limassol", types: ["nature", "beach"], lat: 34.64156, lng: 32.71663, fee: "free",
    posts: [ig("DHb8V8ptpnf", "pixels_above", "2025-03-20", true), ig("De14nHXpYgM", "estella.ch_", "2026-10-23", true), ig("DQUtWA2Cqcr", "boramarkovicphotography", "2025-10-27", true), ig("CpCOuhDALcn", "myamazingcyprus", "2023-02-24", true), ig("DehlBDyqrRw", "boramarkovicphotography", "2026-10-15", true)],
    sources: [
      { name: "Visit Cyprus — Pissouri Beach", url: "https://www.visitcyprus.com/discover-cyprus/sun-sea/beaches/pissouri-beach-blue-flag/" },
      { name: "Visit Cyprus — Pissouri village", url: "https://www.visitcyprus.com/discover-cyprus/rural/villages-rural/pissouri-village-2/" },
      { name: "Wikipedia — Pissouri", url: "https://en.wikipedia.org/wiki/Pissouri" },
    ],
  },
  {
    id: "akrotiri-salt-lake", region: "limassol", types: ["nature", "beach"], lat: 34.60064, lng: 32.96034, fee: "free",
    posts: [ig("DfrC4CvnHYN", "theswanakrotiri", "2026-11-13", false), ig("DWs3SH4CApN", "cyprus_maps", "2026-04-04", false)],
    sources: [
      { name: "Wikipedia — Limassol Salt Lake", url: "https://en.wikipedia.org/wiki/Limassol_Salt_Lake" },
      { name: "Visit Cyprus — Akrotiri Salt Lake", url: "https://www.visitcyprus.com/discover-cyprus/nature/excursions/akrotiri-salt-lake/" },
      { name: "Visit Cyprus — Lady's Mile Beach", url: "https://www.visitcyprus.com/discover-cyprus/sun-sea/beaches/lady-s-mile-beach/" },
      { name: "Visit Akrotiri — Environmental Education Centre", url: "https://visitakrotiri.cy/plan-your-visit/akrotiri-environmental-education-centre-aeec/" },
      { name: "Cyprus Mail — Flamingos and rare Melani return to Akrotiri (2026-11-12)", url: "https://cyprus-mail.com/2026/11/12/flamingos-and-rare-melani-return-to-akrotiri" },
    ],
  },
  {
    id: "lefkara", region: "larnaca", types: ["village"], lat: 34.86655, lng: 33.30685, fee: "free",
    posts: [ig("C0rxkqutC9m", "mr_droner_cy", "2023-12-10", true), ig("DS1o7KWjHmk", "cyprus", "2025-12-29", true)],
    sources: [
      { name: "Wikipedia — Pano Lefkara", url: "https://en.wikipedia.org/wiki/Pano_Lefkara" },
      { name: "Visit Cyprus — Lefkara village", url: "https://www.visitcyprus.com/discover-cyprus/rural/villages-rural/lefkara-village-2/" },
      { name: "Visit Cyprus — Local Museum of Traditional Embroidery and Silversmith-work", url: "https://www.visitcyprus.com/discover-cyprus/rural/museums-galleries-rural/local-museum-of-traditional-embroidery-and-silversmith-work-lefkara/" },
    ],
  },
  {
    id: "agora-hotel-lefkara", region: "larnaca", types: ["stay", "food"], lat: 34.8666, lng: 33.30703, fee: null, link: { kind: "dp", path: "agora-hotel" }, gmaps: "2466179010646731865", site: "https://www.theagorahotel.com/",
    posts: [ig("DQgW8ClCsOJ", "wanderlust.nl", "2025-11-01", true)],
    sources: [
      { name: "The Agora Hotel: official site", url: "https://www.theagorahotel.com/" },
      { name: "CBN: the Lefkara landmark that has come back to life", url: "https://www.cbn.com.cy/article/112919/the-agora-hotel-the-lefkara-landmark-that-has-come-back-to-life-pics" },
      { name: "Michelin Guide: The Agora Hotel", url: "https://guide.michelin.com/en/hotels-stays/pano-lefkara/the-agora-hotel-13555" },
    ],
  },
  {
    id: "radisson-blu-larnaca", region: "larnaca", types: ["stay"], lat: 34.93161, lng: 33.63699, fee: null, gmaps: "12397379588922134886", site: "https://www.radissonhotels.com/en-us/hotels/radisson-blu-larnaca",
    posts: [{ ...ig("CzYYsurNiOF", "skybarlarnaca", "2023-11-08", true), own: true }],
    sources: [
      { name: "BIG SEE: Radisson Blu Hotel, Larnaca", url: "https://bigsee.eu/?p=26017" },
      { name: "100% Hotel Design Awards: Radisson Blu Larnaca", url: "https://www.hotelshow.gr/en/design-awards/participation/169" },
    ],
  },
  {
    id: "larnaca-salt-lake", region: "larnaca", types: ["nature", "history"], lat: 34.90608, lng: 33.62026, fee: "free",
    posts: [ig("DZ7g-yTIhUm", "thegingerwanderlust", "2026-06-23", true), ig("DgndQxjx0rk", "nastiaontheisland", "2026-12-06", true), ig("DhD7Rbbhw5C", "boramarkovicphotography", "2026-12-17", true), ig("DTLnK9ACJG0", "cyprus_nature_nikolas_pachipis", "2025-12-29", true), ig("Cp5axIcvQp8", "anthimosmav", "2023-03-17", true)],
    sources: [
      { name: "Wikipedia — Larnaca Salt Lake", url: "https://en.wikipedia.org/wiki/Larnaca_Salt_Lake" },
      { name: "Wikipedia — Hala Sultan Tekke", url: "https://en.wikipedia.org/wiki/Hala_Sultan_Tekke" },
      { name: "Visit Cyprus — Larnaka Salt Lake", url: "https://www.visitcyprus.com/discover-cyprus/nature/excursions/larnaka-larnaca-salt-lake/" },
      { name: "Visit Cyprus — Hala Sultan Tekke", url: "https://www.visitcyprus.com/discover-cyprus/culture/sites-and-monuments/hala-sultan-tekke/" },
    ],
  },
  {
    id: "nicosia-old-town", region: "nicosia", types: ["history"], lat: 35.1699, lng: 33.36229, fee: "free",
    posts: [ig("DhPd1YyiNu9", "benvanleng", "2026-12-22", false), ig("DfRcXfxjO1x", "theislanderstories", "2026-11-03", false)],
    sources: [
      { name: "Wikipedia — Walls of Nicosia", url: "https://en.wikipedia.org/wiki/Walls_of_Nicosia" },
      { name: "Wikipedia — Ledra Street", url: "https://en.wikipedia.org/wiki/Ledra_Street" },
      { name: "Wikipedia — Laiki Geitonia", url: "https://en.wikipedia.org/wiki/Laiki_Geitonia" },
      { name: "Visit Cyprus — The Medieval Walls of Lefkosia", url: "https://www.visitcyprus.com/discover-cyprus/culture/sites-and-monuments/the-medieval-walls-of-lefkosia-nicosia/" },
      { name: "Visit Cyprus — Laïki Geitonia", url: "https://www.visitcyprus.com/discover-cyprus/culture/sites-and-monuments/laiki-geitonia-traditional-neighbourhood/" },
      { name: "Visit Cyprus — Famagusta Gate", url: "https://www.visitcyprus.com/discover-cyprus/culture/sites-and-monuments/famagusta-gate-pyli-ammochostou/" },
    ],
  },
  {
    id: "amyth-nicosia", region: "nicosia", types: ["stay", "food"], lat: 35.17204, lng: 33.36737, fee: null, gmaps: "18205684738552844030", site: "https://www.amythhotels.com/nicosia",
    posts: [ig("DJ9g6IrtHl2", "myfoodcase_cy", "2025-05-22", true)],
    sources: [
      { name: "Amyth of Nicosia: official site", url: "https://www.amythhotels.com/nicosia" },
      { name: "Cyprus Mail: A hotel gem in the heart of historic Nicosia", url: "https://cyprus-mail.com/2025/03/30/a-hotel-gem-in-the-heart-of-historic-nicosia" },
      { name: "Michelin Guide: hotels in Cyprus", url: "https://guide.michelin.com/en/hotels-stays/cyprus" },
    ],
  },
  {
    id: "nissi-beach", region: "ayia-napa", types: ["beach"], lat: 34.98829, lng: 33.9712, fee: "free", link: { kind: "beach", path: "ayia-napa/nissi-beach" },
    posts: [ig("DZtpeK4ASn_", "cyprus", "2026-06-18", true)],
    sources: [
      { name: "Wikipedia — Nissi Beach", url: "https://en.wikipedia.org/wiki/Nissi_Beach" },
      { name: "Visit Cyprus — Nissi Beach", url: "https://www.visitcyprus.com/discover-cyprus/sun-sea/beaches/nissi-beach-blue-flag/" },
    ],
  },
  {
    id: "cape-greco", region: "ayia-napa", types: ["nature"], lat: 34.97535, lng: 34.07582, fee: "free",
    posts: [ig("DhSr6f8qXhG", "katerina_malahovskaja", "2026-12-23", true), ig("Db0D7fOodl1", "simonsnopek", "2026-08-09", true), ig("DUJuQ9TiK_H", "cyprus_nature_nikolas_pachipis", "2026-01-11", true)],
    sources: [
      { name: "Wikipedia — Cape Greco", url: "https://en.wikipedia.org/wiki/Cape_Greco" },
      { name: "Visit Cyprus — Cape Gkreko National Forest Park", url: "https://www.visitcyprus.com/discover-cyprus/nature/excursions/cape-gkreko-national-forest-park/" },
      { name: "Visit Cyprus — Sea Caves — Agioi Anargyroi trail", url: "https://www.visitcyprus.com/discover-cyprus/nature/nature-trails-2/sea-caves-agioi-anargyroi-linear-ammochostos-famagusta-district-cape-gkreko-national-forest-park-nature-trail/" },
      { name: "Visit Cyprus — Konnoi — Cyclops Cave trail", url: "https://www.visitcyprus.com/discover-cyprus/nature/nature-trails-2/konnoi-cyclops-cave-circular-ammochostos-famagusta-district-cape-gkreko-national-forest-park-nature-trail/" },
      { name: "Visit Cyprus — Aphrodite trail (Cape Gkreko)", url: "https://www.visitcyprus.com/discover-cyprus/nature/nature-trails-2/aphrodite-circular-ammochostos-famagusta-district-cape-gkreko-national-forest-park-nature-trail/" },
      { name: "Cyprus Mail — Despite a fence at Cape Greco people just keep jumping (2026-07-18)", url: "https://cyprus-mail.com/2026/07/18/despite-a-fence-at-cape-greco-people-just-keep-jumping" },
      { name: "Cyprus Mail — Tourist dies from fall at Ayia Napa sea caves (2023-04-30)", url: "https://cyprus-mail.com/2023/04/30/tourist-dies-from-fall-at-ayia-napa-sea-caves" },
    ],
  },
  {
    id: "love-bridge-ayia-napa", region: "ayia-napa", types: ["nature"], lat: 34.98255, lng: 34.01647, fee: "free", gmaps: "3036528444922282868",
    posts: [ig("C5RSA_eNLNE", "ayianapaofficial", "2024-04-02", false), ig("DLIAcz6oaau", "simonsnopek", "2025-06-20", true)],
    sources: [
      { name: "Showcaves: Love Bridge", url: "https://showcaves.com/english/cy/karst/LoveBridge.html" },
      { name: "Showcaves: Kamara tou Koraka", url: "https://showcaves.com/english/cy/karst/Koraka.html" },
      { name: "Cyprus Alive: Love Bridge, Ayia Napa", url: "https://cyprusalive.com/location/love-bridge-ayia-napa" },
      { name: "Cyprus Mail: Tourist dies from fall at Ayia Napa sea caves", url: "https://cyprus-mail.com/2023/04/30/tourist-dies-from-fall-at-ayia-napa-sea-caves" },
      { name: "OpenStreetMap: Love Bridge", url: "https://www.openstreetmap.org/node/6605072225" },
      { name: "OpenStreetMap: Kamara tou Koraka", url: "https://www.openstreetmap.org/node/4821054104" },
    ],
  },
  {
    id: "aya-resort", region: "ayia-napa", types: ["stay"], lat: 34.99183, lng: 33.95084, fee: null, link: { kind: "dp", path: "aya-resort" }, gmaps: "12021332631473417765", site: "https://aya-resort.com/",
    posts: [{ ...ig("DXd-cRwk52J", "aya.resort.cyprus", "2026-04-23", false), own: true }],
    sources: [
      { name: "Ayã Resort: official site", url: "https://aya-resort.com/" },
      { name: "Sleeper: Ayã Resort", url: "https://www.sleepermagazine.com/stories/projects/cyprus-to-welcome-aya-resort-in-2026/" },
    ],
  },
  {
    id: "agioi-saranta", region: "ayia-napa", types: ["church", "nature"], lat: 35.00506, lng: 34.03618, fee: "free",
    posts: [ig("C_MtFXoId8_", "myamazingcyprus", "2024-08-28", true), ig("DguVnGBx9wU", "anesthesia.zip", "2026-12-09", true)],
    sources: [
      { name: "Cyprus Mail — Finding Easter peace in a cave church (2025-04-19)", url: "https://cyprus-mail.com/2025/04/19/finding-easter-peace-in-a-cave-church" },
    ],
  },
  {
    id: "green-bay-protaras", region: "ayia-napa", types: ["beach"], lat: 34.99961, lng: 34.06658, fee: "free", link: { kind: "beach", path: "ayia-napa/green-bay" },
    posts: [ig("DbF45IvKZnG", "chooseyourcyprus", "2026-07-22", true)],
    sources: [
      { name: "Visit Cyprus — Green Bay (dive site)", url: "https://www.visitcyprus.com/discover-cyprus/sun-sea/diving/green-bay/" },
      { name: "Wikipedia — Protaras", url: "https://en.wikipedia.org/wiki/Protaras" },
    ],
  },
  // Round 2 (25 December 2026): more reels, any place a visitor can go (food, hotels, nightlife), and @uniquecyprus_ picks.
  {
    id: "hasampoulia-rocks", region: "paphos", types: ["nature"], lat: 34.79583, lng: 32.70244, fee: "free", uc: true,
    posts: [ig("DV3g8iNDOaP", "mr_droner_cy", "2026-03-14", true), ig("CYrJ8kHtNav", "uniquecyprus_", "2022-01-13", false)],
    sources: [
      { name: "Cyprus Alive — Rock of Hasampoulia", url: "https://www.cyprusalive.com/location/rock-of-xasampoulia" },
      { name: "cyprusisland.net — Hasampoulia Rocks", url: "https://cyprusisland.net/attractions/hasampoulia-rocks" },
      { name: "OpenStreetMap — Hazampoulia Rocks", url: "https://www.openstreetmap.org/#map=17/34.79583/32.70244" },
    ],
  },
  {
    id: "olive-tree-beach-cap-st-georges", region: "paphos", types: ["beach"], lat: 34.89324, lng: 32.32505, fee: null, link: { kind: "dp", path: "cap-st-georges" },
    posts: [ig("DO0D-hZir97", "chooseyourcyprus", "2025-09-19", true), ig("DJDzjpeMeJi", "kipr_ekskursii", "2025-04-29", true), ig("DR6bu4_Cr95", "chooseyourcyprus", "2025-12-05", true)],
    sources: [
      { name: "Cap St Georges — leisure and activities", url: "https://www.capstgeorges.com/leisure-and-activities/" },
      { name: "Visit Cyprus — Kafizis Beach", url: "https://www.visitcyprus.com/?p=477712" },
      { name: "OpenStreetMap — Cap St Georges resort and Kafizis Beach", url: "https://www.openstreetmap.org/way/404142266" },
    ],
  },
  {
    id: "paphos-harbour", region: "paphos", types: ["town", "history"], lat: 34.75366, lng: 32.40695, fee: "free",
    posts: [ig("DfppCXIRP0N", "mr_droner_cy", "2026-11-12", true), ig("C_UtrGeNodB", "chooseyourcyprus", "2024-08-30", true)],
    sources: [
      { name: "Visit Cyprus — Pafos (Paphos) Castle", url: "https://www.visitcyprus.com/?p=469295" },
      { name: "Wikipedia — Paphos Castle", url: "https://en.wikipedia.org/wiki/Paphos_Castle" },
      { name: "OpenStreetMap — Paphos Castle", url: "https://www.openstreetmap.org/way/8052789" },
    ],
  },
  {
    id: "sofia-andreas-house-letymvou", region: "paphos", types: ["food", "village"], lat: 34.85556, lng: 32.51361, fee: null,
    posts: [ig("DFS6EusMAUV", "kipr_ekskursii", "2025-01-26", true)],
    sources: [
      { name: "Cyprus Mail — Letymbou pushing its way on to the visitor map (2018)", url: "https://archive.cyprus-mail.com/2018/02/25/letymbou-pushing-way-visitor-map/" },
      { name: "Spaghetti Traveller — visit to Sofia and Andreas's home (2025)", url: "https://spaghettitraveller.com/?p=12731" },
      { name: "Wikipedia — Letymvou", url: "https://en.wikipedia.org/wiki/Letymvou" },
    ],
  },
  {
    id: "white-river-beach", region: "paphos", types: ["beach"], lat: 34.91201, lng: 32.32602, fee: "free",
    posts: [ig("DNGqWwPt1R-", "mr_droner_cy", "2025-08-08", true), ig("C_4tsptMfWa", "kipr_ekskursii", "2024-09-13", true)],
    sources: [
      { name: "Paphos Life — White River Beach", url: "https://www.paphoslife.com/blog/white-river-beach" },
      { name: "Plizio — White River Beach", url: "https://www.plizio.com/en/cyprus/beaches/white-river-beach/" },
      { name: "OpenStreetMap — Paralia Aspropotamou (White River Beach)", url: "https://www.openstreetmap.org/way/330709516" },
    ],
  },
  {
    id: "agios-georgios-pegeias", region: "paphos", types: ["church", "history", "beach"], lat: 34.90266, lng: 32.31977, fee: 2.5, gmaps: "13296749905213358738",
    posts: [ig("DLSsc0utItw", "mr_droner_cy", "2025-06-24", true), ig("Dblb04wsqg8", "cy_aerial", "2026-08-03", true), ig("C719SR9tWg-", "imaura.travels", "2024-06-05", true)],
    sources: [
      { name: "Department of Antiquities: Agios Georgios, Pegeia", url: "https://www.culture.gov.cy/dmculture/da/da.nsf/All/969DA3E3446EF4C3C225719B003BF3AB?OpenDocument" },
      { name: "Visit Cyprus: Agios Georgios Pegeia archaeological site", url: "https://www.visitcyprus.com/discover-cyprus/rural/sites-monuments/agios-georgios-pegeia-archaeological-site-2/" },
      { name: "Pafos Buses: line 616B, Coral Bay – Sea Caves – Agios Georgios", url: "https://www.pafosbuses.com/pafos-city-suburbs-routes-1/616b" },
      { name: "Paphos Life: Agios Georgios harbour", url: "https://www.paphoslife.com/sea/agios-georgios-harbour" },
      { name: "Snorkel Around the World: turtles in the harbour", url: "https://snorkelaroundtheworld.com/?p=18252" },
      { name: "Wikipedia: Yeronisos", url: "https://en.wikipedia.org/wiki/Yeronisos" },
      { name: "Cyprus Mail: PHOS, food that matches stunning location", url: "https://www.cyprus-mail.com/2026/03/04/restaurant-review-food-that-matches-stunning-location" },
    ],
  },
  {
    id: "tala-cat-park", region: "paphos", types: ["activity"], lat: 34.84347, lng: 32.44321, fee: null, site: "https://talacats.com/",
    posts: [ig("C_Kcsf4MWDG", "kipr_ekskursii", "2024-08-26", true)],
    sources: [
      { name: "Tala Cats — the sanctuary, opening hours and address", url: "https://talacats.com/" },
      { name: "The Irish Times — No pause for Paphos cat sanctuary despite pandemic challenges (2021)", url: "https://www.irishtimes.com/news/world/europe/no-pause-for-paphos-cat-sanctuary-despite-pandemic-challenges-1.4710095" },
      { name: "Cyprus Mail — Tala cat park marks the rehoming of 1,000 strays", url: "https://archive.cyprus-mail.com/?p=352760" },
      { name: "OpenStreetMap — Agios Neofytos Cat Park", url: "https://www.openstreetmap.org/?mlat=34.84347&mlon=32.44321#map=17/34.84347/32.44321" },
    ],
  },
  {
    id: "episkopi-cliff-paphos", region: "paphos", types: ["nature", "village"], lat: 34.79418, lng: 32.52572, fee: "free", gmaps: "7179037371069756399",
    posts: [ig("DQ_mkQsjwks", "pixels_above", "2025-11-13", true), ig("Dd4QCpDDZ6-", "georges_petrides", "2026-09-29", false), ig("DhgPc69mTwQ", "jubranelias", "2026-12-29", false)],
    sources: [
      { name: "Cyprus Mail: The 'Meteora' of Cyprus", url: "https://cyprus-mail.com/2022/03/07/the-meteora-of-cyprus" },
      { name: "Episkopi Environmental Information Centre: the village and its rock", url: "https://epeicentre.com/episkopi" },
      { name: "Visit Cyprus: Episkopi Environmental Information Centre", url: "https://www.visitcyprus.com/?p=739392" },
      { name: "Tala Community News: Episkopi rock regeneration", url: "https://talanews.blogspot.com/2023/07/paphos-episkopi-rock-regeneration-now.html" },
      { name: "Cyprus Mail: Study Cyprus as it was formed", url: "https://cyprus-mail.com/2023/08/24/study-cyprus-as-it-was-formed/" },
      { name: "OpenStreetMap: the rock, car park and paths", url: "https://www.openstreetmap.org/way/24984254" },
    ],
  },
  {
    id: "m-boutique-paphos", region: "paphos", types: ["stay"], lat: 34.7565, lng: 32.4145, fee: null, gmaps: "15056438166273082540", site: "https://m-boutiquehotel.com/",
    posts: [{ ...ig("DfRebafSb2g", "mboutiquehotel", "2026-11-03", true), own: true }],
    sources: [
      { name: "M Boutique Hotel: official site", url: "https://m-boutiquehotel.com/" },
      { name: "DOM Live: results of the State Architecture Award 2025", url: "https://dom.com.cy/en/live/digest/cyprus-summed-up-the-results-of-the-state-architectural-award-2025" },
      { name: "Share Architects: M Boutique Hotel", url: "https://awards.share-architects.com/projects/m-boutique-hotel" },
    ],
  },
  {
    id: "serbellas-boutique-hotel", region: "paphos", types: ["stay"], lat: 34.82819, lng: 32.40708, fee: null, site: "https://serbellashotel.com/",
    posts: [ig("DbujT2VO1GJ", "kipr_ekskursii", "2026-08-06", true), ig("DahqyJ3MiAi", "visitcyprus.cy", "2026-07-08", true)],
    sources: [
      { name: "Serbellas Boutique Hotel — official site", url: "https://serbellashotel.com/" },
      { name: "Hotels.com — Serbellas Boutique Hotel", url: "https://uk.hotels.com/ho3699167872/serbellas-boutique-hotel/" },
      { name: "Expedia — Serbellas Boutique Hotel", url: "https://www.expedia.co.uk/Kissonerga-Hotels-Serbellas-Boutique-Hotel.h115567746.Hotel-Information" },
    ],
  },
  {
    id: "st-george-beach-hotel", region: "paphos", types: ["stay", "beach"], lat: 34.80376, lng: 32.39555, fee: null, link: { kind: "dp", path: "st-george-paphos" },
    posts: [ig("DbNIz7Tql--", "chooseyourcyprus", "2026-07-24", true)],
    sources: [
      { name: "St. George Beach Hotel — official site", url: "https://www.stgeorge-hotel.com/" },
      { name: "St. George Beach Hotel — location", url: "https://www.stgeorge-hotel.com/location-chlorakas-paphos-cyprus" },
      { name: "OpenStreetMap — St. George hotel, Chlorakas", url: "https://www.openstreetmap.org/?mlat=34.80376&mlon=32.39555#map=17/34.80376/32.39555" },
    ],
  },
  {
    id: "paphos-aphrodite-waterpark", region: "paphos", types: ["activity"], lat: 34.74226, lng: 32.44137, fee: null, link: { kind: "park", path: "paphos-aphrodite-waterpark" },
    posts: [ig("DbfLT7fKqsk", "chooseyourcyprus", "2026-07-31", true)],
    sources: [
      { name: "Paphos Aphrodite Waterpark — official site", url: "https://www.aphroditewaterpark.com/en" },
      { name: "Paphos Aphrodite Waterpark — location and directions", url: "https://www.aphroditewaterpark.com/en/location-directions" },
      { name: "OpenStreetMap — Paphos Aphrodite Waterpark", url: "https://www.openstreetmap.org/?mlat=34.74226&mlon=32.44137#map=17/34.74226/32.44137" },
    ],
  },
  {
    id: "kritou-terra-waterfalls", region: "latchi", types: ["nature"], lat: 34.96115, lng: 32.42966, fee: null, uc: true,
    posts: [ig("CUxjqOiNvRk", "uniquecyprus_", "2021-10-08", false), ig("DeFP7ryq6F7", "boramarkovicphotography", "2026-10-04", true)],
    sources: [
      { name: "The Paphos Post — Kritou Terra waterfalls and visitor numbers (2020)", url: "https://thepaphospost.com/?p=1062" },
      { name: "in-cyprus via Tala News — Kritou Terra waterfall entrance fee (2021)", url: "https://talanews.blogspot.com/2021/06/community-leader-dismisses-reaction.html" },
      { name: "Cyprus Island — Kremmioti waterfall, Kritou Terra", url: "https://cyprusisland.net/cyprus-waterfalls/kremmioti-waterfall-kritou-terra" },
      { name: "OpenStreetMap — Kremiotis waterfalls and car park", url: "https://www.openstreetmap.org/?mlat=34.96115&mlon=32.42966#map=16/34.96115/32.42966" },
    ],
  },
  {
    id: "limni-pier", region: "latchi", types: ["history"], lat: 35.05752, lng: 32.45439, fee: "free", uc: true,
    posts: [ig("DQefyf8DIjJ", "mr_droner_cy", "2025-10-31", true), ig("CUurv0KDMH-", "uniquecyprus_", "2021-10-07", true)],
    sources: [
      { name: "Cyprus Mail — Neglected pier at Limni still awaiting repair (August 2025)", url: "https://www.cyprus-mail.com/2025/08/02/neglected-pier-at-limni-still-awaiting-repair-says-mayor" },
      { name: "Wikipedia — Marion, Cyprus", url: "https://en.wikipedia.org/wiki/Marion,_Cyprus" },
      { name: "Paphos Life — From Polis to Limni Pier", url: "https://www.paphoslife.com/blog/from-polis-to-limni-pier/6" },
      { name: "OpenStreetMap — Limni Pier", url: "https://www.openstreetmap.org/?mlat=35.05752&mlon=32.45439#map=17/35.05752/32.45439" },
    ],
  },
  {
    id: "baths-of-aphrodite", region: "latchi", types: ["nature", "beach"], lat: 35.05598, lng: 32.34689, fee: "free", link: { kind: "beach", path: "latchi/baths-of-aphrodite-beach" },
    posts: [ig("DbAwPQ0oMUC", "claudia.tafel", "2026-07-20", true), ig("DgFwMVqI5yP", "claudia.tafel", "2026-11-23", true)],
    sources: [
      { name: "Visit Cyprus — Baths of Aphrodite", url: "https://www.visitcyprus.com/discover-cyprus/rural/sites-monuments/baths-of-aphrodite-2/" },
      { name: "Visit Cyprus — Aphrodite (circular) nature trail", url: "https://www.visitcyprus.com/?p=468298" },
      { name: "OpenStreetMap — Baths of Aphrodite and car park", url: "https://www.openstreetmap.org/way/42687303" },
    ],
  },
  {
    id: "kato-pyrgos", region: "latchi", types: ["village", "beach"], lat: 35.18111, lng: 32.68556, fee: "free",
    posts: [ig("DhGiTp4x8zr", "mr_droner_cy", "2026-12-18", true), ig("DHfh2pBtg8q", "chooseyourcyprus", "2025-03-22", true)],
    sources: [
      { name: "Visit Cyprus — Kato Pyrgos village", url: "https://www.visitcyprus.com/?p=472744" },
      { name: "Visit Nicosia — Nicosia's beach in Kato Pyrgos", url: "https://visitnicosia.com.cy/nicosia-beach-in-kato-pyrgos/" },
      { name: "Cyprus Alive — Pyrgos Tyllirias (Troulli, the name of the village)", url: "https://cyprusalive.com/village/nicosia-pyrgos-tyllirias" },
      { name: "OpenStreetMap — medieval tower and lookout (Troulli)", url: "https://www.openstreetmap.org/way/894281085" },
      { name: "Wikipedia — Kato Pyrgos", url: "https://en.wikipedia.org/wiki/Kato_Pyrgos" },
    ],
  },
  {
    id: "argaka", region: "latchi", types: ["village", "beach"], lat: 35.06556, lng: 32.49111, fee: "free",
    posts: [ig("DWOy-xpDDN5", "mr_droner_cy", "2026-03-23", true), ig("C5-PKFONu_1", "chooseyourcyprus", "2024-04-19", true)],
    sources: [
      { name: "Wikipedia — Argaka", url: "https://en.wikipedia.org/wiki/Argaka" },
      { name: "Cyprus Island — Argaka dam", url: "https://cyprusisland.net/cyprus-dams/argaka-dam" },
      { name: "OpenStreetMap — Argaka", url: "https://www.openstreetmap.org/?mlat=35.06556&mlon=32.49111#map=15/35.06556/32.49111" },
    ],
  },
  {
    id: "anassa", region: "latchi", types: ["stay"], lat: 35.04363, lng: 32.37078, fee: null, link: { kind: "spa", path: "latchi/thalassa-spa-anassa" }, site: "https://www.anassa.com/", pick: true,
    posts: [ig("DZmlu6JN_r5", "cypruslikealocal", "2026-06-15", true), ig("DghVBazMiTc", "travelseenofficial", "2026-12-04", true), { ...ig("DgzP97PhOBx", "anassa_resort", "2026-12-11", false), own: true }],
    sources: [
      { name: "anassa.com — the hotel's website", url: "https://www.anassa.com/" },
      { name: "Wellbeing Escapes — Anassa", url: "https://www.wellbeingescapes.com/cyprus-retreats/anassa/296" },
      { name: "CBN — the renovation of Anassa", url: "https://www.cbn.com.cy/article/127397" },
    ],
  },
  {
    id: "nalu-latchi", region: "latchi", types: ["stay"], lat: 35.03896, lng: 32.39687, fee: null, gmaps: "16015852761412784573", site: "https://www.leonardo-hotels.com/latchi/nalu-latchi-leonardo-limited-edition", pick: true,
    posts: [{ ...ig("DZKFSgPDM8M", "nalu_latchi", "2026-06-04", false), own: true }],
    sources: [
      { name: "Leonardo Hotels — NALU Latchi, the hotel's website", url: "https://www.leonardo-hotels.com/latchi/nalu-latchi-leonardo-limited-edition" },
      { name: "Leonardo Hotels — NALU Latchi facilities", url: "https://www.leonardohotels.co.uk/latchi/nalu-latchi-leonardo-limited-edition/facilities" },
      { name: "DOM — Luxury 5-star hotel opened in Latchi", url: "https://dom.com.cy/en/live/digest/luxury-5-star-hotel-opened-in-latchi/" },
      { name: "ered.gr — Leonardo Hotels strengthens Cyprus presence with €87m project", url: "https://ered.gr/en/leonardo-hotels-strengthens-cyprus-presence-with-e87m-project/" },
    ],
  },
  {
    id: "periyiali-beach-latchi", region: "latchi", types: ["food", "beach"], lat: 35.04098, lng: 32.38579, fee: null, link: { kind: "food", path: "latchi/periyiali-beach" },
    posts: [ig("DeXEqmcoF3e", "claudia.tafel", "2026-10-11", true)],
    sources: [
      { name: "Periyiali Beach — official site", url: "https://www.periyialibeach.com/" },
      { name: "Periyiali Beach — menu", url: "https://www.periyialibeach.com/menu" },
      { name: "OpenStreetMap — Periyiali", url: "https://www.openstreetmap.org/?mlat=35.04098&mlon=32.38579#map=17/35.04098/32.38579" },
    ],
  },
  {
    id: "governors-beach", region: "limassol", types: ["beach"], lat: 34.71225, lng: 33.27196, fee: "free", link: { kind: "beach", path: "limassol/governors-beach" }, uc: true,
    posts: [ig("DAKxYWuNVNS", "chooseyourcyprus", "2024-09-20", true), ig("COGhZrynQSs", "uniquecyprus_", "2021-04-25", false), ig("CTckE3Ot2B_", "uniquecyprus_", "2021-09-05", false)],
    sources: [
      { name: "Wikipedia — Governor's Beach, Limassol", url: "https://en.wikipedia.org/wiki/Governor%27s_Beach,_Limassol" },
      { name: "Cyprus Alive — Governor's Beach", url: "https://www.cyprusalive.com/location/governors-beach" },
      { name: "OpenStreetMap — Governor's Beach", url: "https://www.openstreetmap.org/way/1015426657" },
    ],
  },
  {
    id: "white-stones-limassol", region: "limassol", types: ["nature", "beach"], lat: 34.70647, lng: 33.23449, fee: "free", gmaps: "10156503879381645314",
    posts: [ig("C14eQRjNYvh", "froggyxmedia", "2024-01-09", true), ig("C4vrp6QLYPe", "ladroneuse", "2024-03-20", true), ig("C_NqKtUIp8k", "odkrywamycypr", "2024-08-28", true)],
    sources: [
      { name: "BeachAtlas: Agios Georgios Alamanou", url: "https://www.beachatlas.com/agios-georgios-alamanou" },
      { name: "ix-andromeda: Governor's Beach and the shore to the west", url: "https://ix-andromeda.com/en/lemesos/akte-tou-kubernete.html" },
      { name: "Komoot: White Rocks of Governor's Beach", url: "https://www.komoot.com/highlight/4008602" },
      { name: "Wikipedia: Governor's Beach, Limassol", url: "https://en.wikipedia.org/wiki/Governor%27s_Beach,_Limassol" },
      { name: "OpenStreetMap: White Rocks and car parks", url: "https://www.openstreetmap.org/node/4212294394" },
    ],
  },
  {
    id: "amathus", region: "limassol", types: ["history"], lat: 34.71064, lng: 33.14262, fee: 2.5, uc: true,
    posts: [ig("DOQBfWvCucO", "chooseyourcyprus", "2025-09-05", true), ig("CLUmhyfH5nW", "uniquecyprus_", "2021-02-15", false)],
    sources: [
      { name: "Visit Cyprus — Amathous Archaeological Site", url: "https://www.visitcyprus.com/discover-cyprus/culture/sites-and-monuments/amathous-archaeological-site/" },
      { name: "Wikipedia — Amathus", url: "https://en.wikipedia.org/wiki/Amathus" },
      { name: "Visit Cyprus — Amathus Archaeological Site (dive site)", url: "https://www.visitcyprus.com/discover-cyprus/sports-training/sports-diving/amathus-archaeological-site/" },
    ],
  },
  {
    id: "molos-limassol", region: "limassol", types: ["town"], lat: 34.67529, lng: 33.04811, fee: "free", uc: true,
    posts: [ig("DHwGw5atECu", "chooseyourcyprus", "2025-03-28", true), ig("CVmuK9ftnC1", "uniquecyprus_", "2021-10-29", false)],
    sources: [
      { name: "Visit Cyprus — Multifunctional Seaside Park", url: "https://www.visitcyprus.com/discover-cyprus/culture/sites-and-monuments/multifunctional-seaside-park/" },
      { name: "Wikipedia — Limassol Molos", url: "https://en.wikipedia.org/wiki/Limassol_Molos" },
      { name: "Limassol Municipality — Sculpture Park", url: "https://www.limassol.org.cy/en/parko-gliptikis" },
      { name: "Wikipedia — Limassol Castle", url: "https://en.wikipedia.org/wiki/Limassol_Castle" },
    ],
  },
  {
    id: "limassol-marina", region: "limassol", types: ["town"], lat: 34.66756, lng: 33.03901, fee: "free", gmaps: "2282985947163834903", site: "https://www.limassolmarina.com/",
    posts: [{ ...ig("DhA5fl2BOqq", "limassolmarina", "2026-12-16", false), own: true }, ig("Ce0GSZMKPN_", "kipr_ekskursii", "2022-06-15", true)],
    sources: [
      { name: "Limassol Marina: official website", url: "https://www.limassolmarina.com/" },
      { name: "Limassol Marina: fast entry, fast exit (car park)", url: "https://www.limassolmarina.com/article/fast-entry-fast-exit" },
      { name: "Limassol Municipality: Limassol Marina", url: "https://www.limassol.org.cy/en/Marina-Lemesou" },
      { name: "CyprusProfile: Limassol Marina's official opening", url: "https://www.cyprusprofile.com/news/limassol-marinas-official-opening" },
      { name: "CYMEPA: Blue Flags 2026", url: "https://www.cymepa.org.cy/uploads/8475499772.pdf" },
    ],
  },
  {
    id: "kouris-dam", region: "limassol", types: ["nature"], lat: 34.72706, lng: 32.91841, fee: "free", uc: true,
    posts: [ig("CVlW4OYDukT", "mr_droner_cy", "2021-10-28", true), ig("CUW3IhZtpcG", "uniquecyprus_", "2021-09-28", false)],
    sources: [
      { name: "Wikipedia — Kouris Dam", url: "https://en.wikipedia.org/wiki/Kouris_Dam" },
      { name: "Cyprus Mail — Reservoir levels over double from same time last year (2026-08-24)", url: "https://cyprus-mail.com/2026/08/24/reservoir-levels-over-double-from-same-time-last-year" },
    ],
  },
  {
    id: "amirou-monastery", region: "limassol", types: ["church"], lat: 34.79473, lng: 33.04233, fee: "free", gmaps: "11003500106574222977",
    posts: [],
    sources: [
      { name: "Apsiou community: religious life", url: "https://apsiou.org/en/?p=1669" },
      { name: "Orthodoxia News Agency: the monastery of Panagia Amirou (in Greek)", url: "https://www.orthodoxianewsagency.gr/pdf.php?id=907034" },
      { name: "Cyprus Alive: Amirou Monastery", url: "https://cyprusalive.com/iera-moni-panagias-amirous-amirou-holy-monastery-apsiou" },
      { name: "OpenStreetMap: the convent and its car park", url: "https://www.openstreetmap.org/node/10593985366" },
    ],
  },
  {
    id: "st-raphael-beach", region: "limassol", types: ["beach", "stay"], lat: 34.71283, lng: 33.16739, fee: null, link: { kind: "dp", path: "st-raphael" }, uc: true,
    posts: [ig("CSpCVX2Ngcr", "uniquecyprus_", "2021-08-16", false)],
    sources: [
      { name: "straphael.com — St Raphael Resort", url: "https://www.straphael.com/" },
      { name: "St Raphael online shop — Day Pass", url: "https://shop.straphael.com/hotel-services/p/day-pass" },
      { name: "Oyster — St Raphael Resort", url: "https://www.oyster.com/cyprus/hotels/st-raphael-resort/" },
    ],
  },
  {
    id: "avdimou", region: "limassol", types: ["village", "beach"], lat: 34.69585, lng: 32.76208, fee: "free", uc: true,
    posts: [ig("CKrfjOen0cl", "uniquecyprus_", "2021-01-30", false)],
    sources: [
      { name: "Wikipedia — Avdimou", url: "https://en.wikipedia.org/wiki/Avdimou" },
      { name: "Cyprus Alive — Avdimou", url: "https://cyprusalive.com/village/limassol-avdimou" },
    ],
  },
  {
    id: "eptagoneia", region: "limassol", types: ["village"], lat: 34.84675, lng: 33.15839, fee: "free", uc: true,
    posts: [ig("CKmHFkmH18h", "uniquecyprus_", "2021-01-28", false)],
    sources: [
      { name: "Wikipedia — Eptagoneia", url: "https://en.wikipedia.org/wiki/Eptagoneia" },
      { name: "Cyprus Alive — Eptagoneia", url: "https://www.cyprusalive.com/village/limassol-eptagoneia" },
      { name: "OpenStreetMap — Eptagoneia", url: "https://www.openstreetmap.org/node/268703931" },
    ],
  },
  {
    id: "ladys-mile", region: "limassol", types: ["beach"], lat: 34.62042, lng: 33.00427, fee: "free", link: { kind: "beach", path: "limassol/ladys-mile-beach" }, uc: true,
    posts: [ig("CKJ-DnBhjus", "uniquecyprus_", "2021-01-17", false)],
    sources: [
      { name: "Visit Cyprus — Lady's Mile Beach", url: "https://www.visitcyprus.com/discover-cyprus/sun-sea/beaches/lady-s-mile-beach/" },
      { name: "Wikipedia — Limassol Salt Lake", url: "https://en.wikipedia.org/wiki/Limassol_Salt_Lake" },
    ],
  },
  {
    id: "moni", region: "limassol", types: ["village", "church"], lat: 34.73799, lng: 33.202, fee: "free", uc: true,
    posts: [ig("CKD1wwmhZRW", "uniquecyprus_", "2021-01-15", false)],
    sources: [
      { name: "Wikipedia — Moni, Cyprus", url: "https://en.wikipedia.org/wiki/Moni,_Cyprus" },
      { name: "Cyprus Alive — Moni", url: "https://cyprusalive.com/village/limassol-moni" },
    ],
  },
  {
    id: "episkopi-limassol", region: "limassol", types: ["village"], lat: 34.67043, lng: 32.90186, fee: "free", uc: true,
    posts: [ig("CKBo4fnhdPU", "uniquecyprus_", "2021-01-14", false)],
    sources: [
      { name: "Wikipedia — Episkopi, Limassol", url: "https://en.wikipedia.org/wiki/Episkopi,_Limassol" },
      { name: "Visit Cyprus — Kourion Archaeological Site", url: "https://www.visitcyprus.com/discover-cyprus/culture/sites-and-monuments/kourion-archaeological-site/" },
      { name: "Department of Antiquities — News", url: "https://www.culture.gov.cy/dmculture/da/da.nsf/DMLnews_en/DMLnews_en?OpenDocument" },
    ],
  },
  {
    id: "amara-limassol", region: "limassol", types: ["stay"], lat: 34.71356, lng: 33.1554, fee: null, link: { kind: "dp", path: "amara" }, uc: true,
    posts: [ig("CW5MLMuDue4", "uniquecyprus_", "2021-11-30", true)],
    sources: [
      { name: "amarahotel.com — leisure and pools", url: "https://www.amarahotel.com/leisure/" },
      { name: "amarahotel.com — contact us", url: "https://www.amarahotel.com/contact-us/" },
    ],
  },
  {
    id: "euphoria-art-land", region: "limassol", types: ["stay"], lat: 34.72571, lng: 33.18951, fee: null, gmaps: "3513780850476700401", fb: "https://www.facebook.com/euphoriartland/", insta: true,
    posts: [ig("CrgokDaNxcv", "anthimosmav", "2023-04-26", true), ig("C759ZJYtlsC", "pixels_above", "2024-06-07", true), { ...ig("Bpr_zOnFGkS", "euphoriaartland", "2018-11-02", false), own: true }],
    sources: [
      { name: "Cyprus Mail: Euphoria Art Land explodes onto the landscape", url: "https://archive.cyprus-mail.com/2018/05/20/euphoria-art-land-explodes-onto-the-landscape/" },
      { name: "Welcome Magazine: a wonderland built for a good cause", url: "https://www.welcomemagazinecy.com/welcome-magazine/2018/10/01/euphoria-art-land-a-wonderland-built-for-a-good-cause" },
      { name: "Limassol Chamber of Commerce: Euphoria Art Land", url: "https://www.limassolchamber.eu/En/articles/899/2019/05/09/Euphoria-Art-Land--A-new--one-of-a-kind-place-created" },
      { name: "Airbnb: the Blue House", url: "https://www.airbnb.com/rooms/24998772" },
      { name: "Airbnb: the Color House", url: "https://www.airbnb.com/rooms/25026048" },
      { name: "Airbnb: the Earth House", url: "https://www.airbnb.com/rooms/25023847" },
      { name: "OpenStreetMap: the property", url: "https://www.openstreetmap.org/way/772939787" },
    ],
  },
  {
    id: "zero-sei-limassol", region: "limassol", types: ["food"], lat: 34.68641, lng: 33.0588, fee: null,
    posts: [ig("DIijuKQtNBJ", "natasha.makar0va", "2025-04-17", true)],
    sources: [
      { name: "Wolt — Zero Sei Trattoria", url: "https://wolt.com/en/cyp/limassol/restaurant/zero-sei-trattoria" },
      { name: "Visit Cyprus — Zero Sei Trattoria Romana", url: "https://www.visitcyprus.com/discover-cyprus/gastronomy/zero-sei-trattoria-romana/" },
    ],
  },
  {
    id: "pissouri", region: "limassol", types: ["village"], lat: 34.67116, lng: 32.70203, fee: "free",
    posts: [ig("C8gdNittVAG", "chooseyourcyprus", "2024-06-21", true)],
    sources: [
      { name: "Visit Cyprus — Pissouri village", url: "https://www.visitcyprus.com/discover-cyprus/rural/villages-rural/pissouri-village-2/" },
      { name: "Wikipedia — Pissouri", url: "https://en.wikipedia.org/wiki/Pissouri" },
      { name: "Visit Cyprus — Pissouri Beach", url: "https://www.visitcyprus.com/discover-cyprus/sun-sea/beaches/pissouri-beach-blue-flag/" },
    ],
  },
  {
    id: "limassol-saturday-market", region: "limassol", types: ["food"], lat: 34.66941, lng: 33.02565, fee: "free",
    posts: [ig("DaHja8GsFVp", "kipr_ekskursii", "2026-06-27", true), ig("C3wrUSuCudw", "kipr_ekskursii", "2024-02-24", true), ig("DEt1LwOMYK0", "kipr_ekskursii", "2025-01-11", true)],
    sources: [
      { name: "Tala News (from Philenews) — Limassol market change of location from 7 January 2023", url: "https://talanews.blogspot.com/2023/01/limassol-market-change-of-location-wef.html" },
      { name: "CyLaw — Limassol Municipality market regulations (2022)", url: "https://www.cylaw.org/KDP/data/2022_1_489.pdf" },
      { name: "Limassol Municipality — instructions to the stallholders of the laiki agora", url: "https://www.limassol.org.cy/uploads/Services-pdf/3e00747a51.pdf" },
      { name: "OpenStreetMap — Limassol Saturday Market", url: "https://www.openstreetmap.org/node/12683712563" },
    ],
  },
  {
    id: "agios-epiktitos-tavern", region: "limassol", types: ["food"], link: { kind: "food", path: "limassol/agios-epiktitos" }, lat: 34.74302, lng: 33.13129, fee: null,
    posts: [ig("DKlr0dKN_0N", "chooseyourcyprus", "2025-06-06", true)],
    sources: [
      { name: "Cyprus Mail — Restaurant review: Ayios Epiktitos tavern, Limassol (2024-05-15)", url: "https://cyprus-mail.com/2024/05/15/restaurant-review-ayios-epiktitos-tavern-limassol" },
      { name: "OpenStreetMap — Agios Epiktitos", url: "https://www.openstreetmap.org/node/11343167469" },
      { name: "Wikipedia — Armenochori, Cyprus", url: "https://en.wikipedia.org/wiki/Armenochori,_Cyprus" },
    ],
  },
  {
    id: "leila-limassol", region: "limassol", types: ["food"], lat: 34.6863, lng: 33.05495, fee: null, pick: true, link: { kind: "food", path: "limassol/leila" },
    posts: [ig("DGm0daQM2zz", "kipr_ekskursii", "2025-02-27", true)],
    sources: [
      { name: "leila.cy — Leila, modern Georgian restaurant in Limassol", url: "https://leila.cy/" },
      { name: "OpenStreetMap — Leila", url: "https://www.openstreetmap.org/node/2739109452" },
    ],
  },
  {
    id: "novikov-limassol", region: "limassol", types: ["food"], link: { kind: "food", path: "limassol/novikov-limassol" }, lat: 34.70341, lng: 33.10864, fee: null,
    posts: [ig("DNnzNHbs4yg", "kipr_ekskursii", "2025-08-21", true)],
    sources: [
      { name: "novikovlimassol.com — Novikov Limassol", url: "https://novikovlimassol.com/" },
      { name: "Cyprus Mail — Novikov Limassol celebrates Cypriot Easter traditions (2026-04-09)", url: "https://cyprus-mail.com/2026/04/09/novikov-limassol-celebrates-cypriot-easter-traditionswith-chef-elleni-katalanos" },
      { name: "OpenStreetMap — Novikov", url: "https://www.openstreetmap.org/node/13279159850" },
    ],
  },
  {
    id: "tea-gallery-limassol", region: "limassol", types: ["food"], lat: 34.68003, lng: 33.05275, fee: null,
    posts: [ig("DVAp9ybDGz2", "kipr_ekskursii", "2026-02-20", true)],
    sources: [
      { name: "teagallery.cy — About Tea Gallery Cyprus", url: "https://teagallery.cy/pages/about-us" },
      { name: "OpenStreetMap — 28 Oktovriou 277 (Marina Court)", url: "https://www.openstreetmap.org/way/166683995" },
    ],
  },
  {
    id: "salone-limassol", region: "limassol", types: ["food"], lat: 34.68779, lng: 33.04648, fee: null, pick: true, link: { kind: "food", path: "limassol/salone" },
    posts: [ig("DZaS8r-M4io", "kipr_ekskursii", "2026-06-10", true)],
    sources: [
      { name: "Cyprus Mail — Restaurant review: Salone, Limassol (2024-08-07)", url: "https://cyprus-mail.com/2024/08/07/restaurant-review-salone-limassol" },
      { name: "Wolt — Salone Pizza Pasta Bar", url: "https://wolt.com/en/cyp/limassol/restaurant/salone-pizza-pasta-bar" },
      { name: "OpenStreetMap — Salone", url: "https://www.openstreetmap.org/node/13566584601" },
    ],
  },
  {
    id: "amathus-beach-hotel", region: "limassol", types: ["stay"], lat: 34.70919, lng: 33.13289, fee: null, link: { kind: "dp", path: "amathus-beach-hotel" },
    posts: [ig("DZzAs4YKFBB", "chooseyourcyprus", "2026-06-19", true)],
    sources: [
      { name: "amathuslimassol.com — facilities and services", url: "https://www.amathuslimassol.com/luxury-facilities-services/" },
      { name: "amathuslimassol.com — family beach, pool and waterslides", url: "https://www.amathuslimassol.com/family-vacations-cyprus/family-pool-waterslides/" },
      { name: "Oyster — Amathus Beach Hotel Limassol", url: "https://oyster.com/cyprus/hotels/amathus-beach-hotel-limassol" },
    ],
  },
  {
    id: "cyprus-classic-motor-museum", region: "limassol", types: ["activity"], lat: 34.66561, lng: 32.99301, fee: 20,
    posts: [ig("C3W50jUKKXB", "kipr_ekskursii", "2024-02-14", true)],
    sources: [
      { name: "Cyprus Historic and Classic Motor Museum — tickets and prices (19 November 2025)", url: "https://cyprusmotormuseum.com.cy/prices/" },
      { name: "Cyprus Historic and Classic Motor Museum — opening hours", url: "https://cyprusmotormuseum.com.cy/opening-hours/" },
      { name: "Visit Cyprus — Cyprus Historic and Classic Motor Museum", url: "https://www.visitcyprus.com/discover-cyprus/culture/museums-galleries/cyprus-historic-and-classic-motor-museum/" },
      { name: "OpenStreetMap — Cyprus Historic & Classic Motor Museum", url: "https://www.openstreetmap.org/node/4841547321" },
    ],
  },
  {
    id: "zapallo-bay", region: "limassol", types: ["beach", "nature"], lat: 34.66968, lng: 32.8524, fee: "free", uc: true,
    posts: [ig("CKPGlxvhaPH", "uniquecyprus_", "2021-01-19", false)],
    sources: [
      { name: "Cyprus Mail — A path to the sea: trekking to tucked-away Zapalo beach (2021-05-27)", url: "https://cyprus-mail.com/2021/05/27/a-path-to-the-sea-trekking-to-tucked-away-zapalo-beach" },
      { name: "Pissouri Bay Divers — Zapallo Bay", url: "https://pissouribaydivers.com/dives-packages/zapallo-bay" },
      { name: "OpenStreetMap — Zapalo bay", url: "https://www.openstreetmap.org/node/9069994217" },
    ],
  },
  {
    id: "vouni", region: "troodos", types: ["village"], lat: 34.82436, lng: 32.83384, fee: "free", uc: true,
    posts: [ig("Ca4zsketjXm", "uniquecyprus_", "2022-03-09", false), ig("CTufjRCtJJd", "uniquecyprus_", "2021-09-12", false)],
    sources: [
      { name: "Cyprus Alive — Vouni", url: "https://cyprusalive.com/village/limassol-vouni" },
      { name: "OpenStreetMap — Vouni", url: "https://www.openstreetmap.org/node/292225161" },
    ],
  },
  {
    id: "gerovasa", region: "troodos", types: ["village", "nature"], lat: 34.81348, lng: 32.74641, fee: "free", uc: true,
    posts: [ig("CKecAuBHbs7", "uniquecyprus_", "2021-01-25", false), ig("DV8SmnTArjE", "cyprus_nature_nikolas_pachipis", "2026-03-15", true), ig("DYZUJzZiIEz", "cyprus_nature_nikolas_pachipis", "2026-05-16", true)],
    sources: [
      { name: "Wikipedia — Gerovasa", url: "https://en.wikipedia.org/wiki/Gerovasa" },
      { name: "Cyprus Alive — Gerovasa", url: "https://cyprusalive.com/village/limassol-gerovasa" },
      { name: "Cyprus Mail — Terra Cypria claims works continue at Trozena (2026-07-25)", url: "https://cyprus-mail.com/2026/07/25/terra-cypria-claims-works-continue-at-trozena-local-authority-says-construction-stopped" },
    ],
  },
  {
    id: "vasa-koilaniou", region: "troodos", types: ["village"], lat: 34.83368, lng: 32.79173, fee: "free",
    posts: [ig("DJLhQNFsRVw", "chooseyourcyprus", "2025-05-02", true)],
    sources: [
      { name: "Visit Cyprus — Vasa Koilaniou village", url: "https://www.visitcyprus.com/discover-cyprus/rural/villages-rural/vasa-koilaniou-village-2/" },
      { name: "Wikipedia — Vasa Koilaniou", url: "https://en.wikipedia.org/wiki/Vasa_Koilaniou" },
    ],
  },
  {
    id: "lofou", region: "troodos", types: ["village"], lat: 34.8159, lng: 32.87542, fee: "free",
    posts: [ig("C_CrHaJN_RW", "chooseyourcyprus", "2024-08-23", true)],
    sources: [
      { name: "Visit Cyprus — Lofou village", url: "https://www.visitcyprus.com/discover-cyprus/rural/villages-rural/lofou-village-2/" },
      { name: "Wikipedia — Lofou", url: "https://en.wikipedia.org/wiki/Lofou" },
    ],
  },
  {
    id: "alona", region: "troodos", types: ["village"], lat: 34.93378, lng: 33.04003, fee: "free", uc: true,
    posts: [ig("CY6Vnact1ln", "uniquecyprus_", "2022-01-19", false), ig("DgYGWz3Beyt", "boramarkovicphotography", "2026-11-30", true), ig("Dg93Tbhl1kE", "boramarkovicphotography", "2026-12-15", false)],
    sources: [
      { name: "Visit Cyprus — Alona village", url: "https://www.visitcyprus.com/discover-cyprus/rural/villages-rural/alona-village-2/" },
      { name: "Wikipedia — Alona, Cyprus", url: "https://en.wikipedia.org/wiki/Alona,_Cyprus" },
    ],
  },
  {
    id: "platres", region: "troodos", types: ["village"], lat: 34.88862, lng: 32.86486, fee: "free", uc: true,
    posts: [ig("CY3r9PBNszZ", "uniquecyprus_", "2022-01-18", false), ig("DgSTY8as47Y", "visitcyprus.cy", "2026-11-28", true)],
    sources: [
      { name: "Visit Cyprus — Platres village", url: "https://www.visitcyprus.com/discover-cyprus/rural/villages-rural/platres-village-2/" },
      { name: "Wikipedia — Platres", url: "https://en.wikipedia.org/wiki/Platres" },
      { name: "Department of Forests — Closed nature trails in Troodos from 17 December 2026 (gov.cy, in Greek)", url: "https://www.gov.cy/georgia-agrotiki-anaptyxi-perivallon/anakoinosi-tou-tmimatos-dason-anaforika-me-kleista-monopatia-meletis-tis-fysis/" },
    ],
  },
  {
    id: "pedoulas", region: "troodos", types: ["village", "church"], lat: 34.96739, lng: 32.82877, fee: "free", uc: true,
    posts: [ig("CYZLowNNV0p", "uniquecyprus_", "2022-01-06", false)],
    sources: [
      { name: "Visit Cyprus — Pedoulas village", url: "https://www.visitcyprus.com/discover-cyprus/rural/villages-rural/pedoulas-village-2/" },
      { name: "Wikipedia — Pedoulas", url: "https://en.wikipedia.org/wiki/Pedoulas" },
      { name: "Wikipedia — Painted Churches in the Troodos Region", url: "https://en.wikipedia.org/wiki/Painted_Churches_in_the_Troodos_Region" },
    ],
  },
  {
    id: "moutoullas", region: "troodos", types: ["village", "church"], lat: 34.98404, lng: 32.82466, fee: "free", gmaps: "3375700475403605377",
    posts: [ig("Dejb1P4og4l", "my_mountain_cyprus", "2026-10-16", true), ig("DdmVIy4tGrI", "cyprusmomentss", "2026-09-22", true), ig("DZhdJiACMZD", "cyprus_nature_nikolas_pachipis", "2026-06-13", true), ig("DZzfDtciOj6", "cyprus_nature_nikolas_pachipis", "2026-06-20", true)],
    sources: [
      { name: "Visit Cyprus: Panagia tou Moutoulla", url: "https://www.visitcyprus.com/?p=469433" },
      { name: "Visit Cyprus: Panagia tou Moutoulla, rural guide", url: "https://www.visitcyprus.com/?p=471895" },
      { name: "Cyprus National Commission for UNESCO: kneading trough carving", url: "https://unesco.org.cy/Programmes-Kneading_trough_carving,EN-PROGRAMMES-04-02-03-45,EN" },
      { name: "Moutoullas community council", url: "https://moutoullas.com.cy/" },
      { name: "My Troodos: Marathasa valley villages", url: "https://mytroodos.com/marathasa-valley-villages/" },
      { name: "Wikipedia: Kykkos watermill", url: "https://en.wikipedia.org/wiki/Kykkos_watermill" },
    ],
  },
  {
    id: "corner-mill-kakopetria", region: "troodos", types: ["food", "history"], lat: 34.9894, lng: 32.90162, fee: null, link: { kind: "food", path: "troodos/mylos-the-mill" }, uc: true,
    posts: [ig("CU4vj2QNTnK", "uniquecyprus_", "2021-10-11", false)],
    sources: [
      { name: "CyprusNet — The Mill Hotel (history of the mill)", url: "https://cyprusnet.com/the-mill-hotel" },
      { name: "The Mill Hotel, Kakopetria", url: "http://www.millhotelcyprus.com/" },
      { name: "Cyprus Island — Kakopetria watermills", url: "https://cyprusisland.net/attractions/kakopetria-watermills" },
    ],
  },
  {
    id: "elia-bridge", region: "troodos", types: ["history", "nature"], lat: 34.89589, lng: 32.77425, fee: "free", uc: true,
    posts: [ig("CNINzP0HX0G", "uniquecyprus_", "2021-04-01", false), ig("DXEQRACCPma", "cyprus_nature_nikolas_pachipis", "2026-04-13", true)],
    sources: [
      { name: "Department of Forests — Nature trails in state forests (gov.cy, in Greek)", url: "https://www.gov.cy/moa-fd/documents/forests-department-monopatia/" },
      { name: "Department of Forests — Recreation sites map (trails and trailheads)", url: "https://experience.arcgis.com/experience/f1cebf423e374f6c8d948b265ccbd3ca" },
      { name: "OpenStreetMap — Elia Medieval Bridge", url: "https://www.openstreetmap.org/node/291862793" },
    ],
  },
  {
    id: "tzelefos-bridge", region: "troodos", types: ["history", "nature"], lat: 34.88986, lng: 32.7472, fee: "free", uc: true,
    posts: [ig("CKhB6hInUMs", "uniquecyprus_", "2021-01-26", false), ig("CKbvE5GHPQD", "uniquecyprus_", "2021-01-24", false)],
    sources: [
      { name: "Wikipedia — Diarizos River", url: "https://en.wikipedia.org/wiki/Diarizos_River" },
      { name: "Visit Cyprus — Proposed itineraries (Deputy Ministry of Tourism, PDF)", url: "https://www.visitcyprus.com/wp-content/uploads/files/cruises/CYPRUS_ITINERARIES.pdf" },
      { name: "Wikipedia (Greek) — Diarizos river", url: "https://el.wikipedia.org/wiki/%CE%94%CE%B9%CE%B1%CF%81%CE%AF%CE%B6%CE%BF%CF%82_%CF%80%CE%BF%CF%84%CE%B1%CE%BC%CF%8C%CF%82" },
      { name: "Department of Forests — Nature trails in state forests (gov.cy, in Greek)", url: "https://www.gov.cy/moa-fd/documents/forests-department-monopatia/" },
    ],
  },
  {
    id: "linos-winery-omodos", region: "troodos", types: ["food"], link: { kind: "wine", path: "limassol/linos-winery" }, lat: 34.8384, lng: 32.80941, fee: null,
    posts: [ig("C5i62SaCd5z", "kipr_ekskursii", "2024-04-09", true)],
    sources: [
      { name: "Linos Winery — About us", url: "https://linoswinery.com/about-us/" },
      { name: "Linos Winery — Visit us", url: "https://linoswinery.com/visit-us/" },
      { name: "OpenStreetMap — Linos winery", url: "https://www.openstreetmap.org/way/1109015187" },
    ],
  },
  {
    id: "ambelikos-potamitissa", region: "troodos", types: ["stay", "food"], lat: 34.9108771, lng: 32.9886523, fee: null, gmaps: "18410118451934127958", site: "https://ambelikos.com/", fb: "https://www.facebook.com/Ambelikos/", pick: true,
    posts: [ig("DdvYkagKMRa", "chooseyourcyprus", "2026-09-26", true), ...([["DZ5CcVUKAj0", "2026-06-22"], ["DRXGH6cgmC0", "2025-11-22"], ["DRXFryYAmFc", "2025-11-22"]] as const).map(([id, date]) => ({ ...ig(id, "ambelikos_hotel", date, false), own: true }))],
    sources: [
      { name: "Ambelikos: the hotel's website", url: "https://ambelikos.com/" },
      { name: "Cyprus Agrotourism: Ambelikos Traditional Agrohotel", url: "https://www.agrotourism.com.cy/property/ambelikos-traditional-agrohotel" },
      { name: "Cyprus-hotel.com: Ambelikos", url: "https://www.cyprus-hotel.com/ambelikos" },
    ],
  },
  {
    id: "pendeli-resort", region: "troodos", types: ["stay"], lat: 34.888277, lng: 32.8634639, fee: null, gmaps: "2073524930085156534", site: "https://www.pendeliresort.com/", pick: true,
    posts: ([["DfEjfZoxK9F", "2026-10-29", true], ["DfO0_jPF0hh", "2026-11-02", false], ["Df9LSPuKORg", "2026-11-20", false], ["DgPM29SJn4U", "2026-11-27", false], ["De8zbBNCSWi", "2026-10-26", false]] as const).map(([id, date, reel]) => ({ ...ig(id, "pendeli.resort", date, reel), own: true })),
    sources: [
      { name: "Pendeli Resort: questions and answers", url: "https://www.pendeliresort.com/faq" },
      { name: "CBN: the renovated Pendeli Resort is back open", url: "https://www.cbn.com.cy/article/115820/renovated-pendeli-resort-in-platres-is-back-open-for-business" },
      { name: "Sunvil: Pendeli Resort", url: "https://www.sunvil.co.uk/holidays/cyprus/troodos-mountains/platres/accommodation/pendeli-resort" },
    ],
  },
  {
    id: "casale-panayiotis", region: "troodos", types: ["stay"], lat: 34.99326, lng: 32.82935, fee: null, link: { kind: "food", path: "troodos/byzantino-casale-panayiotis" }, site: "https://www.casalepanayiotis.com/",
    posts: [ig("Da0HScXIz3b", "claudia.tafel", "2026-07-15", true), ig("DdY1cvEIJ7g", "claudia.tafel", "2026-09-17", true)],
    sources: [
      { name: "Casale Panayiotis — Myrianthousa Spa", url: "https://www.casalepanayiotis.com/spa" },
      { name: "Casale Panayiotis — About us", url: "https://www.casalepanayiotis.com/our-story-1.md" },
      { name: "Visit Cyprus — Kalopanagiotis village", url: "https://www.visitcyprus.com/discover-cyprus/rural/villages-rural/kalopanagiotis-village-2/" },
    ],
  },
  {
    id: "xyliatos-dam", region: "troodos", types: ["nature"], lat: 35.01051, lng: 33.03767, fee: "free",
    posts: [ig("DXKMuSvxpg8", "estella.ch_", "2026-04-15", true), ig("DWs7mpiih-G", "chooseyourcyprus", "2026-04-04", true), ig("DX9vkFHobnR", "cyprus_nature_nikolas_pachipis", "2026-05-05", true)],
    sources: [
      { name: "Visit Cyprus — Xyliatos nature trail", url: "https://www.visitcyprus.com/discover-cyprus/nature/nature-trails-2/xyliatos-circular-lefkosia-nicosia-district-adelfoi-forest-nature-trail/" },
      { name: "Department of Forests — Nature trails in state forests (gov.cy, in Greek)", url: "https://www.gov.cy/moa-fd/documents/forests-department-monopatia/" },
      { name: "Wikipedia — Xyliatos", url: "https://en.wikipedia.org/wiki/Xyliatos" },
    ],
  },
  {
    id: "palaichori", region: "troodos", types: ["village", "church"], lat: 34.92276, lng: 33.09318, fee: "free",
    posts: [ig("DUco8DfirAF", "chooseyourcyprus", "2026-02-06", true)],
    sources: [
      { name: "Visit Cyprus — Palaichori village", url: "https://www.visitcyprus.com/discover-cyprus/rural/villages-rural/palaichori-village-2/" },
      { name: "Wikipedia — Palaichori Oreinis", url: "https://en.wikipedia.org/wiki/Palaichori_Oreinis" },
      { name: "Wikipedia — Painted Churches in the Troodos Region", url: "https://en.wikipedia.org/wiki/Painted_Churches_in_the_Troodos_Region" },
    ],
  },
  {
    id: "cyprus-railway-museum", region: "troodos", types: ["activity", "history"], lat: 35.04176, lng: 32.8936, fee: "free",
    posts: [ig("C-mURL8Mwl5", "kipr_ekskursii", "2024-08-12", true)],
    sources: [
      { name: "Wikipedia — Evrychou (Cyprus Railway Museum)", url: "https://en.wikipedia.org/wiki/Evrychou" },
      { name: "Cyprus Mail — Last stop Evrychou (2021-12-07)", url: "https://cyprus-mail.com/2021/12/07/last-stop-evrychou" },
      { name: "Visit Cyprus — Cyprus Railway Museum (accessibility)", url: "https://www.visitcyprus.com/disabled-access-2/cyprus-railway-museum/" },
      { name: "Wikipedia — Cyprus Government Railway", url: "https://en.wikipedia.org/wiki/Cyprus_Government_Railway" },
    ],
  },
  {
    id: "troodos-observatory", region: "troodos", types: ["activity"], lat: 34.92627, lng: 32.99894, fee: null,
    posts: [ig("DBQQPzyM-wk", "kipr_ekskursii", "2024-10-17", true)],
    sources: [
      { name: "Wikipedia — Troodos Observatory", url: "https://en.wikipedia.org/wiki/Troodos_Observatory" },
      { name: "Cyprus Mail — Cypriots are reaching for the stars at last (2026-03-01)", url: "https://cyprus-mail.com/2026/03/01/cypriots-are-reaching-for-the-stars-at-last" },
      { name: "OpenStreetMap — Troodos Observatory", url: "https://www.openstreetmap.org/way/1321477435" },
    ],
  },
  {
    id: "agros", region: "troodos", types: ["village"], lat: 34.91651, lng: 33.01964, fee: "free",
    posts: [ig("DScxTK8Ck4v", "chooseyourcyprus", "2025-12-19", true)],
    sources: [
      { name: "Visit Cyprus — Agros village", url: "https://www.visitcyprus.com/discover-cyprus/rural/villages-rural/agros-village-2/" },
      { name: "Wikipedia — Agros, Cyprus", url: "https://en.wikipedia.org/wiki/Agros,_Cyprus" },
    ],
  },
  {
    id: "madari-fire-lookout", region: "troodos", types: ["nature"], lat: 34.95683, lng: 32.99561, fee: "free",
    posts: [ig("DP6m_l-ClOE", "chooseyourcyprus", "2025-10-17", true), ig("DRb1jv0CLrS", "cyprus_nature_nikolas_pachipis", "2025-11-13", true)],
    sources: [
      { name: "Visit Cyprus — Doxa soi o Theos – Madari fire lookout nature trail", url: "https://www.visitcyprus.com/discover-cyprus/nature/nature-trails-2/doxa-soi-o-theos-pyrofylakio-fire-lookout-station-madaris-linear-lefkosia-nicosia-district-adelfoi-forest-nature-trail/" },
      { name: "Visit Cyprus — Teisia tis Madaris nature trail", url: "https://www.visitcyprus.com/discover-cyprus/nature/nature-trails-2/teisia-tis-madaris-circular-lefkosia-nicosia-lemesos-limassol-districts-adelfoi-forest-nature-trail/" },
      { name: "Department of Forests — Closed nature trails in Troodos from 17 December 2026 (gov.cy, in Greek)", url: "https://www.gov.cy/georgia-agrotiki-anaptyxi-perivallon/anakoinosi-tou-tmimatos-dason-anaforika-me-kleista-monopatia-meletis-tis-fysis/" },
      { name: "OpenStreetMap — Madari Fire Lookout Station", url: "https://www.openstreetmap.org/node/2701249714" },
    ],
  },
  {
    id: "adventure-mountain-park", region: "troodos", types: ["activity"], lat: 34.95398, lng: 32.96328, fee: null,
    posts: [ig("DcDUQatKRkj", "chooseyourcyprus", "2026-08-15", true)],
    sources: [
      { name: "Adventure Mountain Park", url: "https://www.adventuremountainpark.com/" },
      { name: "Choose Your Cyprus — Adventure Mountain Park", url: "https://chooseyourcyprus.com/adventure-mountain-park-2/" },
      { name: "Politis — Outdoor adventure parks in Cyprus (2025-12-22)", url: "https://www.en.politis.com.cy/culture/974305/outdoor-adventure-parks-in-cyprus-where-to-go-with-kids-beyond-the-beach" },
    ],
  },
  {
    id: "analiontas", region: "nicosia", types: ["village"], lat: 35.00748, lng: 33.29117, fee: "free", uc: true,
    posts: [ig("CNk0noiHN1t", "uniquecyprus_", "2021-04-12", false)],
    sources: [
      { name: "Wikipedia — Analiontas", url: "https://en.wikipedia.org/wiki/Analiontas" },
      { name: "Cyprus Highlights — Analiondas", url: "https://www.cyprushighlights.com/en/analiondas/" },
      { name: "Wikipedia — Politiko (Tamassos)", url: "https://en.wikipedia.org/wiki/Politiko" },
    ],
  },
  {
    id: "agios-sozomenos", region: "nicosia", types: ["history", "church"], lat: 35.06526, lng: 33.4384, fee: "free", uc: true,
    posts: [ig("DXPM8uAjbnX", "cypruslikealocal", "2026-04-17", true), ig("CKuJx_fnHMF", "uniquecyprus_", "2021-01-31", false)],
    sources: [
      { name: "Wikipedia — Agios Sozomenos", url: "https://en.wikipedia.org/wiki/Agios_Sozomenos" },
      { name: "Cyprus Island — Agios Mamas Church, Agios Sozomenos", url: "https://www.cyprusisland.net/cyprus-churches/agios-mamas-church-agios-sozomenos-village" },
      { name: "OpenStreetMap — Agios Mamas (ruins)", url: "https://www.openstreetmap.org/way/1362058994" },
    ],
  },
  {
    id: "lazanias", region: "nicosia", types: ["village"], lat: 34.94893, lng: 33.17462, fee: "free",
    posts: [ig("DM14yDLNuhV", "chooseyourcyprus", "2025-08-01", true)],
    sources: [
      { name: "Wikipedia — Lazanias", url: "https://en.wikipedia.org/wiki/Lazanias" },
      { name: "Visit Nicosia — Machairas villages (PDF)", url: "https://www.visitnicosia.com.cy/wp-content/uploads/2024/02/Maxairoxoria-FINAL-revised.pdf" },
      { name: "Department of Forests — Nature trails outside state forests (gov.cy)", url: "https://www.gov.cy/moa-fd/en/documents/forests-department-monopatia/" },
    ],
  },
  {
    id: "fikardou", region: "nicosia", types: ["village", "history"], lat: 34.95927, lng: 33.17148, fee: "free",
    posts: [ig("DgaJxESuJOG", "serenbuga", "2026-12-01", true), ig("DgpQMrGKwAe", "cypruslikealocal", "2026-12-07", true), ig("DDho3FSNWqU", "chooseyourcyprus", "2024-12-13", true), ig("C7GVdRqte9F", "chooseyourcyprus", "2024-05-17", true), ig("DgF-e_kqsPC", "boramarkovicphotography", "2026-11-23", true)],
    sources: [
      { name: "Visit Cyprus — Fikardou village", url: "https://www.visitcyprus.com/discover-cyprus/rural/villages-rural/fikardou-village-2/" },
      { name: "Department of Antiquities — Fikardou Rural Museum, hours", url: "https://www.culture.gov.cy/dmculture/DA/DA.nsf/All/8865F898FAA8A275C22571990020EEAA" },
      { name: "Visit Cyprus — Fikardou Ethnological Museum, hours", url: "https://www.visitcyprus.com/?p=471677" },
      { name: "Wikipedia — Fikardou", url: "https://en.wikipedia.org/wiki/Fikardou" },
      { name: "Visit Nicosia — Machairas villages (PDF)", url: "https://www.visitnicosia.com.cy/wp-content/uploads/2024/02/Maxairoxoria-FINAL-revised.pdf" },
    ],
  },
  {
    id: "pattichio-park-larnaca", region: "larnaca", types: ["activity", "nature"], lat: 34.90605, lng: 33.62543, fee: "free",
    posts: [ig("DcX7k6PtYj-", "natasha.makar0va", "2026-08-23", true)],
    sources: [
      { name: "Cyprus Mail — Larnaca's upgraded Pattichio Park opens to the public (2026-08-18)", url: "https://cyprus-mail.com/2026/08/18/larnacas-upgraded-pattichio-park-opens-to-the-public" },
      { name: "OpenStreetMap — Pattihio Forest Park", url: "https://www.openstreetmap.org/way/21164138" },
    ],
  },
  {
    id: "ktima-erotokritos", region: "larnaca", types: ["food"], lat: 34.81148, lng: 33.32312, fee: null,
    posts: [ig("DB-p6XvM8AQ", "kipr_ekskursii", "2024-11-04", true), ig("DShBQYOjcnz", "kipr_ekskursii", "2025-12-20", true)],
    sources: [
      { name: "Larnaka Region — Experience traditional olive oil production", url: "https://larnakaregion.com/news/experience-traditional-olive-oil-production" },
      { name: "Cyprus Food Museum — Erotokritos Olive Oil", url: "https://www.cyprusfoodmuseum.com/en/products/erotokritos-olive-oil" },
      { name: "Taste Cyprus — Erotokritos Olive Oil", url: "https://tastecyprus.com.cy/?p=2419" },
    ],
  },
  {
    id: "piyale-pasha-mackenzie", region: "larnaca", types: ["town", "beach"], lat: 34.89067, lng: 33.63801, fee: "free", link: { kind: "beach", path: "larnaca/mackenzie-beach" },
    posts: [ig("C5aMF82t2Tz", "chooseyourcyprus", "2024-04-05", true), ig("DMj3CvCNHfX", "chooseyourcyprus", "2025-07-25", true)],
    sources: [
      { name: "Visit Cyprus — Mckenzie Beach (Blue Flag)", url: "https://www.visitcyprus.com/?p=470596" },
      { name: "Politis — Four Blue Flags awarded to Larnaca beaches in 2026", url: "https://www.en.politis.com.cy/news/environment/1012007/four-blue-flags-awarded-to-larnaca-beaches-in-2026" },
      { name: "OpenStreetMap — Mackenzie Beach", url: "https://www.openstreetmap.org/way/330714315" },
    ],
  },
  {
    id: "foinikoudes-larnaca", region: "larnaca", types: ["town", "beach"], lat: 34.9129, lng: 33.63868, fee: "free", link: { kind: "beach", path: "larnaca/finikoudes-beach" },
    posts: [ig("DI5iqcttsJT", "chooseyourcyprus", "2025-04-25", true), ig("Dd_6dVbK2Xo", "chooseyourcyprus", "2026-10-02", true), ig("DPYG7vXikNZ", "chooseyourcyprus", "2025-10-03", true)],
    sources: [
      { name: "Visit Cyprus — Foinikoudes Beach (Blue Flag)", url: "https://www.visitcyprus.com/discover-cyprus/sun-sea/beaches/foinikoudes-beach-blue-flag/" },
      { name: "Larnaka Region — Foinikoudes (Palm Tree) Promenade", url: "https://larnakaregion.com/foinikoudes-promenade" },
      { name: "Politis — Four Blue Flags awarded to Larnaca beaches in 2026", url: "https://www.en.politis.com.cy/news/environment/1012007/four-blue-flags-awarded-to-larnaca-beaches-in-2026" },
    ],
  },
  {
    id: "camel-park-mazotos", region: "larnaca", types: ["activity"], lat: 34.80009, lng: 33.50758, fee: 8,
    posts: [ig("DaFDTRiqgyc", "chooseyourcyprus", "2026-06-26", true)],
    sources: [
      { name: "Camel Park Mazotos — home", url: "https://camel-park.com/" },
      { name: "Camel Park Mazotos — tickets", url: "https://camel-park.com/tickets/" },
      { name: "Camel Park Mazotos — opening hours", url: "https://camel-park.com/opening-hours/" },
    ],
  },
  {
    id: "theta-mediterranean", region: "larnaca", types: ["food"], link: { kind: "food", path: "larnaca/theta-mediterranean" }, lat: 34.81671, lng: 33.60257, fee: null,
    posts: [ig("C8d0Z3QCWZa", "kipr_ekskursii", "2024-06-20", true)],
    sources: [
      { name: "Theta Mediterranean — official site", url: "https://www.thetamediterranean.com/" },
      { name: "Cyprus Mail — Restaurant review: Theta, Pervolia, Larnaca (2023)", url: "https://cyprus-mail.com/2023/06/15/restaurant-review-theta-pervolia-larnaca" },
      { name: "OpenStreetMap — Theta Mediterranean", url: "https://www.openstreetmap.org/?mlat=34.81671&mlon=33.60257#map=17/34.81671/33.60257" },
    ],
  },
  {
    id: "agios-georgios-mavrovouniou", region: "larnaca", types: ["church"], lat: 35.01513, lng: 33.63299, fee: "free",
    posts: [ig("DPGE7DqCnN9", "chooseyourcyprus", "2025-09-26", true)],
    sources: [
      { name: "Cyprus Highlights — Holy Monastery of Ayios George at Mavrovouni", url: "https://www.cyprushighlights.com/en/?p=31656" },
      { name: "Cyprus 1833 (Harokopio University) — Ottoman survey entry", url: "https://cyprus1833.hua.gr/en/geographicObject/5667/" },
      { name: "OpenStreetMap — Monastery of Saint George (Mavrovouni)", url: "https://www.openstreetmap.org/node/6868603938" },
    ],
  },
  {
    id: "skarinou", region: "larnaca", types: ["village"], lat: 34.82111, lng: 33.35583, fee: "free",
    posts: [ig("Dc5WyDosMAV", "chooseyourcyprus", "2026-09-04", true)],
    sources: [
      { name: "Wikipedia — Skarinou", url: "https://en.wikipedia.org/wiki/Skarinou" },
      { name: "Cyprus Island — Skarinou", url: "https://cyprusisland.net/cyprus-villages/larnaca/skarinou" },
      { name: "Larnaka Region — Golden Donkeys Farm", url: "https://larnakaregion.com/news/golden-donkeys-farm-furry-friends-family-fun-tradition" },
    ],
  },
  {
    id: "musan-ayia-napa", region: "ayia-napa", types: ["activity"], lat: 34.98489, lng: 33.98419, fee: "free", uc: true, insta: true,
    posts: [ig("DOLI5HLDUHz", "whatincyprus", "2025-09-04", true), ig("DcNn9umCdSE", "seaworlddivingadventurescy", "2026-08-19", true), ig("C5065_VMclx", "loveourcyp", "2024-04-16", true), ig("Cv5cu7ptnuP", "uniquecyprus_", "2023-08-13", false), ig("CbA9lKsA9zH", "girlvsglobe", "2022-03-12", true), ig("DOqGlYvDJ9n", "martinruman_freediver", "2025-09-16", true), ig("DeMyYjmtNMY", "maceeka", "2026-10-07", true), ig("Dc5NKahiYPi", "seaworlddivingadventurescy", "2026-09-05", true)],
    sources: [
      { name: "MUSAN — official site, FAQ", url: "https://musan.com.cy/faq/" },
      { name: "MUSAN — Snorkelling & freediving", url: "https://musan.com.cy/snorkeling-freediving/" },
      { name: "Jason deCaires Taylor — Museum of Underwater Sculpture Ayia Napa", url: "https://underwatersculpture.com/projects/ayia-napa-musan/" },
      { name: "OpenStreetMap — MUSAN visitor point", url: "https://www.openstreetmap.org/node/9091715417" },
    ],
  },
  {
    id: "potamos-liopetriou", region: "ayia-napa", types: ["town", "nature"], lat: 34.97065, lng: 33.89988, fee: "free", uc: true,
    posts: [ig("CMDCtWFHCv3", "uniquecyprus_", "2021-03-05", false), ig("CX8kEipte58", "uniquecyprus_", "2021-12-26", false)],
    sources: [
      { name: "Visit Cyprus — Fishing Shelters & Small Harbours", url: "https://www.visitcyprus.com/discover-cyprus/sun-sea/marinas-fishing-harbors/fishing-shelters-small-harbours/" },
      { name: "Visit Cyprus — Liopetri village", url: "https://www.visitcyprus.com/discover-cyprus/rural/villages-rural/liopetri-village-2/" },
      { name: "Department of Fisheries — The fishing shelters of Cyprus (2017, PDF)", url: "https://publications.gov.cy/assets/user/publications/2017/2017_135/GEORG_ALIEIAS_Ta%20alieutika%20katafygia%20tis%20Kiprou_GR_EN.pdf" },
      { name: "Cyprus Mail — Liopetri fishing shelter and an old familiar story (2026-05-18)", url: "https://cyprus-mail.com/2026/05/18/liopetri-fishing-shelter-and-an-old-familiar-story" },
    ],
  },
  {
    id: "makronissos-beach", region: "ayia-napa", types: ["beach", "history"], lat: 34.98285, lng: 33.95507, fee: "free", link: { kind: "beach", path: "ayia-napa/makronissos-beach" },
    posts: [ig("C6QRg3bNPzN", "chooseyourcyprus", "2024-04-26", true), ig("DYY2eg2O2rs", "kipr_ekskursii", "2026-05-15", true)],
    sources: [
      { name: "Visit Cyprus — Makronisos Beach – Blue Flag", url: "https://www.visitcyprus.com/discover-cyprus/sun-sea/beaches/makronisos-beach-blue-flag/" },
      { name: "Visit Cyprus — Makronissos Tombs", url: "https://www.visitcyprus.com/discover-cyprus/rural/sites-monuments/makronissos-tombs-2/" },
      { name: "OpenStreetMap — Makronissos Beach", url: "https://www.openstreetmap.org/way/244069500" },
    ],
  },
  {
    id: "skoutari-beach", region: "ayia-napa", types: ["beach"], lat: 35.05504, lng: 34.0162, fee: "free",
    posts: [ig("DKBp59yNzUm", "chooseyourcyprus", "2025-05-23", true)],
    sources: [
      { name: "Visit Cyprus — Skoutarospilioi Beach – Blue Flag", url: "https://www.visitcyprus.com/discover-cyprus/sun-sea/beaches/skoutarospilioi-beach-blue-flag/" },
      { name: "OpenStreetMap — Skoutari Beach", url: "https://www.openstreetmap.org/relation/8311055" },
    ],
  },
  {
    id: "cavo-maris-protaras", region: "ayia-napa", types: ["stay", "food"], lat: 35.00073, lng: 34.06391, fee: null, site: "https://cavomaris.com/",
    posts: [ig("DLJuuzgtMW3", "chooseyourcyprus", "2025-06-20", true), ig("C96k4uQNRUc", "chooseyourcyprus", "2024-07-26", true), ig("DbxM2kyq8Mb", "chooseyourcyprus", "2026-08-07", true)],
    sources: [
      { name: "Cavo Maris Beach Hotel — official site", url: "https://www.cavomaris.com/" },
      { name: "Cavo Maris — Wine & Dine", url: "https://cavomaris.com/wine-dine/" },
      { name: "Cavo Maris — Our location", url: "https://cavomaris.com/our-location/" },
      { name: "Cyprus Mail — Cavo Maris reopening March 24 (2026-03-09)", url: "https://cyprus-mail.com/2026/03/09/cavo-maris-reopening-march-24" },
    ],
  },
  {
    id: "cliff-bar-konnos", region: "ayia-napa", types: ["nightlife"], lat: 34.98476, lng: 34.06858, fee: null, pick: true, link: { kind: "food", path: "ayia-napa/cliff-bar" },
    posts: [ig("DcsbyLKI8kc", "claudia.tafel", "2026-08-30", true)],
    sources: [
      { name: "OpenStreetMap — Cliff Bar", url: "https://www.openstreetmap.org/way/444663084" },
      { name: "Visit Cyprus — Konnos Bay – Blue Flag", url: "https://www.visitcyprus.com/discover-cyprus/sun-sea/beaches/konnos-bay-blue-flag/" },
    ],
  },
  {
    id: "ocean-aquarium-protaras", region: "ayia-napa", types: ["activity"], lat: 35.04763, lng: 34.01844, fee: 15,
    posts: [ig("Da7G15KqFyv", "chooseyourcyprus", "2026-07-17", true)],
    sources: [
      { name: "Protaras Ocean Aquarium — opening hours", url: "https://protarasaquarium.com/opening-hours/" },
      { name: "Protaras Ocean Aquarium — park visit tips (tickets)", url: "https://protarasaquarium.com/park-visit-tips/" },
      { name: "Protaras Ocean Aquarium — our animals", url: "https://protarasaquarium.com/our-animals/" },
      { name: "Protaras Ocean Aquarium — location and directions", url: "https://protarasaquarium.com/location-directions/" },
      { name: "OpenStreetMap — Protaras Ocean Aquarium", url: "https://www.openstreetmap.org/way/81256976" },
    ],
  },
  {
    id: "waterworld-ayia-napa", region: "ayia-napa", types: ["activity"], lat: 34.98598, lng: 33.94303, fee: null, link: { kind: "park", path: "waterworld-ayia-napa" },
    posts: [ig("C8yemDFtgFi", "chooseyourcyprus", "2024-06-28", true)],
    sources: [
      { name: "WaterWorld Waterpark — official site", url: "https://www.waterworldwaterpark.com/" },
      { name: "OpenStreetMap — WaterWorld", url: "https://www.openstreetmap.org/way/76372599" },
    ],
  },
  {
    id: "landa-beach", region: "ayia-napa", types: ["beach"], lat: 34.98743, lng: 33.95833, fee: "free", link: { kind: "beach", path: "ayia-napa/landa-beach" },
    posts: [ig("C_4vv7WtAP1", "chooseyourcyprus", "2024-09-13", true)],
    sources: [
      { name: "Visit Cyprus — Landa Beach – Blue Flag", url: "https://www.visitcyprus.com/discover-cyprus/sun-sea/beaches/landa-beach-blue-flag/" },
      { name: "OpenStreetMap — Landa Golden Beach", url: "https://www.openstreetmap.org/way/5918217" },
    ],
  },
  {
    id: "ayia-napa-sculpture-park", region: "ayia-napa", types: ["activity"], lat: 34.98568, lng: 34.017, fee: "free",
    posts: [ig("C7YWzjPIjsZ", "chooseyourcyprus", "2024-05-24", true)],
    sources: [
      { name: "Visit Cyprus — Agia Napa Sculpture Park / Park of Mediterranean Plants, Cacti and Succulents", url: "https://www.visitcyprus.com/discover-cyprus/culture/sites-and-monuments/agia-napa-sculpture-park-park-of-mediterranean-plants-cacti-and-succulents/" },
      { name: "OpenStreetMap — Ayia Napa Municipality Sculpture Park", url: "https://www.openstreetmap.org/node/4464814997" },
    ],
  },
  {
    id: "fish-house-ayia-napa", region: "ayia-napa", types: ["food"], lat: 34.9815, lng: 34.00197, fee: null, link: { kind: "food", path: "ayia-napa/fish-house-ayia-napa" },
    posts: [ig("DLtx4U6tMc9", "chooseyourcyprus", "2025-07-04", true)],
    sources: [
      { name: "CyprusAlive — Fish House Ayia Napa", url: "https://www.cyprusalive.com/town/fish-house-ayia-napa" },
      { name: "What's On Cyprus — Fish House Restaurant (2025-08-13)", url: "https://whatsoncy.com/2025/08/13/fish-house-restaurant-ayia-napa-2025/" },
      { name: "OpenStreetMap — Fish House", url: "https://www.openstreetmap.org/node/6515454285" },
    ],
  },
  {
    id: "konnos-bay", region: "ayia-napa", types: ["beach"], lat: 34.98378, lng: 34.06916, fee: "free", link: { kind: "beach", path: "ayia-napa/konnos-bay" },
    posts: [ig("DZg-2ODq6br", "chooseyourcyprus", "2026-06-12", true)],
    sources: [
      { name: "Visit Cyprus — Konnos Bay – Blue Flag", url: "https://www.visitcyprus.com/discover-cyprus/sun-sea/beaches/konnos-bay-blue-flag/" },
      { name: "Visit Cyprus — Konnoi — Cyclops Cave trail", url: "https://www.visitcyprus.com/discover-cyprus/nature/nature-trails-2/konnoi-cyclops-cave-circular-ammochostos-famagusta-district-cape-gkreko-national-forest-park-nature-trail/" },
      { name: "OpenStreetMap — Konnos beach", url: "https://www.openstreetmap.org/way/974127539" },
    ],
  },
  {
    id: "riva-beachouse", region: "ayia-napa", types: ["nightlife", "food"], lat: 34.97831, lng: 33.94069, fee: null, link: { kind: "club", path: "ayia-napa/riva-beachouse" },
    posts: [{ ...ig("Da4WBjzI3V5", "rivabeachouse", "", true), own: true }],
    sources: [
      { name: "Riva Beachouse — official site", url: "https://www.rivabeachouse.com/" },
      { name: "Ayia Napa Marina — Dining & entertainment", url: "https://marinaayianapa.com/commercial-village/dining-entertainment/" },
      { name: "Cyprus Mail — Riva Beach House by Frame reopens for summer 2025 (2025-05-27)", url: "https://cyprus-mail.com/2025/05/27/riva-beach-house-by-frame-reopens-for-the-summer-season-2025-in-ayia-napa-marina-on-may-29" },
    ],
  },
  {
    id: "kavo-ayia-napa", region: "ayia-napa", types: ["nightlife", "food"], lat: 34.98459, lng: 34.01276, fee: null, link: { kind: "club", path: "ayia-napa/kavo-ayia-napa" },
    posts: [{ ...ig("DfrsrckRcY9", "kavo.ayianapa", "", true), own: true }],
    sources: [
      { name: "Kavo Beach Bar — official site", url: "https://kavoayianapa.com/" },
      { name: "CyprusAlive — The ultimate summer hotspot in Ayia Napa", url: "https://www.cyprusalive.com/to-apolyto-kalokairino-hotspot-sthn-agia-napa" },
      { name: "OpenStreetMap — KAVO", url: "https://www.openstreetmap.org/node/4934404122" },
    ],
  },
  // 27 December 2026: rooftop bars from a reel by @the_rooftopguide ("8 Beautiful Rooftop Bars, Cyprus"). Two of its
  // eight are left out: the restaurant in The Icon, Limassol, is closed, and Sky Roof Hotel is in the north.
  {
    id: "seline-rooftop", region: "nicosia", types: ["nightlife", "food"], lat: 35.1696257, lng: 33.3595341, fee: null, link: { kind: "roof", path: "seline" }, pick: true,
    gmaps: "5511061135192418020", site: "https://seline-rooftop.com/",
    posts: [ig("Ddqffh4Ej0l", "walkincyprus", "2026-09-24", false), { ...ig("DeXF19IjU6k", "seline_rooftop", "2026-10-11", false), own: true }],
    sources: [
      { name: "Seline Rooftop — official site", url: "https://seline-rooftop.com/" },
      { name: "Music.net.cy — Seline Rooftop Bar returns, May 2026", url: "https://www.music.net.cy/i-epistrofi-tou-seline-rooftop-bar-to-apolyto-hot-spot-tis-protevousas/" },
      { name: "Check In Cyprus — Seline, the new rooftop in Nicosia, June 2025", url: "https://www.checkincyprus.com/article/80290/pegame-protoi-sto-seline-to-neo-rooftop-tes-leukosias/" },
      { name: "Cyprus Pulse — Seline, Japanese fusion in Nicosia", url: "https://cypruspulse.com/seline-japanese-fusion-nicosia/" },
    ],
  },
  {
    id: "glasshouse-ayia-napa", region: "ayia-napa", types: ["nightlife", "food"], lat: 34.9880601, lng: 33.9665911, fee: null, link: { kind: "roof", path: "glasshouse" }, pick: true,
    gmaps: "6305037888932064782", site: "https://www.glasshouse.com.cy/",
    posts: [ig("DbIdddWsyNU", "tair_zaidman", "2026-07-23", true), ig("Db08NjyoAzd", "worldspreciousplaces", "2026-08-09", true), { ...ig("DeUbdJut-pC", "glasshouseloungerestaurant", "2026-10-10", true), own: true }],
    sources: [
      { name: "GlassHouse — official site", url: "https://www.glasshouse.com.cy/" },
      { name: "Adams Beach Hotel — restaurants and bars", url: "https://www.adams.com.cy/" },
      { name: "GlassHouse on Instagram", url: "https://www.instagram.com/glasshouseloungerestaurant/" },
    ],
  },
  {
    id: "helicon-roofbar", region: "larnaca", types: ["nightlife"], lat: 34.9127012, lng: 33.6368022, fee: null, link: { kind: "roof", path: "helicon" }, pick: true,
    gmaps: "13152175555775922194", fb: "https://www.facebook.com/helicon.roof/",
    posts: [{ ...ig("De4RpjitVw-", "helicon_roofbar", "2026-10-24", true), own: true }, { ...ig("DcY6IJNNb33", "helicon_roofbar", "2026-08-23", true), own: true }],
    sources: [
      { name: "Helicon Roofbar on Facebook", url: "https://www.facebook.com/helicon.roof/" },
      { name: "CyprusBites — Helicon Roofbar", url: "https://cyprusbites.com/bar/helicon-roofbar" },
      { name: "Check In Cyprus — 20 rooftops for cocktails with a view", url: "https://www.checkincyprus.com/article/61335/20-uperokha-rooftop-gia-kokteil-me-aparamille-thea/" },
    ],
  },
  {
    id: "hippocampus-protaras", region: "ayia-napa", types: ["food", "nightlife"], lat: 35.0166387, lng: 34.0504029, fee: null, link: { kind: "roof", path: "hippocampus" }, pick: true,
    gmaps: "11813367296080833095", site: "https://www.hippocampus-restaurant.com.cy/",
    posts: [{ ...ig("De_l--7AXwQ", "hippocampus_protaras_cyprus", "2026-10-27", true), own: true }],
    sources: [
      { name: "Hippocampus — official site", url: "https://www.hippocampus-restaurant.com.cy/" },
      { name: "Ello Cyprus — Hippocampus Lounge Restaurant", url: "https://ellocyprus.com/places/hippocampus/" },
      { name: "Check In Cyprus — 20 rooftops for cocktails with a view", url: "https://www.checkincyprus.com/article/61335/20-uperokha-rooftop-gia-kokteil-me-aparamille-thea/" },
    ],
  },
  {
    id: "napa-view-sky-lounge", region: "ayia-napa", types: ["nightlife", "food"], lat: 34.9937384, lng: 34.0004915, fee: null, link: { kind: "roof", path: "napa-view-sky-lounge" }, pick: true,
    gmaps: "6183345977504057728", site: "https://napaandmore.com/napa-view-skylounge/",
    posts: [{ ...ig("DgmX_g6QS5k", "napa_view", "2026-12-06", false), own: true }, { ...ig("Dfg2nRWAa3v", "napa_view", "2026-11-09", false), own: true }],
    sources: [
      { name: "Napa & More — Napa View Sky Lounge, official page", url: "https://napaandmore.com/napa-view-skylounge/" },
      { name: "GetAyiaNapa — Best rooftop bars in Ayia Napa", url: "https://getayianapa.com/guides/best-rooftop-bars-ayia-napa/" },
    ],
  },
  // 27 December 2026: the monastery of a reel the site owner sent, the villages of the Christmas season and two flamingo lakes.
  {
    id: "machairas-monastery", region: "nicosia", types: ["church", "history"], lat: 34.94049, lng: 33.19053, fee: "free", gmaps: "6103675706596778422", site: "https://machairas.cy/",
    posts: [ig("DdZDExKtg9C", "cypruslikealocal", "2026-09-17", true)],
    sources: [
      { name: "Visit Cyprus — Machairas Monastery", url: "https://www.visitcyprus.com/discover-cyprus/rural/sites-monuments/machairas-monastery-2/" },
      { name: "Cyprus Mail — The timeless beauty of Machairas (2023-08-10)", url: "https://cyprus-mail.com/2023/08/10/the-timeless-beauty-of-machairas" },
      { name: "Wikipedia — Machairas Monastery", url: "https://en.wikipedia.org/wiki/Machairas_Monastery" },
    ],
  },
  {
    id: "kalopanayiotis", region: "troodos", types: ["village", "church"], lat: 34.9926, lng: 32.83017, fee: "free",
    posts: [ig("DgaV1mToIjg", "adventure_with_liv", "2026-12-01", true), ig("DgHpcKVRmYC", "nastiaontheisland", "2026-11-24", true), ig("Df5OAxFqfSi", "boramarkovicphotography", "2026-11-18", true)],
    sources: [
      { name: "Visit Cyprus — Kalopanagiotis village", url: "https://www.visitcyprus.com/discover-cyprus/rural/villages-rural/kalopanagiotis-village-2/" },
      { name: "Visit Cyprus — Agios Ioannis Lampadistis", url: "https://www.visitcyprus.com/discover-cyprus/culture/sites-and-monuments/agios-ioannis-lampadistis-church/" },
      { name: "Wikipedia — Kalopanagiotis", url: "https://en.wikipedia.org/wiki/Kalopanagiotis" },
      { name: "Visit Cyprus — Christmas village Kalopanayiotis", url: "https://www.visitcyprus.com/christmas/kalopanayiotis/" },
    ],
  },
  {
    id: "kyperounta", region: "troodos", types: ["village"], lat: 34.93945, lng: 32.97611, fee: "free",
    posts: [ig("DgUyDRlovEq", "thepear.cy", "2026-11-29", true), ig("DgQHnkOO771", "fest.fan.cy", "2026-11-27", true)],
    sources: [
      { name: "Visit Cyprus — Kyperounta village", url: "https://www.visitcyprus.com/discover-cyprus/rural/villages-rural/kyperounta-village-2/" },
      { name: "Wikipedia — Kyperounta", url: "https://en.wikipedia.org/wiki/Kyperounta" },
      { name: "Visit Cyprus — Christmas village Kyperounta", url: "https://www.visitcyprus.com/christmas/kyperounta/" },
    ],
  },
  {
    id: "statos-agios-fotios", region: "paphos", types: ["village"], lat: 34.88528, lng: 32.62111, fee: "free", site: "https://www.statos-agiosphotios.org/en/",
    posts: [ig("DgUqWAexeOW", "cyprusadventures.insta", "2026-11-29", true), ig("Dg4u65TMgYt", "world_food360", "2026-12-13", true)],
    sources: [
      { name: "Statos-Agios Fotios — community website", url: "https://www.statos-agiosphotios.org/en/" },
      { name: "Wikipedia — Statos–Agios Fotios", url: "https://en.wikipedia.org/wiki/Statos%E2%80%93Agios_Fotios" },
      { name: "Visit Cyprus — Vouni Panagias – Ambelitis wine route", url: "https://www.visitcyprus.com/discover-cyprus/routes/wine-routes/vouni-panagias-ambelitis-wine-route/" },
      { name: "Visit Cyprus — Christmas village Statos-Agios Fotios", url: "https://www.visitcyprus.com/christmas/statos-agios-fotios/" },
    ],
  },
  {
    id: "deryneia", region: "ayia-napa", types: ["village", "history"], lat: 35.0649, lng: 33.9622, fee: "free",
    posts: [ig("DhaSCh_gBoW", "christmas_strawberryland", "2026-12-26", false)],
    sources: [
      { name: "Visit Cyprus — Deryneia village", url: "https://www.visitcyprus.com/discover-cyprus/rural/villages-rural/deryneia-village-2/" },
      { name: "Visit Cyprus — Deryneia Folkloric Museum", url: "https://www.visitcyprus.com/discover-cyprus/culture/museums-galleries/deryneia-folkloric-museum-open-air-museum-for-traditional-professions/" },
      { name: "Visit Famagusta — Deryneia", url: "https://visitfamagusta.com.cy/deryneia-3/" },
      { name: "Visit Cyprus — Christmas village Deryneia", url: "https://www.visitcyprus.com/christmas/deryneia/" },
    ],
  },
  {
    id: "paralimni-lake", region: "ayia-napa", types: ["nature"], lat: 35.04812, lng: 33.97369, fee: "free",
    posts: [ig("DhZsaekkxj9", "paralimni.lake.photography2021", "2026-12-26", false)],
    sources: [
      { name: "Cyprus Mail — Flamingo numbers plummet (2025-02-21)", url: "https://cyprus-mail.com/2025/02/21/flamingo-numbers-plummet-as-wetlands-deteriorate" },
      { name: "Cyprus Mail — World Wetlands Day in Paralimni (2026-01-29)", url: "https://cyprus-mail.com/2026/01/29/world-wetlands-day-in-paralimni" },
      { name: "Cyprus Mail — Flamingos dying of lead poisoning (2026-04-07)", url: "https://cyprus-mail.com/2026/04/07/flamingos-dying-of-lead-poisoning-as-state-turns-blind-eye" },
    ],
  },
  {
    id: "oroklini-lake", region: "larnaca", types: ["nature"], lat: 34.96389, lng: 33.65535, fee: "free",
    posts: [],
    sources: [
      { name: "BirdLife Cyprus — When the salt lakes turn pink", url: "https://birdlifecyprus.org/when-the-salt-lakes-turn-pink-the-greater-flamingos-of-cyprus/" },
      { name: "Cyprus Mail — Flamingo numbers plummet (2025-02-21)", url: "https://cyprus-mail.com/2025/02/21/flamingo-numbers-plummet-as-wetlands-deteriorate" },
      { name: "OpenStreetMap — Oroklini Lake, bird hides", url: "https://www.openstreetmap.org/#map=16/34.9673/33.6550" },
    ],
  },
  {
    id: "moutti-tis-sotiras", region: "latchi", types: ["nature"], lat: 35.06483, lng: 32.32505, fee: "free", gmaps: "14167575741934894117", pick: true,
    posts: [ig("DfkDJtVKI0b", "katja_katinka31", "2026-11-10", true), ig("DJCduMltn6k", "wandernaufzypern", "2025-04-29", false), ig("C3HvtOBtIyy", "christoreels", "2024-02-09", true), ig("DbxsvdtItW-", "cyprus_nature_nikolas_pachipis", "2026-08-08", true)],
    sources: [
      { name: "Visit Cyprus — Aphrodite circular nature trail", url: "https://www.visitcyprus.com/discover-cyprus/nature/nature-trails-2/aphrodite-circular-pafos-paphos-district-akamas-forest-nature-trail/" },
      { name: "SummitPost — Moutti tis Sotiras", url: "https://www.summitpost.org/moutti-tis-sotiras/629859" },
    ],
  },
  {
    id: "oenou-yi-cottages", region: "troodos", types: ["stay"], lat: 34.8477, lng: 32.8087, fee: null, gmaps: "16804489786022665418", site: "https://oenouyicottages.com.cy/", fb: "https://www.facebook.com/oenouyicottages/", pick: true,
    posts: [],
    sources: [
      { name: "Oenou Yi Cottages — houses, prices and rules", url: "https://oenouyicottages.com.cy/our-rooms/" },
      { name: "Oenou Yi Winery — contacts", url: "https://oenouyiwine.com/contact/" },
    ],
  },
  {
    id: "juniper-mountain-retreat", region: "troodos", types: ["stay"], lat: 34.8470916, lng: 32.9107271, fee: null, gmaps: "2055167209258849481", site: "https://www.airbnb.com/rooms/9486389",
    posts: [ig("Dgc4V2YoaYs", "spacesbyalexa", "2026-12-02", true)],
    sources: [
      { name: "Airbnb — Juniper Mountain Retreat, the house's listing", url: "https://www.airbnb.com/rooms/9486389" },
      { name: "Juniper Mountain Retreat on Instagram", url: "https://www.instagram.com/juniper_mountain_retreat/" },
    ],
  },
  {
    id: "secret-forest-miliou", region: "latchi", types: ["stay"], lat: 34.9349073, lng: 32.4651858, fee: null, gmaps: "1598404413229634807", site: "https://secretfo.rest/en/",
    posts: [
      { ...ig("DXkFxeHDNws", "secretfo.rest", "2026-04-25", true), own: true },
      { ...ig("C3LDmZaNOLG", "secretfo.rest", "2024-02-10", true), own: true },
      { ...ig("C2VVE7btG8x", "secretfo.rest", "2024-01-20", true), own: true },
      ig("Df9aKcJOX64", "v1.israel", "2026-11-20", true),
      ig("Df9NYU_tnuy", "meitalgabay", "2026-11-20", true),
    ],
    sources: [
      { name: "Secret Forest: about the retreat", url: "https://secretfo.rest/en/about-2/" },
      { name: "Secret Forest: the spa", url: "https://secretfo.rest/en/the-spa/" },
      { name: "Walla: a stay at the Secret Forest (in Hebrew)", url: "https://www.walla.co.il/travel/travelsinworld/3806387" },
      { name: "The Jerusalem Post: the Secret Forest in Cyprus", url: "https://www.jpost.com/j-spot/article-838123" },
    ],
  },
  {
    id: "maa-palaiokastro", region: "paphos", types: ["history"], lat: 34.85452, lng: 32.36354, fee: 2.5, gmaps: "11243044554112314209", pick: true,
    posts: [ig("DIHXM3FtdAA", "mr_droner_cy", "2025-04-06", true)],
    sources: [
      { name: "Visit Cyprus — Maa-Palaeokastro, hours and ticket", url: "https://www.visitcyprus.com/discover-cyprus/culture/sites-and-monuments/maa-palaeokastro-archaeological-site-and-museum/" },
      { name: "Cyprus Island — Maa-Palaiokastro museum", url: "https://www.cyprusisland.net/cyprus-museums-galleries/maa-palaiokastro-museum" },
      { name: "Viotopo — Maa-Palaeokastro", url: "https://www.viotopo.com/places/en-archaeological-site-of-maa-palaeokastro-454" },
      { name: "Wikipedia — Maa Palaeokastro", url: "https://en.wikipedia.org/wiki/Maa_Palaeokastro" },
    ],
  },
  {
    id: "paphos-old-town", region: "paphos", types: ["town", "history"], lat: 34.77839, lng: 32.41907, fee: "free", gmaps: "3511450763068746979",
    posts: [ig("CvNdM2YtyOT", "mr_droner_cy", "2023-07-27", true), ],
    sources: [
      { name: "Choose Your Cyprus — Paphos old town", url: "https://chooseyourcyprus.com/paphos-old-town/" },
      { name: "Cyprus Island — old town of Paphos", url: "https://cyprusisland.net/attractions/old-town-paphos" },
      { name: "Leonardo Hotels — the old market of Paphos", url: "https://leonardo-hotels-cyprus.com/paphos/shopping/old-market" },
      { name: "Cyprus Traveller Guide — the municipal market", url: "https://cyprustravellerguide.com/my-visit-to-the-municipal-market-in-the-old-town-of-paphos" },
      { name: "Pafos Buses — route 610", url: "https://www.pafosbuses.com/" },
    ],
  },
  // 29 December 2026: the library of the University of Cyprus by Jean Nouvel, from a reel the site owner sent.
  {
    id: "ucy-library", region: "nicosia", types: ["activity"], lat: 35.14681, lng: 33.41231, fee: "free", gmaps: "2545428810973584768", site: "https://library.ucy.ac.cy/?lang=en", insta: true,
    posts: [ig("DdzbL_VuNUb", "elina_markova", "2026-09-27", true), ig("DdzB5fMOxsb", "elina_markova", "2026-09-27", true), ig("DV6V107jlPy", "dear.dara", "2026-03-15", true), ig("DR1LHxyjX7X", "kipr_ekskursii", "2025-12-04", true)],
    sources: [
      { name: "University of Cyprus Library — the Stelios Ioannou Learning Resource Center", url: "https://library.ucy.ac.cy/information/stelios-ioannou-lrc/?lang=en" },
      { name: "University of Cyprus Library — daily visitors (QR code)", url: "https://library.ucy.ac.cy/daily-visitors/?lang=en" },
      { name: "University of Cyprus Library — opening hours, autumn semester 2026–2027", url: "https://library.ucy.ac.cy/library-opening-hours/?lang=en" },
      { name: "University of Cyprus Library — information for new students (move in December 2018)", url: "https://library.ucy.ac.cy/help/library-guides/information-for-new-students/?lang=en" },
      { name: "Wikipedia — Stelios Ioannou Learning Resource Center", url: "https://en.wikipedia.org/wiki/Stelios_Ioannou_Learning_Resource_Center" },
      { name: "Dezeen — Stelios Ioannou Learning Resource Centre by Atelier Jean Nouvel (2019-05-28)", url: "https://www.dezeen.com/2019/05/28/jean-nouvel-stelios-ioannou-learning-resource-centre-nicosia-cyprus/" },
    ],
  },
  {
    id: "all-saints-chapel-pissouri", region: "limassol", types: ["church"], lat: 34.64965, lng: 32.72047, fee: null, gmaps: "11139708187610975367", site: "https://columbiaresort.com/wedding-events/venues/", insta: true,
    posts: [ig("Dd8xZzaMEcO", "yourcyprustravelguide", "2026-10-01", true)],
    sources: [
      { name: "Columbia Beach Resort — venues: All Saints Chapel", url: "https://columbiaresort.com/wedding-events/venues/" },
      { name: "Cyprus Mail — A hidden grand show of iconography (2022-12-01)", url: "https://cyprus-mail.com/2022/12/01/a-hidden-grand-show-of-iconography" },
      { name: "Olympic Holidays — weddings at Columbia Beach Resort", url: "https://www.olympicholidays.com/weddings/pissouri/columbia-beach-resort/" },
    ],
  },
  {
    id: "cyherbia-avgorou", region: "ayia-napa", types: ["nature", "activity"], lat: 35.01391, lng: 33.83038, fee: 6, gmaps: "17714941017250138177", site: "https://www.cyherbia.com/",
    posts: [ig("DgUWc5oAwvK", "mrbigron_", "2026-11-29", true)],
    sources: [
      { name: "CyHerbia — official site", url: "https://www.cyherbia.com/" },
      { name: "CyHerbia — tickets", url: "https://www.cyherbia.com/tickets/" },
      { name: "CyHerbia — contact and opening hours", url: "https://www.cyherbia.com/about-us/contact-us/" },
      { name: "CyHerbia — FAQ", url: "https://www.cyherbia.com/about-us/faq/" },
    ],
  },
  {
    id: "lumina-botanical-kornos", region: "larnaca", types: ["nature", "activity"], lat: 34.93158, lng: 33.38894, fee: null, gmaps: "16136590293174213786", fb: "https://www.facebook.com/profile.php?id=100054345348134",
    posts: [ig("DfIDcNfM0Cs", "yourcyprustravelguide", "2026-10-30", true)],
    sources: [
      { name: "Larnaka Tourism Board — groves and gardens", url: "https://larnakaregion.com/groves-gardens" },
      { name: "Golden Bay Beach Hotel — Lumina Botanical Gardens", url: "https://goldenbay.com.cy/lumina-botanical-gardens/" },
      { name: "CyprusNow — Lumina Botanical Gardens", url: "https://cyprusnow.app/venue/lumina-botanical-gardens-larnaca" },
    ],
  },
  {
    id: "troodos-botanic-garden", region: "troodos", types: ["nature"], lat: 34.92895, lng: 32.91576, fee: "free", gmaps: "2752860744193076453", site: "https://www.visitcyprus.com/discover-cyprus/nature/excursions/troodos-botanic-garden/",
    posts: [ig("DfWZmnGI3_I", "my_mountain_cyprus", "2026-11-05", true)],
    sources: [
      { name: "Visit Cyprus (Deputy Ministry of Tourism) — Troodos Botanic Garden", url: "https://www.visitcyprus.com/discover-cyprus/nature/excursions/troodos-botanic-garden/" },
      { name: "Cyprus Alive — the Troodos Botanical Garden \"Leventis\"", url: "https://www.cyprusalive.com/o-iperoxos-votanikos-kipos-troodous-leventis-the-magnificent-troodos-botanical-garden-leventis" },
    ],
  },
  {
    id: "fabrica-hill", region: "paphos", types: ["history", "nature"], lat: 34.76224, lng: 32.41319, fee: "free",
    posts: [ig("DIWhvRuNoY6", "mr_droner_cy", "2025-04-12", true)],
    sources: [
      { name: "University of Sydney — Paphos Theatre Archaeological Project", url: "https://www.sydney.edu.au/museum/our-research/paphos-theatre.html" },
      { name: "Cyprus Mail — Ancient Paphos defences revealed in new excavation at Fabrika Hill (2026-06-25)", url: "https://cyprus-mail.com/2026/06/25/ancient-paphos-defences-revealed-in-new-excavation-at-fabrika-hill" },
      { name: "Paphos Life — Paphos walkway is open (2022-07-03)", url: "https://www.paphoslife.com/tourism/paphos-walkway-is-open" },
      { name: "Cyprus Island — Fabrica Hill", url: "https://cyprusisland.net/attractions/fabrica-hill-paphos" },
      { name: "OpenStreetMap — Fabrica Hill", url: "https://www.openstreetmap.org/node/267590973" },
    ],
  },
  {
    id: "ayia-sofia-paphos", region: "paphos", types: ["history", "church"], lat: 34.77984, lng: 32.41934, fee: "free",
    posts: [ig("DTIknU0jBu9", "mr_droner_cy", "2026-01-05", true)],
    sources: [
      { name: "Technical Committee on Cultural Heritage — Minaret of Camii Kebir in Paphos", url: "https://tcchcyprus.com/wp-content/uploads/2022/10/Minaret-of-Camii-Kebir-in-Paphos.pdf" },
      { name: "Choose Your Cyprus — Paphos old town: Ayia Sofia Mosque (Cami-i Kebir)", url: "https://chooseyourcyprus.com/paphos-old-town/" },
      { name: "Cyprus Mail — Paphos Muslims left with no worship space for Ramadan (2018-05-15)", url: "https://archive.cyprus-mail.com/?p=185688" },
      { name: "Cyprus Mail — New restoration projects to start on Paphos monuments (2016-12-10)", url: "https://archive.cyprus-mail.com/?p=107964" },
      { name: "OpenStreetMap — Ayia Sofia Mosque (Kebir Camii)", url: "https://www.openstreetmap.org/way/1031719915" },
    ],
  },
  {
    id: "ottoman-baths-paphos", region: "paphos", types: ["history"], lat: 34.77752, lng: 32.41943, fee: null,
    posts: [ig("DIta_EStLZc", "mr_droner_cy", "2025-04-21", true)],
    sources: [
      { name: "Visit Cyprus — Loutra, Ottoman Hamam", url: "https://www.visitcyprus.com/?p=469277" },
      { name: "Cyprus Mail — Hamam: Paphos and its Turkish baths (2003-11-23)", url: "https://archive.cyprus-mail.com/?p=675744" },
      { name: "Choose Your Cyprus — Paphos old town: the Hamam", url: "https://chooseyourcyprus.com/paphos-old-town/" },
      { name: "My Cyprus Travel — Loutra, Ottoman Hamam", url: "https://mycyprustravel.com/?p=921" },
      { name: "OpenStreetMap — Ottoman Hamam, Ktima", url: "https://www.openstreetmap.org/way/1307696452" },
    ],
  },
  {
    id: "agia-matrona-akamas", region: "paphos", types: ["church"], lat: 34.91084, lng: 32.33294, fee: "free",
    posts: [ig("DIzJO5eNRL9", "mr_droner_cy", "2025-04-23", true)],
    sources: [
      { name: "Akamas Municipality — The chapels of Pegeia", url: "https://akamasmunicipality.org.cy/en/2018/09/04/the-chapels-of-pegeia/" },
      { name: "Orthodoxia News Agency (from CNA) — Crowds at the chapel of Osia Matrona in Pegeia (2022-05-03)", url: "https://www.orthodoxianewsagency.gr/pdf.php?id=614549" },
      { name: "Orthodoxia News Agency — Feast of the chapel of Osia Matrona in Pegeia (2025-05-01)", url: "https://www.orthodoxianewsagency.gr/pdf.php?id=1276942" },
      { name: "Mystagogy Resource Center — Chapel of Saint Matrona of Moscow in Paphos (2023-05-02)", url: "https://www.mystagogyresourcecenter.com/2023/05/chapel-of-saint-matrona-of-moscow-in.html" },
      { name: "OpenStreetMap — Hagia Matrona chapel", url: "https://www.openstreetmap.org/way/663440527" },
    ],
  },
  {
    id: "kotzia-beach", region: "paphos", types: ["beach"], lat: 34.81308, lng: 32.39384, fee: "free",
    posts: [ig("C4GKxhLNrT8", "mr_droner_cy", "2024-03-04", true)],
    sources: [
      { name: "OpenStreetMap: Kotsia Beach (Sandy Beach), Lempa", url: "https://www.openstreetmap.org/way/137702796" },
      { name: "Paphos Life: Sandy Beach, Lemba", url: "https://www.paphoslife.com/blog/sandy-beach-lemba" },
      { name: "Cyprus Mail: Paphos lifeguards brace for holiday weekend (2021)", url: "https://cyprus-mail.com/2021/08/12/paphos-lifeguards-brace-for-holiday-weekend" },
      { name: "Sandy Beach Bar: home page, hours and season", url: "https://www.sandybeach.com.cy/" },
      { name: "Paphos Life: Chloraka coast path, part 3, to Sandy Beach", url: "https://www.paphoslife.com/blog/chloraka-coast-path-part-3" },
    ],
  },
  {
    id: "demetrios-ii-shipwreck", region: "paphos", types: ["nature"], lat: 34.79055, lng: 32.3942, fee: "free",
    posts: [ig("CmjcwJODC-S", "mr_droner_cy", "2022-12-24", true)],
    sources: [
      { name: "Wikipedia: MV Demetrios II", url: "https://en.wikipedia.org/wiki/MV_Demetrios_II" },
      { name: "Cyprus Mail: Paphos shipwreck earmarked for marine tourism (2011)", url: "https://archive.cyprus-mail.com/?p=631192" },
      { name: "Paphos Life: Paphos wrecks", url: "https://www.paphoslife.com/sea/paphos-wrecks" },
      { name: "OpenStreetMap: MV Demetrios II", url: "https://www.openstreetmap.org/way/337979156" },
      { name: "OpenStreetMap: the coastal boardwalk at Chlorakas", url: "https://www.openstreetmap.org/way/278474806" },
    ],
  },
  {
    id: "chrysorrogiatissa-monastery", region: "paphos", types: ["church", "history", "food"], lat: 34.91004, lng: 32.61889, fee: "free",
    posts: [ig("DcDTzvssm84", "mr_droner_cy", "2026-08-15", true)],
    sources: [
      { name: "Visit Cyprus — Chrysorrogiatissa Monastery", url: "https://www.visitcyprus.com/discover-cyprus/rural/sites-monuments/chrysorrogiatissa-monastery-2/" },
      { name: "Wikipedia — Chrysoroyiatissa Monastery", url: "https://en.wikipedia.org/wiki/Chrysoroyiatissa_Monastery" },
      { name: "Cyprus Alive — Panagia Chrysorrogiatissa Monastery", url: "https://cyprusalive.com/monastery-panagia-chrysorrogiatissa" },
      { name: "Cyprus Mail — Divine wines at Solia (2024-08-26)", url: "https://cyprus-mail.com/2024/08/26/divine-wines-at-solia" },
      { name: "OpenStreetMap — Chrysorrogiatissa Monastery", url: "https://www.openstreetmap.org/relation/3687155" },
    ],
  },
  {
    id: "stavros-tis-minthis", region: "paphos", types: ["church", "history"], lat: 34.82535, lng: 32.49459, fee: "free",
    posts: [ig("DF0J1D_ts9w", "mr_droner_cy", "2025-02-08", true)],
    sources: [
      { name: "Visit Pafos — Holy Stavros Minthis Monastery", url: "https://www.visitpafos.org.cy/points-of-interest/holy-stavros-minthis-monastery/" },
      { name: "Orthodoxia News Agency — The Holy Monastery of Timios Stavros Minthis (Greek)", url: "https://www.orthodoxianewsagency.gr/ieres-mones/i-iera-moni-timiou-stayrou-minthis/" },
      { name: "Cyprus Highlights — Holy Monastery of Timios Stavros Minthis (Greek)", url: "https://www.cyprushighlights.com/%CE%B9%CE%B5%CF%81%CE%AC-%CE%BC%CE%BF%CE%BD%CE%AE-%CF%84%CE%B9%CE%BC%CE%AF%CE%BF%CF%85-%CF%83%CF%84%CE%B1%CF%85%CF%81%CE%BF%CF%8D-%CE%BC%CE%AF%CE%BD%CE%B8%CE%B7%CF%82/" },
      { name: "Minthis — golf club", url: "https://www.minthisresort.com/resort/golf-club/" },
      { name: "OpenStreetMap — Stavros tis Minthis", url: "https://www.openstreetmap.org/way/411114571" },
    ],
  },
  {
    id: "agios-mamas-koili", region: "paphos", types: ["history", "church"], lat: 34.86005, lng: 32.45499, fee: "free",
    posts: [ig("DHrKYQ6RV-J", "mr_droner_cy", "2025-03-26", true)],
    sources: [
      { name: "Wikipedia — Koili", url: "https://en.wikipedia.org/wiki/Koili" },
      { name: "Simerini — Koili, the romantic village of Paphos (Greek, 2016-08-13)", url: "https://simerini.sigmalive.com/article/2016/8/13/koile-to-romantiko-khorio-tes-paphou/" },
      { name: "Cyprus Alive — Koili village", url: "https://cyprusalive.com/village/pafos-koili" },
      { name: "Visit Pafos — Rural Pafos: Koili", url: "https://www.visitpafos.org.cy/the-real-thing/rural-pafos/" },
      { name: "OpenStreetMap — Koili village", url: "https://www.openstreetmap.org/node/53987389" },
    ],
  },
  {
    id: "panagia-chrysospiliotissa-arodes", region: "paphos", types: ["church", "history"], lat: 34.93158, lng: 32.42641, fee: "free",
    posts: [ig("DHd8U3YtwPi", "mr_droner_cy", "2025-03-21", true)],
    sources: [
      { name: "Visit Pafos — Virgin Chrysospiliotisa Church, Arodes", url: "https://www.visitpafos.org.cy/points-of-interest/virgin-chrysospiliotisa-church-arodes-village/" },
      { name: "Pano Arodes village website — Churches", url: "https://www.panoarodes.org/churches" },
      { name: "Cyprus Island — Panagia Chrysospiliotissa Chapel, Pano Arodes", url: "https://www.cyprusisland.net/cyprus-churches/panagia-chrysospiliotissa-chapel-pano-arodes" },
      { name: "Wikipedia — Pano Arodes", url: "https://en.wikipedia.org/wiki/Pano_Arodes" },
      { name: "OpenStreetMap — chapel east of Pano Arodes", url: "https://www.openstreetmap.org/way/217998152" },
    ],
  },
  {
    id: "mavrokolympos-dam", region: "paphos", types: ["nature"], lat: 34.85609, lng: 32.40562, fee: "free",
    posts: [ig("DXMx8aBDKHu", "mr_droner_cy", "2026-04-16", true)],
    sources: [
      { name: "Cyprus Mail — Massive leak at Mavrokolymbos dam (20 January 2025)", url: "https://cyprus-mail.com/2025/01/20/massive-leak-at-mavrokolymbos-dam-authorities-pessimistic" },
      { name: "Cyprus Mail — Mavrokolympos dam back in operation (3 October 2025)", url: "https://cyprus-mail.com/2025/10/03/mavrokolympos-dam-back-in-operation" },
      { name: "Cyprus Mail — Paphos reservoirs above 50 per cent capacity after rainfall (18 May 2026)", url: "https://cyprus-mail.com/2026/05/18/paphos-reservoirs-above-50-per-cent-capacity-after-rainfall" },
      { name: "Wikipedia — List of dams and reservoirs in Cyprus", url: "https://en.wikipedia.org/wiki/List_of_dams_and_reservoirs_in_Cyprus" },
      { name: "OpenStreetMap — Mavrokolympos Dam, the dam wall", url: "https://www.openstreetmap.org/way/21346796" },
    ],
  },
  {
    id: "asprokremmos-dam", region: "paphos", types: ["nature"], lat: 34.72513, lng: 32.55517, fee: "free",
    posts: [ig("DUxtqVVjAPx", "mr_droner_cy", "2026-02-15", true)],
    sources: [
      { name: "Wikipedia — Asprokremmos Dam", url: "https://en.wikipedia.org/wiki/Asprokremmos_Dam" },
      { name: "Cyprus Mail — Island's second largest dam overflows (8 February 2022)", url: "https://cyprus-mail.com/2022/02/08/islands-second-largest-dam-overflows-video" },
      { name: "BirdLife Cyprus — Where to watch birds in Cyprus, Pafos area (PDF)", url: "https://birdlifecyprus.org/wp-content/uploads/sites/3/2020/09/wheretowatchbirds_bc.pdf" },
      { name: "Cyprus Mail — Reservoirs at 38 per cent capacity (28 December 2026)", url: "https://cyprus-mail.com/2026/12/28/reservoirs-at-38-per-cent-capacity" },
      { name: "OpenStreetMap — Asprokremmos Dam, the dam wall", url: "https://www.openstreetmap.org/way/19127954" },
    ],
  },
  {
    id: "evretou-dam", region: "latchi", types: ["nature"], lat: 34.97572, lng: 32.47206, fee: "free",
    posts: [ig("DXzR_YRs4TN", "mr_droner_cy", "2026-05-01", true)],
    sources: [
      { name: "Wikipedia — Evretou Dam", url: "https://en.wikipedia.org/wiki/Evretou_Dam" },
      { name: "Tala News, from Cyprus Mail — Evretou, the third-largest reservoir, overflows (8 January 2020)", url: "https://talanews.blogspot.com/2020/01/all-time-record-as-dam-after-dam.html" },
      { name: "Wikipedia — Evretou (the abandoned village)", url: "https://en.wikipedia.org/wiki/Evretou" },
      { name: "BirdLife Cyprus — Where to watch birds in Cyprus, Pafos area (PDF)", url: "https://birdlifecyprus.org/wp-content/uploads/sites/3/2020/09/wheretowatchbirds_bc.pdf" },
      { name: "OpenStreetMap — Evretou Dam, the dam wall", url: "https://www.openstreetmap.org/way/22745378" },
    ],
  },
  {
    id: "foini", region: "troodos", types: ["village"], lat: 34.89384, lng: 32.83806, fee: "free",
    posts: [ig("C1WkXttNCtA", "mr_droner_cy", "2023-12-27", true), ig("DhgOG0fK0E1", "boramarkovicphotography", "2026-12-28", true), ig("DW9Iu19CKiM", "cyprus_nature_nikolas_pachipis", "2026-04-10", true), ig("DaptfEVo2MY", "cyprus_nature_nikolas_pachipis", "2026-07-11", true)],
    sources: [
      { name: "Visit Cyprus — Foini village", url: "https://www.visitcyprus.com/discover-cyprus/rural/villages-rural/foini-village-3/" },
      { name: "Cyprus Alive — Foini, Limassol district", url: "https://cyprusalive.com/village/limassol-foini" },
      { name: "Cyprus Mail — Fini, the potters' village, and the Pilavakis museum (2006)", url: "https://archive.cyprus-mail.com/?p=662696" },
      { name: "Visit Cyprus — Trooditissa – Foini nature trail", url: "https://www.visitcyprus.com/?p=471222" },
      { name: "OpenStreetMap — Foini (Fini) village", url: "https://www.openstreetmap.org/node/616333020" },
    ],
  },
  {
    id: "kafizides-dam", region: "troodos", types: ["nature"], lat: 35.04972, lng: 32.78904, fee: "free",
    posts: [ig("DYrafuOF8CH", "cyprus_nature_nikolas_pachipis", "2026-05-23", true), ig("DY9kbeEl7OK", "cyprus_nature_nikolas_pachipis", "2026-05-30", true), ig("DhLbXglonD7", "cyprus_nature_nikolas_pachipis", "2026-12-20", true)],
    sources: [
      { name: "Water Development Department — Dams of Cyprus catalogue (Kafizis, 1953, gravity dam, 23 m, 113,000 m³)", url: "https://www.moa.gov.cy/moa/wdd/wdd.nsf/All/25041A3BAC14BC48C22583D800396FF5?OpenDocument" },
      { name: "Official Gazette KDP 159/2024 — forest roads closed to private vehicles, 1 May–30 November 2024 (Selladi tou Marouliou–Loukkoi–Kafizidon dam)", url: "https://www.cylaw.org/KDP/data/2024_1_159.pdf" },
      { name: "Official Gazette KDP 121/2023 — the same list for 2023", url: "https://www.cylaw.org/KDP/data/2023_1_121.pdf" },
      { name: "OpenStreetMap — Kafizi Dam, the dam wall (way 1199626027)", url: "https://www.openstreetmap.org/way/1199626027" },
      { name: "Wikiloc — Kafizidon (Kazifies) Dam walk (1953, 113,000 m³, Xeros valley in the Paphos forest)", url: "https://www.wikiloc.com/hiking-trails/kafizidon-kazifies-dam-most-beautiful-reservoir-cyprus-nicosia-district-34441521" },
    ],
  },
  {
    id: "amiantos-mine", region: "troodos", types: ["nature", "history"], lat: 34.92107, lng: 32.91469, fee: "free",
    posts: [ig("DUMt92TCIKw", "cyprus_nature_nikolas_pachipis", "2026-01-20", true), ig("DVGpLj0CGKS", "cyprus_nature_nikolas_pachipis", "2026-02-23", true)],
    sources: [
      { name: "Geological Survey Department — Geoenvironment: the Amiantos mine and its rehabilitation", url: "https://www.moa.gov.cy/moa/gsd/gsd.nsf/All/6507EC6A0BACDEFBC22585F1003DF9F6" },
      { name: "Limassol Chamber of Commerce — Artificial lake to be constructed at Amiandos asbestos mine (2 June 2017)", url: "https://www.limassolchamber.eu/En/articles/411/2017/06/02/Artificial-Lake-to-be-Constructed-at-Amiandos-Asbestos" },
      { name: "DOM LiVE — Amiantos: the rise and fall of Cyprus' 'Monte Carlo' in the Troodos mountains (2026)", url: "https://dom.com.cy/en/live/blogs/amianthos-village-the-rise-and-fall-of-the-cypriot-monte-carlo-in-the-troodos-mountains/" },
      { name: "Visit Cyprus (Deputy Ministry of Tourism) — Troodos Geopark", url: "https://www.visitcyprus.com/?p=469535" },
      { name: "OpenStreetMap — Amiantos mines (way 10762800)", url: "https://www.openstreetmap.org/way/10762800" },
    ],
  },
  {
    id: "mesa-potamos-waterfall", region: "troodos", types: ["nature"], lat: 34.89278, lng: 32.90737, fee: "free",
    posts: [ig("DfwpIdEomEm", "cyprus_nature_nikolas_pachipis", "2026-11-15", true), ig("DWeNiPLCGhd", "cyprus_nature_nikolas_pachipis", "2026-03-29", true)],
    sources: [
      { name: "OpenStreetMap — Mesa Potamos waterfall", url: "https://www.openstreetmap.org/node/3500896289" },
      { name: "My Troodos — waterfalls and dams", url: "https://mytroodos.com/waterfalls-dams/" },
      { name: "Cyprus Highlights — Mesa Potamos Falls", url: "https://www.cyprushighlights.com/en/?p=35463" },
      { name: "Cyprus Island — Mesa Potamos waterfalls", url: "https://www.cyprusisland.net/cyprus-waterfalls/mesa-potamos-waterfalls" },
      { name: "Exodos — Arkolachania picnic area", url: "https://exodos.com.cy/en-gb/excursions/excursion-areas/limassol/arkolachania/" },
    ],
  },
  {
    id: "agioi-vavatsinias-waterfall", region: "larnaca", types: ["nature"], lat: 34.88727, lng: 33.17881, fee: "free",
    posts: [ig("DcY2sg2CG18", "cyprus_nature_nikolas_pachipis", "2026-08-23", true), ig("Dacrt2dtOM8", "cyprus_nature_nikolas_pachipis", "2026-07-06", true)],
    sources: [
      { name: "Cyprus Discoverer — the Palios Mylos waterfall of Agioi Vavatsinias (in Greek)", url: "https://cyprusdiscoverer.com/katarraktis-paliomylou/" },
      { name: "My Journey — the waterfall with the rainbow, Agioi Vavatsinias (in Greek)", url: "https://myjourney.world/o-katarraktis-me-to-polychromo-toxo/" },
      { name: "Wikipedia — Vasilikos (river)", url: "https://en.wikipedia.org/wiki/Vasilikos_(river)" },
      { name: "Agioi Vavatsinias community council — natural environment", url: "https://www.agiivavatsinias.org/en/environenment-len.html" },
      { name: "OpenStreetMap — stream and track north of the Agioi Vavatsinias dam", url: "https://www.openstreetmap.org/way/653365986" },
    ],
  },
  {
    id: "milia-bridge", region: "troodos", types: ["history", "nature"], lat: 34.87724, lng: 32.86574, fee: "free",
    posts: [ig("DWliW-ZCA2f", "cyprus_nature_nikolas_pachipis", "2026-04-01", true)],
    sources: [
      { name: "OpenStreetMap — Milia bridge (Γεφύρι της Μηλιάς)", url: "https://www.openstreetmap.org/way/1106877571" },
      { name: "Cyprus Alive — Medieval stone bridge Milia", url: "https://cyprusalive.com/medieval-stone-bridge-milia" },
      { name: "Platres Sports Center — Milia Bridge Trail (Linear)", url: "https://www.platressports.com/?p=357" },
      { name: "Wikipedia — Platres", url: "https://en.wikipedia.org/wiki/Platres" },
      { name: "Komoot — Milia Bridge", url: "https://www.komoot.com/highlight/3586200" },
    ],
  },
  {
    id: "potamiou-bridge", region: "troodos", types: ["history", "nature"], lat: 34.82405, lng: 32.8094, fee: "free",
    posts: [ig("DX33pS_IdR-", "cyprus_nature_nikolas_pachipis", "2026-05-03", true)],
    sources: [
      { name: "Cyprusisland.net — Potamiou bridge, Limassol (with map)", url: "https://cyprusisland.net/cyprus-bridges/potamiou-bridge-limassol" },
      { name: "Paphos Life — Potamiou Bridge (directory entry with map)", url: "https://www.paphoslife.com/directory/entry/potamiou-bridge" },
      { name: "Wikipedia (Greek) — Ποταμιού", url: "https://el.wikipedia.org/wiki/%CE%A0%CE%BF%CF%84%CE%B1%CE%BC%CE%B9%CE%BF%CF%8D" },
      { name: "Cyprus Alive — Potamiou", url: "https://cyprusalive.com/village/limassol-potamiou" },
      { name: "OpenStreetMap — Chapotami river", url: "https://www.openstreetmap.org/way/28100282" },
    ],
  },
  {
    id: "akapnou-bridge", region: "limassol", types: ["history", "nature"], lat: 34.84144, lng: 33.18561, fee: "free",
    posts: [ig("DdzM504qPI7", "boramarkovicphotography", "2026-09-27", true)],
    sources: [
      { name: "OpenStreetMap — Akapnou Venetian bridge", url: "https://www.openstreetmap.org/node/1736084715" },
      { name: "Cyprus Post — Europa 2018, Bridges (in Greek)", url: "https://www.cypruspost.post/el/europa-2018-bridges" },
      { name: "All About Limassol — the Venetian bridge of Akapnou (in Greek)", url: "https://allaboutlimassol.com/enetiko-gefyri-akapnoys" },
      { name: "My Cyprus Travel — Akapnou bridge", url: "https://mycyprustravel.com/?p=4240" },
      { name: "Pitsilia Daily — Akapnou (in Greek)", url: "https://www.pitsiliadaily.com/akapnou/" },
    ],
  },
  {
    id: "askas", region: "troodos", types: ["village"], lat: 34.92963, lng: 33.07825, fee: "free",
    posts: [ig("Dgng4vMCNU0", "boramarkovicphotography", "2026-12-06", true), ig("DgN01_7h5Wh", "boramarkovicphotography", "2026-11-26", true)],
    sources: [
      { name: "Visit Cyprus — Askas village", url: "https://www.visitcyprus.com/?p=472532" },
      { name: "Wikipedia — Askas", url: "https://en.wikipedia.org/wiki/Askas" },
      { name: "City Population — Askas, census 2001–2021 (Statistical Service of Cyprus)", url: "https://citypopulation.de/en/cyprus/communes/lefkos%C3%ADa/1301__ask%C3%A1s/" },
      { name: "Cyprus Highlights — Askas", url: "https://www.cyprushighlights.com/en/askas/" },
      { name: "OpenStreetMap — Askas village", url: "https://www.openstreetmap.org/node/292750461" },
    ],
  },
  {
    id: "foinikas", region: "paphos", types: ["history", "village"], lat: 34.75295, lng: 32.56865, fee: "free",
    posts: [ig("DezkxzTKDI5", "boramarkovicphotography", "2026-10-22", true)],
    sources: [
      { name: "Cyprus Mail — A ghost town that was once home to the Knights Templar", url: "https://cyprus-mail.com/2021/11/15/a-ghost-town-that-was-once-home-to-the-knights-templar/" },
      { name: "Wikipedia (Greek) — Φοίνικας Πάφου", url: "https://el.wikipedia.org/wiki/%CE%A6%CE%BF%CE%AF%CE%BD%CE%B9%CE%BA%CE%B1%CF%82_%CE%A0%CE%AC%CF%86%CE%BF%CF%85" },
      { name: "Paphos Life — Foinikas", url: "https://www.paphoslife.com/blog/foinikas" },
      { name: "N. Coureas, Venetian Hospitallers and Hospitaller estates on Cyprus after 1474 (Ordines Militares, 2016)", url: "https://apcz.umk.pl/OM/article/download/OM.2016.006/12013/31510" },
      { name: "OpenStreetMap — Foinikas", url: "https://www.openstreetmap.org/node/130109000" },
    ],
  },
  {
    id: "platy-valley", region: "troodos", types: ["nature"], lat: 34.94728, lng: 32.77472, fee: "free",
    posts: [ig("Df0Dq4gKAVB", "boramarkovicphotography", "2026-11-16", true)],
    sources: [
      { name: "Cyprus Alive — Platy Valley", url: "https://cyprusalive.com/town/platy-valley" },
      { name: "Cyprus Walks etc — Platy Valley to Kelephos bridge, 14.5 km", url: "https://www.cypruswalksetc.com/walking-routes/14-5km-platy-valley-kelephos-bridge" },
      { name: "Wikipedia — Diarizos River", url: "https://en.wikipedia.org/wiki/Diarizos_River" },
      { name: "OpenStreetMap — Komititzi picnic site on the Diarizos", url: "https://www.openstreetmap.org/node/3211007628" },
    ],
  },
];
