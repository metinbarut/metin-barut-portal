import Link from "next/link";
import { PortableText } from "@portabletext/react";
import { sanityFetch } from "../../../../lib/sanity";
import { POST_QUERY } from "../../../../lib/queries";
import { t, locales } from "../../../../lib/i18n";
import SiteHeader from "../../../../components/SiteHeader";
import SiteFooter from "../../../../components/SiteFooter";

export const revalidate = 60;

export async function generateMetadata({ params }) {
  const { locale, slug } = await params;
  const post = await sanityFetch(POST_QUERY, { slug, locale });
  return post ? {
    title: post.title,
    description: post.excerpt,
  } : { title: "Article not found" };
}

export default async function Article({ params }) {
  const { locale, slug } = await params;
  const c = t(locale);
  const post = await sanityFetch(POST_QUERY, { slug, locale });

  if (!post) {
    return (
      <main>
        <SiteHeader locale={locale} locales={locales} copy={c} />
        <section className="article-page"><div className="shell"><div className="kicker">404 / Article</div><h1>Article not found</h1><p className="muted">The article may have been unpublished or moved.</p><Link className="btn btn-primary" href={`/${locale}/writing`}>← {c.writing}</Link></div></section>
        <SiteFooter locale={locale} />
      </main>
    );
  }

  return (
    <main>
      <SiteHeader locale={locale} locales={locales} copy={c} />
      <article className="article-page">
        <div className="shell">
          <Link className="kicker" href={`/${locale}/writing`}>← {c.writing}</Link>
          <div className="kicker" style={{ marginTop: 52 }}>{post.category || "Article"} · {post.publishedAt?.slice(0, 10)}</div>
          <h1>{post.title}</h1>
          <p className="excerpt">{post.excerpt}</p>
          <div className="prose"><PortableText value={post.body || []} /></div>
        </div>
      </article>
      <SiteFooter locale={locale} />
    </main>
  );
}
