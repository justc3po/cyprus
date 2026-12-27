// Titles wrap between words only, never inside one. For that a title must not be set larger than its longest word allows:
// the page tells CSS how wide that word is (--w, in em) and the style sheet caps the font size at "room / --w".
import type { Lang } from "./climate";

/** Widths of the capitals of the title font (Fira Sans Condensed 800, Hebrew in Heebo), in hundredths of an em, measured in a browser. */
const WIDTHS: [number, string][] = [
  [23, "'.,:!"], [24, "’"], [27, "IÌÍÎÏΙΪ"], [29, "J"], [30, "()"], [33, "ון"],
  [35, "י"], [40, "ז"], [41, "נ"], [43, "17"], [44, "F"], [45, "?Σג"],
  [46, "ГΓ"], [47, "2ELÈÉÊËĘЕЁΕ"], [48, "3Ξ"], [49, "ЭΊ"], [50, "5TZŹŻȚŽЗТΖΤר"], [52, "4Ł"],
  [53, "69CSVÇĆŚȘŠСך"], [54, "8XУХΧ"], [55, "0APÀÁÂÃÄÅĄĂАБРЬΑΛΡבל"], [56, "BYÝВЯΒΔΥΫכ"], [57, "RЧ"], [58, "Кד"],
  [59, "GNUÑÙÚÛÜŃŰДИЙЛΝץ"], [60, "DHKНПΗΚΠצ"], [62, "Ω"], [63, "OQÒÓÔÕÖØŐОЦΘΟהף"], [64, "חטע"], [65, "סת"],
  [66, "Ъםק"], [67, "ΨΆמפ"], [68, "א"], [69, "Έ"], [70, "&"], [72, "MМΜ"],
  [77, "Φ"], [78, "WÆФ"], [79, "Ы"], [80, "ΌΏ"], [82, "ŒШΉΎ"], [85, "ЖЩ"],
  [86, "Ю"], [88, "ש"],
];
const W = new Map(WIDTHS.flatMap(([w, chars]) => [...chars].map((c) => [c, w] as const)));

/** Width in em of the longest unbreakable piece of a title set in capitals. */
export const longestWord = (title: string, lang: Lang) =>
  Math.max(1, ...title.toLocaleUpperCase(lang).split(/[\s\-–—/]+/).map((word) => [...word].reduce((sum, c) => sum + (W.get(c) ?? 66), 0) / 100));

/** Inline style for a title whose CSS caps the font size with --w. A little is added for rounding and the hyphen. */
export const fit = (title: string, lang: Lang) => `--w:${(longestWord(title, lang) * 1.03 + 0.1).toFixed(2)}`;
