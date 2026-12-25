import { locales } from "../../lib/i18n";
import { getSite } from "../../lib/content";

export function generateStaticParams() {
  return locales.map((locale) => ({ locale }));
}

export async function generateMetadata({ params }) {
  const { locale } = await params;
  const { texts, profile } = await getSite(locale);
  return {
<<<<<<< HEAD
    title: { absolute: texts.seoTitle, template: `%s | ${profile.name}` },
    description: texts.seoDescription,
    openGraph: { type: "website", siteName: profile.name, title: texts.seoTitle, description: texts.seoDescription },
    alternates: {
      canonical: `https://metinbarut.com/${locale}`,
      languages: Object.fromEntries(locales.map((item) => [item, `https://metinbarut.com/${item}`])),
    },
=======
    title: `Metin Barut | ${names[locale] || names.en}`,
>>>>>>> e0a06ed1de57b54e23e74b6754659e1030c3a1d8
  };
}

export default async function LocaleLayout({ children, params }) {
  const { locale } = await params;
  return <div lang={locale} dir={locale === "ar" ? "rtl" : "ltr"}>{children}</div>;
}
