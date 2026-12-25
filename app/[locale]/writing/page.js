import Link from "next/link";
import SiteHeader from "../../../components/SiteHeader";
import SiteFooter from "../../../components/SiteFooter";
import { sanityFetch } from "../../../lib/sanity";
import { ALL_POSTS_QUERY } from "../../../lib/queries";
import { getSite } from "../../../lib/content";
import { alternatesFor } from "../../../lib/seo";

export const revalidate = 60;

export async function generateMetadata({ params }) {
  const { locale } = await params;
  const { texts } = await getSite(locale);
  return { title: texts.writing, alternates: alternatesFor(locale, "/writing") };
}

export default async function Writing({ params }) {
  const { locale } = await params;
  const [{ texts, profile }, posts] = await Promise.all([
    getSite(locale),
    sanityFetch(ALL_POSTS_QUERY, { locale }),
  ]);

  return (
    <main>
      <SiteHeader locale={locale} />
      <section className="writing-page">
        <div className="shell">
          <Link className="kicker" href={`/${locale}`}>← {profile.name}</Link>
          <h1>{texts.writing}</h1>
          {(posts || []).length ? (
            <div className="writing-grid">
              {posts.map((post) => (
                <article className="post-card" key={post._id}>
                  <div className="post-meta" lang={post.category ? "en" : undefined}>{post.category || texts.note} · {post.publishedAt?.slice(0, 10)}</div>
                  <div><h3 dir="auto">{post.title}</h3><p dir="auto">{post.excerpt}</p></div>
                  <Link className="mono" href={`/${locale}/writing/${post.slug}`}>{texts.read} →</Link>
                </article>
              ))}
            </div>
          ) : (
            <div className="post-card"><p>{texts.emptyPosts}</p></div>
          )}
        </div>
      </section>
      <SiteFooter locale={locale} />
    </main>
  );
}
