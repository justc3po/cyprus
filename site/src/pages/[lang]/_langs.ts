// Static paths for every language except English (English lives at the site root, without a prefix).
import { LANGS, type Lang } from "../../i18n";
export const otherLangs = () => LANGS.filter((l) => l.code !== "en").map((l) => ({ params: { lang: l.code as Lang } }));
