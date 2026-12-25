import SiteHeader from "../../../../components/SiteHeader";
import SiteFooter from "../../../../components/SiteFooter";
import { SiteTextsProvider } from "../../../../components/SiteTexts";
import { getSite } from "../../../../lib/content";

/** The header and footer live here so that not-found.js, which gets no params, is wrapped by them too. */
export default async function ArticleLayout({ children, params }) {
  const { locale } = await params;
  const { texts } = await getSite(locale);

  return (
    <main>
      <SiteHeader locale={locale} />
      <SiteTextsProvider texts={{ notFoundTitle: texts.notFoundTitle, notFoundText: texts.notFoundText, writing: texts.writing }}>
        {children}
      </SiteTextsProvider>
      <SiteFooter locale={locale} />
    </main>
  );
}
