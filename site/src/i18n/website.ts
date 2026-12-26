// The button to a place's own website: `short` on list cards, `full` on the place's page (and read out on the cards).
// `fb` is the same button for a place that has no website but runs a Facebook page (the card then says "Facebook").
import type { Lang } from "./index";

export const WEBSITE: Record<Lang, { short: string; full: string; fb: string }> = {
  en: { short: "Website", full: "Visit website", fb: "Open on Facebook" },
  el: { short: "Ιστότοπος", full: "Μετάβαση στον ιστότοπο", fb: "Άνοιγμα στο Facebook" },
  ru: { short: "Сайт", full: "Перейти на сайт", fb: "Открыть в Facebook" },
  he: { short: "אתר", full: "מעבר לאתר", fb: "פתיחה ב־Facebook" },
  pl: { short: "Strona", full: "Przejdź na stronę", fb: "Otwórz na Facebooku" },
  de: { short: "Website", full: "Zur Website", fb: "Auf Facebook öffnen" },
  sv: { short: "Webbplats", full: "Till webbplatsen", fb: "Öppna på Facebook" },
  ro: { short: "Site", full: "Vizitează site-ul", fb: "Deschide pe Facebook" },
  fr: { short: "Site", full: "Voir le site", fb: "Ouvrir sur Facebook" },
  hu: { short: "Weboldal", full: "Ugrás a weboldalra", fb: "Megnyitás a Facebookon" },
};
