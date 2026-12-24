import Link from "next/link";
import LanguageSwitcher from "./LanguageSwitcher";

export default function SiteHeader({ locale, locales, copy }) {
  const researchLabel = {
    tr: "Araştırma",
    ar: "الأبحاث",
    bg: "Изследвания",
    ru: "Исследования",
  }[locale] || "Research";
  const nav = [
    [copy.nav.about, "about"],
    [copy.nav.work, "work"],
    [copy.nav.writing, "writing"],
    [researchLabel, "research"],
    [copy.nav.experience, "experience"],
  ];

  return (
    <header className="site-header">
      <div className="shell header-inner">
        <Link href={`/${locale}`} className="brand" aria-label="Metin Barut home">
          <span>MB</span><i aria-hidden="true" />
        </Link>
        <nav className="main-nav" aria-label="Primary navigation">
          {nav.map(([label, id]) => (
            <a key={id} href={`/${locale}#${id}`}>{label}</a>
          ))}
        </nav>
        <details className="mobile-menu">
          <summary aria-label="Open navigation">Menu <span aria-hidden="true">+</span></summary>
          <nav className="mobile-menu-links" aria-label="Mobile navigation">
            {nav.map(([label, id]) => (
              <a key={id} href={`/${locale}#${id}`}>{label}</a>
            ))}
            <a href={`/${locale}#contact`}>{copy.nav.contact}</a>
          </nav>
        </details>
        <div className="header-actions">
          <a className="header-contact" href={`/${locale}#contact`}>{copy.nav.contact}</a>
          <LanguageSwitcher locale={locale} locales={locales} />
        </div>
      </div>
    </header>
  );
}
