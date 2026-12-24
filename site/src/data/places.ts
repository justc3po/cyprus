// Places to visit: the sights that Cyprus's most-watched Instagram reels are about (December 2026 research, see
// site/research/places/), with a few posts per place that load only after a click (components/IgPost.astro), the exact
// point on Google Maps (coordinates from Wikipedia / OpenStreetMap / official pages) and facts from the sources listed.
// Texts are in i18n/places/<lang>.ts; a place is published only when every language has its text.
import type { IgPost } from "./food";

export type Region = "paphos" | "latchi" | "limassol" | "troodos" | "nicosia" | "larnaca" | "ayia-napa";
export type SpotType = "beach" | "nature" | "history" | "village" | "church";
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
}

/** a visitor's post (the places have no accounts of their own here); embed=false when the author turned embedding off */
const ig = (id: string, by: string, date: string, reel: boolean, embed = true): IgPost => ({ id, by, date, own: false, reel, ...(embed ? {} : { embed: false }) });

export const SPOTS: Spot[] = [
  {
    id: "tombs-of-the-kings", region: "paphos", types: ["history"], lat: 34.77498, lng: 32.40731, fee: 2.5,
    posts: [ig("CrtNeFHIb1Z", "vanitaiuk", "2023-05-01", true)],
    sources: [
      { name: "Wikipedia — Tombs of the Kings (Paphos)", url: "https://en.wikipedia.org/wiki/Tombs_of_the_Kings_(Paphos)" },
      { name: "Visit Cyprus — Tombs of the Kings", url: "https://www.visitcyprus.com/discover-cyprus/culture/sites-and-monuments/tombs-of-the-kings/" },
    ],
  },
  {
    id: "paphos-mosaics", region: "paphos", types: ["history"], lat: 34.75599, lng: 32.40842, fee: 4.5,
    posts: [ig("DaKilLSouFR", "loic.lehygge", "2026-06-29", true)],
    sources: [
      { name: "Wikipedia — Nea Paphos (ancient city)", url: "https://en.wikipedia.org/wiki/Nea_Paphos_(ancient_city)" },
      { name: "Visit Cyprus — Archaeological Park of Kato Pafos", url: "https://www.visitcyprus.com/discover-cyprus/culture/sites-and-monuments/archaeological-park-of-kato-pafos-paphos/" },
      { name: "Visit Cyprus — Pafos Mosaics", url: "https://www.visitcyprus.com/discover-cyprus/culture/sites-and-monuments/pafos-paphos-mosaics/" },
    ],
  },
  {
    id: "aphrodites-rock", region: "paphos", types: ["beach", "history"], lat: 34.66409, lng: 32.62707, fee: "free",
    posts: [ig("DgkqIEmHHZh", "about.cyprus", "2026-12-05", false), ig("Dg5ohPNmB96", "hotspotcyprus", "2026-12-13", false, false)],
    sources: [
      { name: "Wikipedia — Petra tou Romiou", url: "https://en.wikipedia.org/wiki/Petra_tou_Romiou" },
      { name: "Visit Cyprus — Birthplace of Aphrodite — Petra tou Romiou", url: "https://www.visitcyprus.com/discover-cyprus/culture/sites-and-monuments/birthplace-of-aphrodite-petra-tou-romiou/" },
    ],
  },
  {
    id: "sea-caves-peyia", region: "paphos", types: ["nature"], lat: 34.88331, lng: 32.33251, fee: "free",
    posts: [ig("C7871qrtuft", "mr_droner_cy", "2024-06-08", true, false)],
    sources: [
      { name: "Wikipedia — Edro III", url: "https://en.wikipedia.org/wiki/Edro_III" },
      { name: "Wikipedia — Pegeia", url: "https://en.wikipedia.org/wiki/Pegeia" },
    ],
  },
  {
    id: "avakas-gorge", region: "latchi", types: ["nature"], lat: 34.9205, lng: 32.3377, fee: null,
    posts: [ig("Df9l9zIRik-", "cyprusadventures.insta", "2026-11-20", true)],
    sources: [
      { name: "Visit Cyprus — Avakas Gorge nature trail (Temporarily closed)", url: "https://www.visitcyprus.com/discover-cyprus/nature/nature-trails-2/avakas-gorge-linear-pafos-paphos-district-akamas-forest-nature-trail/" },
      { name: "Wikipedia — Akamas", url: "https://en.wikipedia.org/wiki/Akamas" },
      { name: "Cyprus Mail — Forestry department not responsible for visitors to closed Avakas gorge (2026-05-06)", url: "https://cyprus-mail.com/2026/05/06/forestry-department-not-responsible-for-visitors-to-closed-avakas-gorge" },
      { name: "Cyprus Mail — Avakas gorge trail closed due to bad weather (2026-03-30)", url: "https://cyprus-mail.com/2026/03/30/avakas-gorge-trail-closed-due-to-bad-weather-conditions" },
    ],
  },
  {
    id: "lara-bay", region: "latchi", types: ["beach", "nature"], lat: 34.95822, lng: 32.31086, fee: "free",
    posts: [ig("DhDzMgahp11", "medtracs", "2026-12-17", false)],
    sources: [
      { name: "Wikipedia — Akamas", url: "https://en.wikipedia.org/wiki/Akamas" },
      { name: "Visit Cyprus — The Pafos Region", url: "https://www.visitcyprus.com/discover-cyprus/regions-cities/pafos-regions-cities/the-pafos-paphos-region/" },
      { name: "Cyprus Mail — Bathers flout Lara beach turtle nesting rules (2026-08-19)", url: "https://cyprus-mail.com/2026/08/19/bathers-flout-lara-beach-turtle-nesting-rules" },
      { name: "Cyprus Mail — Proposal for organised beach at Lara Bay under fire (2026-08-24)", url: "https://cyprus-mail.com/2026/08/24/proposal-for-organised-beach-at-lara-bay-under-fire" },
    ],
  },
  {
    id: "blue-lagoon-akamas", region: "latchi", types: ["beach", "nature"], lat: 35.08273, lng: 32.30747, fee: "free",
    posts: [ig("DZuRy6WIF9k", "loic.lehygge", "2026-06-18", true), ig("DaXEu0XqOBS", "chooseyourcyprus", "2026-07-04", true)],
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
    posts: [ig("C_KJ4o_oguB", "myamazingcyprus", "2024-08-27", true)],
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
    id: "kykkos-monastery", region: "troodos", types: ["church"], lat: 34.98334, lng: 32.7413, fee: "free",
    posts: [ig("DhRrm4glZrN", "prayerorthodoxy", "2026-12-23", false)],
    sources: [
      { name: "Wikipedia — Kykkos Monastery", url: "https://en.wikipedia.org/wiki/Kykkos_Monastery" },
      { name: "Visit Cyprus — Kykkos Monastery", url: "https://www.visitcyprus.com/discover-cyprus/culture/sites-and-monuments/kykkos-monastery/" },
    ],
  },
  {
    id: "kakopetria", region: "troodos", types: ["village", "church"], lat: 34.98863, lng: 32.90191, fee: "free",
    posts: [ig("DhU-H_mgE2m", "justinna_vi", "2026-12-24", false)],
    sources: [
      { name: "Wikipedia — Kakopetria", url: "https://en.wikipedia.org/wiki/Kakopetria" },
      { name: "Wikipedia — Painted Churches in the Troodos Region", url: "https://en.wikipedia.org/wiki/Painted_Churches_in_the_Troodos_Region" },
      { name: "Visit Cyprus — Kakopetria village", url: "https://www.visitcyprus.com/discover-cyprus/rural/villages-rural/kakopetria-village-2/" },
      { name: "Visit Cyprus — Agios Nikolaos tis Stegis Church", url: "https://www.visitcyprus.com/discover-cyprus/culture/sites-and-monuments/agios-nikolaos-tis-stegis-church/" },
    ],
  },
  {
    id: "kourion", region: "limassol", types: ["history"], lat: 34.66418, lng: 32.88799, fee: 4.5,
    posts: [ig("DTsNRJviApL", "uniquecyprus_", "2026-01-19", true)],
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
    posts: [ig("CpCOuhDALcn", "myamazingcyprus", "2023-02-24", true)],
    sources: [
      { name: "Visit Cyprus — Pissouri Beach", url: "https://www.visitcyprus.com/discover-cyprus/sun-sea/beaches/pissouri-beach-blue-flag/" },
      { name: "Visit Cyprus — Pissouri village", url: "https://www.visitcyprus.com/discover-cyprus/rural/villages-rural/pissouri-village-2/" },
      { name: "Wikipedia — Pissouri", url: "https://en.wikipedia.org/wiki/Pissouri" },
    ],
  },
  {
    id: "akrotiri-salt-lake", region: "limassol", types: ["nature", "beach"], lat: 34.62126, lng: 32.97454, fee: "free",
    posts: [ig("DfrC4CvnHYN", "theswanakrotiri", "2026-11-13", false), ig("DWs3SH4CApN", "cyprus_maps", "2026-04-04", false)],
    sources: [
      { name: "Wikipedia — Limassol Salt Lake", url: "https://en.wikipedia.org/wiki/Limassol_Salt_Lake" },
      { name: "Visit Cyprus — Akrotiri Salt Lake", url: "https://www.visitcyprus.com/discover-cyprus/nature/excursions/akrotiri-salt-lake/" },
      { name: "Visit Cyprus — Lady's Mile Beach", url: "https://www.visitcyprus.com/discover-cyprus/sun-sea/beaches/lady-s-mile-beach/" },
    ],
  },
  {
    id: "lefkara", region: "larnaca", types: ["village"], lat: 34.86655, lng: 33.30685, fee: "free",
    posts: [ig("DS1o7KWjHmk", "cyprus", "2025-12-29", true)],
    sources: [
      { name: "Wikipedia — Pano Lefkara", url: "https://en.wikipedia.org/wiki/Pano_Lefkara" },
      { name: "Visit Cyprus — Lefkara village", url: "https://www.visitcyprus.com/discover-cyprus/rural/villages-rural/lefkara-village-2/" },
      { name: "Visit Cyprus — Local Museum of Traditional Embroidery and Silversmith-work", url: "https://www.visitcyprus.com/discover-cyprus/rural/museums-galleries-rural/local-museum-of-traditional-embroidery-and-silversmith-work-lefkara/" },
    ],
  },
  {
    id: "larnaca-salt-lake", region: "larnaca", types: ["nature", "history"], lat: 34.89498, lng: 33.62279, fee: "free",
    posts: [ig("DgndQxjx0rk", "nastiaontheisland", "2026-12-06", true)],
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
    id: "nissi-beach", region: "ayia-napa", types: ["beach"], lat: 34.98829, lng: 33.9712, fee: "free",
    posts: [ig("DZtpeK4ASn_", "cyprus", "2026-06-18", true)],
    sources: [
      { name: "Wikipedia — Nissi Beach", url: "https://en.wikipedia.org/wiki/Nissi_Beach" },
      { name: "Visit Cyprus — Nissi Beach", url: "https://www.visitcyprus.com/discover-cyprus/sun-sea/beaches/nissi-beach-blue-flag/" },
    ],
  },
  {
    id: "cape-greco", region: "ayia-napa", types: ["nature"], lat: 34.97535, lng: 34.07582, fee: "free",
    posts: [ig("DhSr6f8qXhG", "katerina_malahovskaja", "2026-12-23", true), ig("Db0D7fOodl1", "simonsnopek", "2026-08-09", true)],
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
    id: "agioi-saranta", region: "ayia-napa", types: ["church", "nature"], lat: 35.00506, lng: 34.03618, fee: "free",
    posts: [ig("C_MtFXoId8_", "myamazingcyprus", "2024-08-28", true)],
    sources: [
      { name: "Cyprus Mail — Finding Easter peace in a cave church (2025-04-19)", url: "https://cyprus-mail.com/2025/04/19/finding-easter-peace-in-a-cave-church" },
    ],
  },
  {
    id: "green-bay-protaras", region: "ayia-napa", types: ["beach"], lat: 34.99961, lng: 34.06658, fee: "free",
    posts: [ig("DbF45IvKZnG", "chooseyourcyprus", "2026-07-22", true)],
    sources: [
      { name: "Visit Cyprus — Green Bay (dive site)", url: "https://www.visitcyprus.com/discover-cyprus/sun-sea/diving/green-bay/" },
      { name: "Wikipedia — Protaras", url: "https://en.wikipedia.org/wiki/Protaras" },
    ],
  },
];
