// The button to a place's own website: `short` on list cards, `full` on the place's page (and read out on the cards).
import type { Lang } from "./index";

export const WEBSITE: Record<Lang, { short: string; full: string }> = {
  en: { short: "Website", full: "Visit website" },
  el: { short: "Ιστότοπος", full: "Μετάβαση στον ιστότοπο" },
  ru: { short: "Сайт", full: "Перейти на сайт" },
  he: { short: "אתר", full: "מעבר לאתר" },
  pl: { short: "Strona", full: "Przejdź na stronę" },
  de: { short: "Website", full: "Zur Website" },
  sv: { short: "Webbplats", full: "Till webbplatsen" },
  ro: { short: "Site", full: "Vizitează site-ul" },
  fr: { short: "Site", full: "Voir le site" },
  hu: { short: "Weboldal", full: "Ugrás a weboldalra" },
};
