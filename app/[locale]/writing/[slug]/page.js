import Link from "next/link";
import { notFound } from "next/navigation";
import { PortableText } from "@portabletext/react";
import { POST_QUERY } from "../../../../lib/queries";
import { imageUrl, sanityFetch } from "../../../../lib/sanity";
import { getSite } from "../../../../lib/content";
import { alternatesFor } from "../../../../lib/seo";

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
    description: post.excerpt || post.lead,
    alternates: alternatesFor(locale, `/writing/${slug}`),
  } : { title: (await getSite(locale)).texts.notFoundTitle };
}

export default async function Article({ params }) {
  const { locale, slug } = await params;
  const [{ texts }, post] = await Promise.all([
    getSite(locale),
    sanityFetch(POST_QUERY, { slug, locale }, { throwOnError: true }),
  ]);

  if (!post) notFound();

  return (
    <article className="article-page">
      <div className="shell">
        <Link className="kicker" href={`/${locale}/writing`}>← {texts.writing}</Link>
        <div className="kicker" lang={post.category ? "en" : undefined} style={{ marginTop: 52 }}>{post.category || texts.note} · {post.publishedAt?.slice(0, 10)}</div>
        <h1 dir="auto">{post.title}</h1>
        {post.excerpt && <p className="excerpt" dir="auto">{post.excerpt}</p>}
        <div className="prose" dir="auto"><PortableText value={post.body || []} components={components} /></div>
      </div>
    </article>
  );
}
