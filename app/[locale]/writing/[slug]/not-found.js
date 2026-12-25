"use client";

import Link from "next/link";
import { useParams } from "next/navigation";
import { useSiteTexts } from "../../../../components/SiteTexts";

/** Client Component because not-found files receive no params; the locale comes from the URL. */
export default function ArticleNotFound() {
  const { locale } = useParams();
  const texts = useSiteTexts();

  return (
    <section className="article-page"><div className="shell"><div className="kicker">404</div><h1>{texts.notFoundTitle}</h1><p className="muted">{texts.notFoundText}</p><Link className="btn btn-primary" href={`/${locale}/writing`}>← {texts.writing}</Link></div></section>
  );
}
