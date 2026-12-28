// The few labels list cards need besides the sections' own words (components/MiniCard.astro).
import type { Lang } from "../lib/climate";
type S = string;
export interface CardWords { /** over the description */ about: S; /** what the place has: pools, a spa, a sea view */ there: S; season: S; /** price of the entrance */ entry: S; height: S; /** stars of a hotel */ category: S; /** rules worth knowing before going: adults only, from age 16 */ note: S; /** a few dishes to try */ order: S; /** what people come to do there */ todo: S; /** the plate of a little-known place worth the trip (data/gems.ts) */ gem: S }
export const CW: Record<Lang, CardWords> = {
  en: { about: "About", there: "What is there", season: "Season", entry: "Entry", height: "Altitude", category: "Category", note: "Good to know", order: "What to order", todo: "What to do", gem: "Hidden gem" },
  ru: { about: "О месте", there: "Что есть", season: "Сезон", entry: "Вход", height: "Высота", category: "Категория", note: "Важно знать", order: "Что заказать", todo: "Чем заняться", gem: "Скрытая жемчужина" },
  el: { about: "Το μέρος", there: "Τι υπάρχει", season: "Σεζόν", entry: "Είσοδος", height: "Υψόμετρο", category: "Κατηγορία", note: "Καλό να ξέρετε", order: "Τι να παραγγείλετε", todo: "Τι να κάνετε", gem: "Κρυμμένο διαμάντι" },
  he: { about: "על המקום", there: "מה יש", season: "עונה", entry: "כניסה", height: "גובה", category: "דירוג", note: "כדאי לדעת", order: "מה להזמין", todo: "מה לעשות", gem: "פנינה נסתרת" },
  pl: { about: "O miejscu", there: "Co jest na miejscu", season: "Sezon", entry: "Wstęp", height: "Wysokość", category: "Kategoria", note: "Warto wiedzieć", order: "Co zamówić", todo: "Co robić", gem: "Ukryta perełka" },
  de: { about: "Über den Ort", there: "Was es gibt", season: "Saison", entry: "Eintritt", height: "Höhe", category: "Kategorie", note: "Gut zu wissen", order: "Was bestellen", todo: "Was tun", gem: "Geheimtipp" },
  sv: { about: "Om stället", there: "Vad som finns", season: "Säsong", entry: "Entré", height: "Höjd", category: "Klass", note: "Bra att veta", order: "Att beställa", todo: "Att göra", gem: "Dold pärla" },
  ro: { about: "Despre loc", there: "Ce găsiți", season: "Sezon", entry: "Intrare", height: "Altitudine", category: "Categorie", note: "Bine de știut", order: "Ce să comandați", todo: "Ce să faceți", gem: "Perlă ascunsă" },
  fr: { about: "Le lieu", there: "Sur place", season: "Saison", entry: "Entrée", height: "Altitude", category: "Catégorie", note: "Bon à savoir", order: "À commander", todo: "À faire", gem: "Pépite cachée" },
  hu: { about: "A helyről", there: "Mi van ott", season: "Szezon", entry: "Belépő", height: "Magasság", category: "Kategória", note: "Jó tudni", order: "Mit érdemes rendelni", todo: "Mit érdemes csinálni", gem: "Rejtett gyöngyszem" },
};
