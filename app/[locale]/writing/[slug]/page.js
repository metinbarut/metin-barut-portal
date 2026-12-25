import Link from "next/link";
import { notFound } from "next/navigation";
import { PortableText } from "@portabletext/react";
import { POST_QUERY } from "../../../../lib/queries";
<<<<<<< HEAD
import { imageUrl, sanityFetch } from "../../../../lib/sanity";
import { getSite } from "../../../../lib/content";
=======
import { t, locales } from "../../../../lib/i18n";
import { alternatesFor } from "../../../../lib/seo";
>>>>>>> e0a06ed1de57b54e23e74b6754659e1030c3a1d8
import SiteHeader from "../../../../components/SiteHeader";
import SiteFooter from "../../../../components/SiteFooter";

export const revalidate = 60;

const components = {
  types: {
    image: ({ value }) =>
      // eslint-disable-next-line @next/next/no-img-element
      value?.asset ? <img src={imageUrl(value)} alt={value.alt || ""} loading="lazy" style={{ maxWidth: "100%", height: "auto" }} /> : null,
  },
};

export async function generateMetadata({ params }) {
  const { locale, slug } = await params;
  const post = await sanityFetch(POST_QUERY, { slug, locale }, { throwOnError: true });
  return post ? {
    title: post.title,
<<<<<<< HEAD
    description: post.excerpt || post.lead,
  } : { title: (await getSite(locale)).texts.notFoundTitle };
=======
    description: post.excerpt,
    alternates: alternatesFor(locale, `/writing/${slug}`),
  } : { title: "Article not found" };
>>>>>>> e0a06ed1de57b54e23e74b6754659e1030c3a1d8
}

export default async function Article({ params }) {
  const { locale, slug } = await params;
<<<<<<< HEAD
  const [{ texts }, post] = await Promise.all([
    getSite(locale),
    sanityFetch(POST_QUERY, { slug, locale }),
  ]);

  if (!post) {
    return (
      <main>
        <SiteHeader locale={locale} />
        <section className="article-page"><div className="shell"><div className="kicker">404</div><h1>{texts.notFoundTitle}</h1><p className="muted">{texts.notFoundText}</p><Link className="btn btn-primary" href={`/${locale}/writing`}>← {texts.writing}</Link></div></section>
        <SiteFooter locale={locale} />
      </main>
    );
  }
=======
  const c = t(locale);
  const post = await sanityFetch(POST_QUERY, { slug, locale }, { throwOnError: true });

  if (!post) notFound();
>>>>>>> e0a06ed1de57b54e23e74b6754659e1030c3a1d8

  return (
    <main>
      <SiteHeader locale={locale} />
      <article className="article-page">
        <div className="shell">
          <Link className="kicker" href={`/${locale}/writing`}>← {texts.writing}</Link>
          <div className="kicker" lang={post.category ? "en" : undefined} style={{ marginTop: 52 }}>{post.category || texts.note} · {post.publishedAt?.slice(0, 10)}</div>
          <h1 dir="auto">{post.title}</h1>
          {post.excerpt && <p className="excerpt" dir="auto">{post.excerpt}</p>}
          <div className="prose" dir="auto"><PortableText value={post.body || []} components={components} /></div>
        </div>
      </article>
      <SiteFooter locale={locale} />
    </main>
  );
}
