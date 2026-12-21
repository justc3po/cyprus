// Restaurants section, Greek. Same keys and signatures as en.ts.
// Names passed into functions are not declined (as in ../el.ts and ../rent/el.ts): a heading starts with the name
// («Taverna Napa: ερωτήσεις»). Fixed texts decline freely («στην Αγία Νάπα»). Restaurant and street names stay in
// Latin script. Months are capitalised; the Greek question mark is ";".
import type { FoodDict, RestaurantText, S } from "./en";

export const foodEl = {
  nav: "Εστιατόρια",
  /** /restaurants/: the section's front page (towns); `how` is also shown on every town hub */
  index: {
    h1: "Εστιατόρια στην Κύπρο",
    seoTitle: "Εστιατόρια στην Κύπρο: ταβέρνες, μεζέδες και ψάρι ανά πόλη",
    desc: "Εστιατόρια της Κύπρου ανά πόλη: Αγία Νάπα, Πάφος, Λεμεσός, Λατσί, Λευκωσία και χωριά του Τροόδους. Τι παραγγέλνουν, χειμερινό ωράριο, φωτογραφίες Instagram.",
    lead: "Μία σελίδα για κάθε εστιατόριο, ανά πόλη: πόσα χρόνια λειτουργεί, τι παραγγέλνει ο κόσμος, αν είναι ανοιχτό τον χειμώνα, και φωτογραφίες από το Instagram του και από τους πελάτες του.",
    listH: "Εστιατόρια",
    townsH: "Πόλεις",
    count: (n: S) => `Εστιατόρια: ${n}`,
    howH: "Πώς φτιάχνονται αυτές οι σελίδες",
    how: [
      "Δεν έχουμε φάει σε αυτά τα μαγαζιά εκ μέρους της πύλης και δεν τα βαθμολογούμε. Κάθε σελίδα συγκεντρώνει όσα λέει το ίδιο το εστιατόριο για τον εαυτό του, όσα δημοσίευσαν οι πελάτες του και food bloggers, καθώς και δημοσιευμένες κριτικές, και όλες οι πηγές αναφέρονται στο κάτω μέρος της σελίδας.",
      "Οι φωτογραφίες μένουν στο Instagram. Οι αναρτήσεις εμφανίζονται στη σελίδα μόνο όταν πατήσετε «Εμφάνιση φωτογραφιών»· μέχρι τότε η σελίδα δεν φορτώνει τίποτα από το Instagram.",
      "Πολλά μαγαζιά δίπλα στη θάλασσα κλείνουν τον χειμώνα. Το σημειώνουμε σε κάθε σελίδα, μαζί με την ημερομηνία του τελευταίου ελέγχου.",
    ],
  },
  ui: {
    factsH: "Με μια ματιά",
    since: "Λειτουργεί από",
    cuisine: "Κουζίνα",
    season: "Πότε είναι ανοιχτό",
    address: "Διεύθυνση",
    map: "Άνοιγμα στο Google Maps",
    website: "Ιστότοπος",
    phone: "Τηλέφωνο",
    checked: (d: S) => `Τελευταίος έλεγχος: ${d}. Το ωράριο αλλάζει: ρίξτε μια ματιά στο Instagram του εστιατορίου πριν πάτε.`,
    /** the same, for a place without Instagram */
    checkedNoIg: (d: S) => `Τελευταίος έλεγχος: ${d}. Το ωράριο αλλάζει: τηλεφωνήστε στο εστιατόριο πριν πάτε.`,
    photosH: (n: S) => `${n} στο Instagram`,
    own: "Ανάρτηση του εστιατορίου",
    guest: "Ανάρτηση πελάτη",
    load: "Εμφάνιση φωτογραφιών",
    frame: (by: S) => `Ανάρτηση του @${by} στο Instagram`,
    faqH: (n: S) => `${n}: ερωτήσεις`,
    sourcesH: "Πηγές",
    sourcesNote: "Δεν έχουμε φάει εδώ οι ίδιοι. Η σελίδα βασίζεται στις παρακάτω πηγές, με δικά μας λόγια.",
    kind: { own: "το Instagram του εστιατορίου", site: "ο ιστότοπος του εστιατορίου", instagram: "ανάρτηση πελάτη στο Instagram", review: "κριτική εστιατορίου", guide: "οδηγός εστιατορίων", listing: "καταχώριση" } as Record<S, S>,
    weatherLink: (n: S) => `${n}: ο καιρός ανά μήνα`,
    rentLink: (n: S) => `${n}: ενοικίαση αυτοκινήτου`,
    allYear: "Ανοιχτό όλο τον χρόνο",
    seasonal: "Κλειστό τον χειμώνα",
  },
  /** HTML fragment added to the privacy page. */
  privacy: `<h2>Αναρτήσεις Instagram</h2>
<p>Τίποτα δεν φορτώνεται από το Instagram μέχρι να πατήσετε «Εμφάνιση φωτογραφιών». Τότε οι αναρτήσεις φορτώνονται από τους διακομιστές του Instagram μέσα σε πλαίσια: το Instagram (Meta Platforms) βλέπει τη διεύθυνση IP σας και μπορεί να αποθηκεύσει cookies στο πρόγραμμα περιήγησής σας, σύμφωνα με τη δική του πολιτική απορρήτου. Οι σύνδεσμοι προς το Instagram ανοίγουν την ανάρτηση στον ιστότοπο του Instagram.</p>`,
} satisfies FoodDict;
