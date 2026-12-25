import Link from "next/link";
import SiteHeader from "../../../components/SiteHeader";
import SiteFooter from "../../../components/SiteFooter";
import { sanityFetch } from "../../../lib/sanity";
import { t, locales } from "../../../lib/i18n";
import { alternatesFor } from "../../../lib/seo";

export const revalidate = 60;

export async function generateMetadata({ params }) {
  const { locale } = await params;
  return { alternates: alternatesFor(locale, "/writing") };
}

export default async function Writing({ params }) {
  const { locale } = await params;
  const c = t(locale);
  const posts = await sanityFetch(`*[_type == "post" && defined(publishedAt)] | order(publishedAt desc){_id,"title":coalesce(title[$locale],title.en),"slug":slug.current,"excerpt":coalesce(excerpt[$locale],excerpt.en),publishedAt,category,tags}`, { locale });

  return (
    <main>
      <SiteHeader locale={locale} locales={locales} copy={c} />
      <section className="writing-page">
        <div className="shell">
          <Link className="kicker" href={`/${locale}`}>← Metin Barut</Link>
          <h1>{c.writing}</h1>
          {(posts || []).length ? (
            <div className="writing-grid">
              {posts.map((post) => (
                <article className="post-card" key={post._id}>
                  <div className="post-meta">{post.category || "Notes"} · {post.publishedAt?.slice(0, 10)}</div>
                  <div><h3>{post.title}</h3><p>{post.excerpt}</p></div>
                  <Link className="mono" href={`/${locale}/writing/${post.slug}`}>{c.read} →</Link>
                </article>
              ))}
            </div>
          ) : (
            <div className="post-card"><p>{c.fallback} Create posts in Sanity Studio.</p></div>
          )}
        </div>
      </section>
      <SiteFooter locale={locale} />
    </main>
  );
}
