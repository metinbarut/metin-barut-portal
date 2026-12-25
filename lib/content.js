import { cache } from "react";
import { copy, defaultLocale, profileCopy } from "./i18n";
import { sanityFetch } from "./sanity";
import { PROFILE_QUERY, SETTINGS_QUERY } from "./queries";

const profileDefaults = {
  name: "Metin Barut",
  email: "mbarut@gmail.com",
  linkedin: "https://www.linkedin.com/in/metin-barut-4b707a1/",
  github: "https://github.com/metinbarut",
  cvUrl: "/Metin_Barut_Resume_Nov_2026.pdf",
  coverLetterUrl: "/Metin_Barut_Cover_Letter_Nov.pdf",
};

const isEmpty = (value) => value == null || value === "" || (Array.isArray(value) && !value.length);

/** Interface texts and profile for a locale: Sanity values, with defaults for anything left empty. */
export const getSite = cache(async (locale) => {
  const [settings, profile] = await Promise.all([
    sanityFetch(SETTINGS_QUERY),
    sanityFetch(PROFILE_QUERY, { locale }),
  ]);
  const defaults = copy[locale] || copy[defaultLocale];
  const texts = Object.fromEntries(
    Object.keys(copy[defaultLocale]).map((key) => [key, settings?.[key]?.[locale] || defaults[key]]),
  );

  const { stats, ...localizedDefaults } = profileCopy[locale] || profileCopy[defaultLocale];
  const merged = {
    ...profileDefaults,
    ...localizedDefaults,
    stats: stats.map(([value, label]) => ({ value, label })),
  };
  for (const [key, value] of Object.entries(profile || {})) {
    if (!isEmpty(value)) merged[key] = value;
  }
  return { texts, profile: merged };
});
