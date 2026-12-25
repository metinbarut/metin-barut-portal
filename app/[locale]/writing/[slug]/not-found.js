"use client";

import Link from "next/link";
import { useParams } from "next/navigation";
import { t, locales } from "../../../../lib/i18n";
import SiteHeader from "../../../../components/SiteHeader";
import SiteFooter from "../../../../components/SiteFooter";

/** Client Component because not-found files receive no params; the locale comes from the URL. */
export default function ArticleNotFound() {
  const { locale } = useParams();
  const c = t(locale);

  return (
    <main>
      <SiteHeader locale={locale} locales={locales} copy={c} />
      <section className="article-page"><div className="shell"><div className="kicker">404 / Article</div><h1>Article not found</h1><p className="muted">The article may have been unpublished or moved.</p><Link className="btn btn-primary" href={`/${locale}/writing`}>← {c.writing}</Link></div></section>
      <SiteFooter locale={locale} />
    </main>
  );
}
