"use client";

import { useRouter } from "next/navigation";

/** Client-side language selector; event handlers must live in a Client Component. */
export default function LanguageSwitcher({ locale, locales }) {
  const router = useRouter();

  function handleChange(event) {
    const nextLocale = event.target.value;
    if (nextLocale && nextLocale !== locale) {
      router.push(`/${nextLocale}`);
    }
  }

  return (
    <select
      aria-label="Language"
      value={locale}
      onChange={handleChange}
      style={{
        background: "#111a23",
        color: "white",
        border: "1px solid #334",
        borderRadius: 8,
        padding: "6px 8px",
      }}
    >
      {locales.map((language) => (
        <option key={language} value={language}>
          {language.toUpperCase()}
        </option>
      ))}
    </select>
  );
}
