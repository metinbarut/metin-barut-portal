import { locales } from "../../lib/i18n";

export function generateStaticParams() {
  return locales.map((locale) => ({ locale }));
}

export async function generateMetadata({ params }) {
  const { locale } = await params;
  const names = { tr: "Türkçe", en: "English", ar: "العربية", bg: "Български", ru: "Русский" };
  return {
    title: `Metin Barut | ${names[locale] || names.en}`,
    alternates: {
      canonical: `https://metinbarut.com/${locale}`,
      languages: Object.fromEntries(locales.map((item) => [item, `https://metinbarut.com/${item}`])),
    },
  };
}

export default async function LocaleLayout({ children, params }) {
  const { locale } = await params;
  return <div lang={locale} dir={locale === "ar" ? "rtl" : "ltr"}>{children}</div>;
}
