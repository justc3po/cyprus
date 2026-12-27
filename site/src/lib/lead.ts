/** Splits a long area intro: whole sentences that fit the header band (about 300 characters, at least one), and the rest, shown under the list. */
export function splitLead(text: string, lang: string, max = 300): [head: string, rest: string] {
  if (text.length <= max + 80) return [text, ""];
  const parts = [...new Intl.Segmenter(lang, { granularity: "sentence" }).segment(text)].map((s) => s.segment);
  let n = 1, len = parts[0].length;
  while (n < parts.length && len + parts[n].length <= max) len += parts[n++].length;
  return [parts.slice(0, n).join("").trim(), parts.slice(n).join("").trim()];
}
