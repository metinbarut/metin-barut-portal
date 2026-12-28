import { sanityFetch } from "../lib/sanity";
import { SITE_URL } from "../lib/seo";

export default async function sitemap() {
  const locales = ["tr", "en", "ar", "bg", "ru"];
  const posts = await sanityFetch(`*[_type == "post" && defined(publishedAt) && defined(slug.current)]{ "slug": slug.current, publishedAt }`) || [];
  const entries = locales.flatMap((locale) => [
    { url: `${SITE_URL}/${locale}`, lastModified: new Date() },
    { url: `${SITE_URL}/${locale}/writing`, lastModified: new Date() },
  ]);
  for (const locale of locales) {
    for (const post of posts) entries.push({ url: `${SITE_URL}/${locale}/writing/${post.slug}`, lastModified: post.publishedAt ? new Date(post.publishedAt) : new Date() });
  }
  return entries;
}