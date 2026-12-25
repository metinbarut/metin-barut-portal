import Link from "next/link";
import LanguageSwitcher from "./LanguageSwitcher";
import { locales } from "../lib/i18n";
import { getSite } from "../lib/content";

export default async function SiteHeader({ locale }) {
  const { texts, profile } = await getSite(locale);
  const nav = [
    [texts.navAbout, "about"],
    [texts.navWork, "work"],
    [texts.navResearch, "research"],
    [texts.navWriting, "writing"],
    [texts.navExperience, "experience"],
  ];

  return (
    <header className="site-header">
      <div className="shell header-inner">
        <Link href={`/${locale}`} className="brand" aria-label={profile.name}>
          <span>MB</span><i aria-hidden="true" />
        </Link>
        <nav className="main-nav" aria-label={texts.menu}>
          {nav.map(([label, id]) => (
            <a key={id} href={`/${locale}#${id}`}>{label}</a>
          ))}
        </nav>
        <details className="mobile-menu">
          <summary>{texts.menu} <span aria-hidden="true">+</span></summary>
          <nav className="mobile-menu-links" aria-label={texts.menu}>
            {nav.map(([label, id]) => (
              <a key={id} href={`/${locale}#${id}`}>{label}</a>
            ))}
            <a href={`/${locale}#contact`}>{texts.navContact}</a>
          </nav>
        </details>
        <div className="header-actions">
          <a className="header-contact" href={`/${locale}#contact`}>{texts.navContact}</a>
          <LanguageSwitcher locale={locale} locales={locales} />
        </div>
      </div>
    </header>
  );
}
