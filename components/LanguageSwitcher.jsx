"use client";

import { usePathname, useRouter } from "next/navigation";

/** Client-side language selector; event handlers must live in a Client Component. */
export default function LanguageSwitcher({ locale, locales }) {
  const router = useRouter();
  const pathname = usePathname();

  function handleChange(event) {
    const nextLocale = event.target.value;
    if (nextLocale && nextLocale !== locale) {
      // Keep the rest of the address so the reader stays on the same page.
      const rest = pathname.split("/").slice(2).join("/");
      const { search, hash } = window.location;
      router.push(`/${nextLocale}${rest ? `/${rest}` : ""}${search}${hash}`);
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
