const localized = (field) => `coalesce(${field}[$locale], ${field}.en)`;

export const SETTINGS_QUERY = `*[_id == "siteSettings"][0]`;
export const PROFILE_QUERY = `*[_id == "metin-profile"][0]{
  name, email, linkedin, github,
  "location": ${localized("location")},
  "headline": ${localized("headline")},
  "bio": ${localized("bio")},
  "focusAreas": focusAreas[]{"text": coalesce(@[$locale], en)}.text,
  "stats": stats[]{"value": ${localized("value")}, "label": ${localized("label")}},
  "cvUrl": cv.asset->url,
  "coverLetterUrl": coverLetter.asset->url
}`;
export const PROJECTS_QUERY = `*[_type == "project" && featured == true] | order(orderRank asc, _createdAt desc){_id, "title": ${localized("title")}, "summary": ${localized("summary")}, category, tags, repoUrl, demoUrl}`;
export const EXPERIENCES_QUERY = `*[_type == "experience"] | order(orderRank asc, startDate desc){_id, company, "role": ${localized("role")}, startDate, endDate, "summary": ${localized("summary")}}`;
export const PUBLICATIONS_QUERY = `*[_type == "publication"] | order(publishedAt desc){_id, "title": ${localized("title")}, "summary": ${localized("summary")}, authors, venue, publishedAt, doi}`;
export const PATENTS_QUERY = `*[_type == "patent"] | order(date desc){_id, "title": ${localized("title")}, "summary": ${localized("summary")}, number, status, date, externalUrl}`;

// A post is stored in one main language, with optional per-locale overrides in `translations`.
const POST_FIELDS = `
  _id,
  "title": coalesce(translations[$locale].title, title),
  "slug": slug.current,
  publishedAt,
  "category": categories[0]->title`;
const POST_BODY = `coalesce(translations[$locale].body, body)`;
const POST_EXCERPT = `coalesce(translations[$locale].excerpt, excerpt)`;
const POST_LEAD = `pt::text(${POST_BODY}[style == "normal"][0])`;
const POST_LIST = `*[_type == "post" && defined(publishedAt) && defined(slug.current)] | order(publishedAt desc)`;
const POST_CARD = `{${POST_FIELDS}, "excerpt": coalesce(${POST_EXCERPT}, ${POST_LEAD})}`;
export const POSTS_QUERY = `${POST_LIST}[0...3]${POST_CARD}`;
export const ALL_POSTS_QUERY = `${POST_LIST}${POST_CARD}`;
export const POST_QUERY = `*[_type == "post" && slug.current == $slug][0]{${POST_FIELDS}, "excerpt": ${POST_EXCERPT}, "lead": ${POST_LEAD}, "body": ${POST_BODY}}`;
