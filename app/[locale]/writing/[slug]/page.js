import Link from "next/link";
import { notFound } from "next/navigation";
import { PortableText } from "@portabletext/react";
import { sanityFetch } from "../../../../lib/sanity";
import { POST_QUERY } from "../../../../lib/queries";
import { t, locales } from "../../../../lib/i18n";
import { alternatesFor } from "../../../../lib/seo";
import SiteHeader from "../../../../components/SiteHeader";
import SiteFooter from "../../../../components/SiteFooter";

export const revalidate = 60;

export async function generateMetadata({ params }) {
  const { locale, slug } = await params;
  const post = await sanityFetch(POST_QUERY, { slug, locale }, { throwOnError: true });
  return post ? {
    title: post.title,
    description: post.excerpt,
    alternates: alternatesFor(locale, `/writing/${slug}`),
  } : { title: "Article not found" };
}

export default async function Article({ params }) {
  const { locale, slug } = await params;
  const c = t(locale);
  const post = await sanityFetch(POST_QUERY, { slug, locale }, { throwOnError: true });

  if (!post) notFound();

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
