import { Analytics } from "@vercel/analytics/next";
import { DM_Mono, Manrope, Newsreader } from "next/font/google";
import { locales } from "../../lib/i18n";
import { getSite } from "../../lib/content";
import { SITE_URL } from "../../lib/seo";
import "../globals.css";

const sans = Manrope({ subsets: ["latin"], variable: "--font-sans" });
const serif = Newsreader({ subsets: ["latin"], axes: ["opsz"], variable: "--font-serif" });
const mono = DM_Mono({ subsets: ["latin"], weight: ["400", "500"], variable: "--font-mono" });

export function generateStaticParams() {
  return locales.map((locale) => ({ locale }));
}

export async function generateMetadata({ params }) {
  const { locale } = await params;
  const { texts, profile } = await getSite(locale);
  return {
    metadataBase: new URL(SITE_URL),
    title: { absolute: texts.seoTitle, template: `%s | ${profile.name}` },
    description: texts.seoDescription,
    // No title or description here: Next.js then fills them from each page's own.
    openGraph: { type: "website", siteName: profile.name },
    twitter: { card: "summary_large_image" },
  };
}

/** The root layout lives under [locale] so that <html> carries the page's own language. */
export default async function RootLayout({ children, params }) {
  const { locale } = await params;
  return (
    <html lang={locale} dir={locale === "ar" ? "rtl" : "ltr"} className={`${sans.variable} ${serif.variable} ${mono.variable}`}>
      <body>
        {children}
        <Analytics />
      </body>
    </html>
  );
}
