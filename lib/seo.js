import { locales } from "./i18n";

const SITE_URL = "https://metinbarut.com";

/** Canonical and hreflang addresses for one page; `path` is the part after the locale, e.g. "/writing". */
export const alternatesFor = (locale, path = "") => ({
  canonical: `${SITE_URL}/${locale}${path}`,
  languages: Object.fromEntries(locales.map((item) => [item, `${SITE_URL}/${item}${path}`])),
});
