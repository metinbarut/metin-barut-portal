import { locales } from "./i18n";

export const SITE_URL = "https://www.metinbarut.com";

/** Canonical and hreflang addresses for one page; `path` is the part after the locale, e.g. "/writing". */
export const alternatesFor = (locale, path = "") => ({
  canonical: `${SITE_URL}/${locale}${path}`,
  languages: Object.fromEntries(locales.map((item) => [item, `${SITE_URL}/${item}${path}`])),
});

/** Structured data that tells search engines who the site is about; `<` is escaped because it goes inside a <script>. */
export const profileJsonLd = (locale, texts, profile) => JSON.stringify({
  "@context": "https://schema.org",
  "@type": "ProfilePage",
  url: `${SITE_URL}/${locale}`,
  inLanguage: locale,
  mainEntity: {
    "@type": "Person",
    "@id": `${SITE_URL}/#person`,
    name: profile.name,
    url: SITE_URL,
    jobTitle: "Technology, Product & AI Platform Leader",
    description: texts.seoDescription,
    sameAs: [profile.linkedin, profile.github],
    knowsAbout: [...new Set(["Edge AI", "Hybrid Edge Cloud", ...profile.focusAreas])],
  },
}).replace(/</g, "\\u003c");
