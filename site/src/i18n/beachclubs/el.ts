// Beach clubs, Greek. Same keys and signatures as en.ts.
// «Beach club», «beach bar» and «cabana» are kept as Greek speakers use them, in Latin script, and do not decline
// («35 beach club», plural «cabanas»). Names passed into functions are not declined (as in ../beaches/el.ts and
// ../wineries/el.ts): a heading starts with the name («Antasia Beach Club: ερωτήσεις»). Club, hotel, beach and street
// names and Instagram handles stay in Latin script; towns and villages use their Greek names. A sunbed is «ξαπλώστρα»,
// a set (two sunbeds and an umbrella) «σετ», a minimum spend «ελάχιστη κατανάλωση». The Greek question mark is ";".
import type { ClubsDict, QA, S } from "./en";

const sg = (s: S, one: S, many: S) => (Number(s.replace(/\D/g, "")) === 1 ? one : many);

export const clubsEl = {
  nav: "Beach club",
  /** /beach-clubs/: every club by area, one table, how the pages are made, general questions */
  index: {
    h1: "Beach club στην Κύπρο",
    seoTitle: "Beach club στην Κύπρο: τιμές για ξαπλώστρες, πισίνες, DJ",
    desc: "Beach club και beach bar στην Κύπρο με δικές τους ξαπλώστρες, ανά περιοχή: τιμές, πισίνες, μουσική, φαγητό, κρατήσεις και ποια μένουν ανοιχτά τον χειμώνα.",
    lead: "Μία σελίδα για κάθε beach club ή beach bar που έχει δικές του ξαπλώστρες και δέχεται επισκέπτες απ' έξω, από το Nissi Bay ως το Λατσί. Πόσο κοστίζει μια ξαπλώστρα και τι περιλαμβάνει, αν υπάρχει πισίνα ή DJ, πώς κάνετε κράτηση και πότε τελειώνει η σεζόν, με ημερομηνία σε κάθε τιμή.",
    areasH: "Περιοχές",
    marksH: "Σήμανση",
    listH: "Beach club",
    count: (n: S) => `Beach club: ${n}`,
    tableH: "Όλα τα beach club σε σύγκριση",
    /** n: number of clubs in the table */
    tableNote: (n: S) => `Beach club και beach bar στον πίνακα: ${n}. Ξαπλώστρες: η τελευταία τιμή που βρήκαμε, τι καλύπτει και ποιας χρονιάς είναι· η παύλα σημαίνει ότι δεν βρήκαμε τιμή. Πατήστε ένα όνομα για να δείτε τη σελίδα του.`,
    cols: { club: "Beach club", place: "Πού βρίσκεται", kind: "Είδος", beds: "Ξαπλώστρες", extras: "Τι υπάρχει", booking: "Κράτηση", season: "Λειτουργία" },
    howH: "Πώς φτιάχνονται αυτές οι σελίδες",
    how: [
      "Δεν έχουμε επισκεφθεί αυτά τα μέρη εκ μέρους της πύλης και δεν τα βαθμολογούμε. Κάθε σελίδα συγκεντρώνει όσα δημοσιεύει το ίδιο το beach club για τον εαυτό του, τον τοπικό Τύπο και κριτικές επισκεπτών με ημερομηνία, και όλες οι πηγές αναφέρονται στο κάτω μέρος της σελίδας.",
      "Για να μπει ένα μέρος στη λίστα, πρέπει να έχει δικές του ξαπλώστρες, να δέχεται και όσους δεν μένουν σε κάποιο ξενοδοχείο και να έχει δώσει σημεία ζωής τη σεζόν του 2026. Τα ξενοδοχεία που πουλάνε μια μέρα στην πισίνα είναι στην ενότητα με τα ημερήσια πάσα ξενοδοχείων.",
      "Οι τιμές αλλάζουν κάθε σεζόν και συχνά διαφέρουν ανάμεσα στις καθημερινές και το Σαββατοκύριακο. Για περίπου ένα στα τρία beach club δεν βρήκαμε καμία τιμή· εκεί το λέμε, αντί να μαντεύουμε. Τηλεφωνήστε ή στείλτε μήνυμα πριν πάτε, ιδίως τον Ιούλιο και τον Αύγουστο.",
      "Οι φωτογραφίες μένουν στο Instagram. Οι αναρτήσεις εμφανίζονται στη σελίδα μόνο όταν πατήσετε «Αναρτήσεις στο Instagram»· μέχρι τότε η σελίδα δεν φορτώνει τίποτα από το Instagram.",
    ],
    faqH: "Beach club στην Κύπρο: ερωτήσεις",
    faq: [
      { q: "Πόσο κοστίζει μια μέρα σε beach club στην Κύπρο;", a: "Οι τιμές απέχουν πολύ μεταξύ τους. Το 2026 μια ξαπλώστρα ή ένα ζευγάρι ξαπλώστρες κόστιζε από 3,50 € έως 10 € στα απλά beach bar, 20 € έως 30 € το άτομο σε ένα beach club με πλήρη εξυπηρέτηση όπως το Antasia στην Πάφο, 50 € έως 70 € για δύο στο Riva Beachouse στην Αγία Νάπα και 50 € το άτομο στο Nammos στη Λεμεσό. Φαγητό και ποτά πληρώνονται σχεδόν παντού επιπλέον." },
      { q: "Χρειάζεται να κλείσω ξαπλώστρα από πριν;", a: "Στα beach club της Αγίας Νάπας και της Λεμεσού καλό είναι να το κάνετε τον Ιούλιο και τον Αύγουστο, και τα Σαββατοκύριακα όλο το καλοκαίρι. Αρκετά δέχονται κρατήσεις online και ζητούν προκαταβολή ή ολόκληρο το ποσό. Στα μικρότερα beach bar συνήθως απλώς πηγαίνετε." },
      { q: "Υπάρχουν δωρεάν ξαπλώστρες στην Κύπρο;", a: "Σε μερικά beach bar όσοι παραγγέλνουν φαγητό ή ποτό χρησιμοποιούν τις ξαπλώστρες δωρεάν, για παράδειγμα στα δύο της Αργάκας κοντά στην Πόλη Χρυσοχούς. Στις δημόσιες παραλίες μπορείτε πάντα να στρώσετε δωρεάν τη δική σας πετσέτα, και για τις δημοτικές ξαπλώστρες ισχύουν επίσημες ανώτατες τιμές." },
      { q: "Ποια beach club είναι ανοιχτά τον χειμώνα;", a: "Τα περισσότερα κλείνουν από τον Νοέμβριο ως τον Μάρτιο ή τον Απρίλιο. Αρκετά στη Λάρνακα και τη Λεμεσό μένουν ανοιχτά όλο τον χρόνο ως εστιατόρια, μερικές φορές με λίγες ξαπλώστρες τις ζεστές μέρες. Ο πίνακας δείχνει τι λέει το καθένα για τη σεζόν του." },
      { q: "Μπορώ να πάω με παιδιά;", a: "Συνήθως ναι, και αρκετά beach club έχουν παιδότοπο ή ρηχά νερά μπροστά τους. Μερικά κρατούν την πισίνα ή τον χώρο του μπαρ μόνο για ενήλικες, και τις μέρες με πάρτι και DJ η μουσική είναι δυνατή, οπότε δείτε τη σελίδα του beach club και τις εκδηλώσεις του για εκείνη τη μέρα." },
    ] as QA[],
  },
  /** home page tile and block */
  portal: {
    /** n: number of clubs */
    d: (n: S) => `Beach club και beach bar, ${n} συνολικά: τιμές για ξαπλώστρες, πισίνες, μουσική και σεζόν.`,
    k: "Beach club",
    h: "Διαλέξτε τη θέση σας δίπλα στη θάλασσα",
    s: (n: S) => sg(n, "beach club με δική του σελίδα", "beach club με δική τους σελίδα"),
    p: (v: { n: S; areas: S }) => `${v.n} beach club και beach bar σε ${v.areas} ${sg(v.areas, "περιοχή", "περιοχές")}: πόσο κοστίζει μια ξαπλώστρα και τι περιλαμβάνει, πού υπάρχει πισίνα ή DJ, πώς κάνετε κράτηση και ποια μένουν ανοιχτά τον χειμώνα.`,
    cta: "Όλα τα beach club",
    alt: "Ψάθινες ομπρέλες, ξαπλώστρες και φοίνικες δίπλα στη θάλασσα κοντά στην Πάφο",
  },
  ui: {
    factsH: "Με μια ματιά",
    since: "Λειτουργεί από",
    place: "Παραλία",
    address: "Διεύθυνση",
    kind: "Είδος",
    hotel: "Ξενοδοχείο",
    beds: "Ξαπλώστρες",
    booking: "Κράτηση",
    hours: "Ωράριο",
    season: "Πότε είναι ανοιχτό",
    minAge: "Ηλικία",
    /** n: minimum age */
    minAgeV: (n: S) => `Από ${n} ετών`,
    map: "Άνοιγμα στο Google Maps",
    website: "Ιστότοπος",
    phone: "Τηλέφωνο",
    checked: (d: S) => `Τελευταίος έλεγχος: ${d}. Ωράριο και τιμές αλλάζουν: ρίξτε μια ματιά στον ιστότοπο ή στο Instagram του beach club ή τηλεφωνήστε πριν πάτε.`,
    checkedNoIg: (d: S) => `Τελευταίος έλεγχος: ${d}. Ωράριο και τιμές αλλάζουν: τηλεφωνήστε στο beach club πριν πάτε.`,
    photosH: (n: S) => `${n} στο Instagram`,
    own: "Ανάρτηση του beach club",
    guest: "Ανάρτηση επισκέπτη",
    load: "Αναρτήσεις στο Instagram",
    frame: (by: S) => `Ανάρτηση του @${by} στο Instagram`,
    faqH: (n: S) => `${n}: ερωτήσεις`,
    sourcesH: "Πηγές",
    sourcesNote: "Δεν έχουμε πάει εδώ οι ίδιοι. Η σελίδα βασίζεται στις παρακάτω πηγές, με δικά μας λόγια.",
    kindSrc: {
      own: "ο ιστότοπος ή οι σελίδες του beach club", official: "επίσημη πηγή", map: "χάρτης", site: "ιστότοπος", instagram: "ανάρτηση στο Instagram",
      review: "κριτική", guide: "ταξιδιωτικός οδηγός", listing: "καταχώριση", news: "είδηση",
    } as Record<S, S>,
    /** short labels for the table and the cards */
    kinds: { "beach-club": "Beach club", "beach-bar": "Beach bar" } as Record<S, S>,
    feature: { cabanas: "Cabanas", pool: "Πισίνα", dj: "DJ", events: "Εκδηλώσεις", watersports: "Θαλάσσια σπορ", kids: "Για παιδιά", parking: "Πάρκινγκ" } as Record<S, S>,
    /** what a published price buys; p: the price ("30 €" or "50–70 €") */
    per: {
      bed: (p: S) => `${p} η ξαπλώστρα`, two: (p: S) => `${p} για δύο`, set: (p: S) => `${p} το σετ`,
      person: (p: S) => `${p} το άτομο`, group: (p: S) => `${p} για 2–4 άτομα`,
    },
    bedFree: "Δωρεάν για όσους παραγγέλνουν",
    /** chip on a card; p: the price with its unit */
    bedChip: (p: S) => `Ξαπλώστρες: ${p}`,
    bookings: { required: "Απαραίτητη", advised: "Συνιστάται", "walk-in": "Χωρίς κράτηση", unknown: "Ρωτήστε πρώτα" } as Record<S, S>,
    allYear: "Ανοιχτό όλο τον χρόνο",
    seasonal: "Κλειστό τον χειμώνα",
    weatherLink: (n: S) => `${n}: ο καιρός ανά μήνα`,
    rentLink: (n: S) => `${n}: ενοικίαση αυτοκινήτου`,
    /** link from a club's page to our page about the beach it stands on; n: beach name */
    beachLink: (n: S) => `Η παραλία: ${n}`,
    /** link to our restaurant page of the same place; n: its name */
    foodPageLink: (n: S) => `${n}: το εστιατόριο`,
    /** link from our restaurant page to the club page of the same place; n: its name */
    clubPageLink: (n: S) => `${n}: ξαπλώστρες και beach club`,
  },
} satisfies ClubsDict;
