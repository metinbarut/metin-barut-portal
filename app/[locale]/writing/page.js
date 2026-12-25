import Link from "next/link";
import SiteHeader from "../../../components/SiteHeader";
import SiteFooter from "../../../components/SiteFooter";
import { sanityFetch } from "../../../lib/sanity";
<<<<<<< HEAD
import { ALL_POSTS_QUERY } from "../../../lib/queries";
import { getSite } from "../../../lib/content";
=======
import { t, locales } from "../../../lib/i18n";
import { alternatesFor } from "../../../lib/seo";
>>>>>>> e0a06ed1de57b54e23e74b6754659e1030c3a1d8

export const revalidate = 60;

export async function generateMetadata({ params }) {
  const { locale } = await params;
<<<<<<< HEAD
  return { title: (await getSite(locale)).texts.writing };
=======
  return { alternates: alternatesFor(locale, "/writing") };
>>>>>>> e0a06ed1de57b54e23e74b6754659e1030c3a1d8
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
