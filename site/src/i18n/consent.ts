// The cookie notice for Google Analytics (components/Consent.astro): the question, its two answers and the footer link
// that opens it again. The privacy page quotes the "yes" and "open" labels, so keep them the same there.
import type { Lang } from "./index";

export interface ConsentDict { text: string; yes: string; no: string; open: string }

export const CONSENT: Record<Lang, ConsentDict> = {
  en: {
    text: "May we use Google Analytics cookies? They show us how people find the site and what they read. If you decline, the site works just the same.",
    yes: "Accept", no: "Decline", open: "Cookie settings",
  },
  el: {
    text: "Μπορούμε να χρησιμοποιήσουμε cookies του Google Analytics; Μας δείχνουν πώς βρίσκουν οι επισκέπτες τον ιστότοπο και τι διαβάζουν. Αν αρνηθείτε, ο ιστότοπος λειτουργεί ακριβώς το ίδιο.",
    yes: "Αποδοχή", no: "Απόρριψη", open: "Ρυθμίσεις cookies",
  },
  ru: {
    text: "Можно включить cookie Google Analytics? Они показывают нам, откуда люди приходят на сайт и что читают. Если откажетесь, сайт будет работать так же.",
    yes: "Принять", no: "Отказаться", open: "Настройки cookie",
  },
  he: {
    text: "אפשר להשתמש בעוגיות של Google Analytics? הן מראות לנו איך מגיעים לאתר ומה קוראים בו. אם תסרבו, האתר יעבוד בדיוק אותו דבר.",
    yes: "אישור", no: "סירוב", open: "הגדרות עוגיות",
  },
  pl: {
    text: "Czy możemy użyć plików cookie Google Analytics? Pokazują nam, jak odwiedzający trafiają do serwisu i co czytają. Jeśli odmówisz, serwis będzie działać tak samo.",
    yes: "Akceptuję", no: "Odrzucam", open: "Ustawienia cookie",
  },
  de: {
    text: "Dürfen wir Cookies von Google Analytics verwenden? Sie zeigen uns, wie Besucher auf die Website kommen und was sie lesen. Auch nach einer Ablehnung funktioniert die Website genauso.",
    yes: "Akzeptieren", no: "Ablehnen", open: "Cookie-Einstellungen",
  },
  sv: {
    text: "Får vi använda kakor från Google Analytics? De visar oss hur besökare hittar till webbplatsen och vad de läser. Webbplatsen fungerar likadant om du säger nej.",
    yes: "Godkänn", no: "Neka", open: "Inställningar för kakor",
  },
  ro: {
    text: "Putem folosi cookie-uri Google Analytics? Ne arată cum ajung vizitatorii pe site și ce citesc. Dacă refuzi, site-ul funcționează la fel.",
    yes: "Accept", no: "Refuz", open: "Setări cookie-uri",
  },
  fr: {
    text: "Pouvons-nous utiliser les cookies de Google Analytics ? Ils nous montrent comment les visiteurs trouvent le site et ce qu'ils y lisent. Si vous refusez, le site fonctionne de la même façon.",
    yes: "Accepter", no: "Refuser", open: "Gestion des cookies",
  },
  hu: {
    text: "Használhatjuk a Google Analytics sütijeit? Megmutatják, hogyan találnak ide a látogatók, és mit olvasnak. Ha elutasítja, az oldal ugyanúgy működik.",
    yes: "Elfogadom", no: "Elutasítom", open: "Sütibeállítások",
  },
};
