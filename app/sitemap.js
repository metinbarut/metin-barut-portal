import { sanityFetch } from "../lib/sanity";

export default async function sitemap() {
  const locales = ["tr", "en", "ar", "bg", "ru"];
  const posts = await sanityFetch(`*[_type == "post" && defined(publishedAt) && defined(slug.current)]{ "slug": slug.current, publishedAt }`) || [];
  const entries = locales.flatMap((locale) => [
    { url: `https://metinbarut.com/${locale}`, lastModified: new Date() },
    { url: `https://metinbarut.com/${locale}/writing`, lastModified: new Date() },
  ]);
  for (const locale of locales) {
    for (const post of posts) entries.push({ url: `https://metinbarut.com/${locale}/writing/${post.slug}`, lastModified: post.publishedAt ? new Date(post.publishedAt) : new Date() });
  }
  return entries;
}