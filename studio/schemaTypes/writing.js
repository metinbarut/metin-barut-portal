import { languages } from "./locale";

const richText = {
  type: "array",
  of: [
    { type: "block" },
    { type: "image", options: { hotspot: true }, fields: [{ name: "alt", title: "Alternatif metin", type: "string" }] },
  ],
};
const excerpt = { name: "excerpt", title: "Kısa özet", type: "text", rows: 3 };

// title and body stay plain single-language fields because existing posts are stored that way.
export const post = {
  name: "post",
  title: "Yazı",
  type: "document",
  fields: [
    { name: "title", title: "Başlık (ana dil)", type: "string", validation: (Rule) => Rule.required() },
    { name: "slug", title: "Adres", type: "slug", options: { source: "title", maxLength: 96 }, validation: (Rule) => Rule.required() },
    { name: "publishedAt", title: "Yayın tarihi (boşsa listede görünmez)", type: "datetime" },
    { name: "categories", title: "Kategoriler", type: "array", of: [{ type: "reference", to: [{ type: "category" }] }] },
    { name: "author", title: "Yazar", type: "reference", to: [{ type: "author" }] },
    { ...excerpt, description: "Boşsa yazının ilk paragrafı kullanılır." },
    { name: "body", title: "Metin (ana dil)", ...richText },
    {
      name: "translations",
      title: "Çeviriler",
      description: "Boş kalan dillerde ana dildeki yazı görünür.",
      type: "object",
      fields: languages.map(({ id, title }) => ({
        name: id,
        title,
        type: "object",
        options: { collapsible: true, collapsed: true },
        fields: [{ name: "title", title: "Başlık", type: "string" }, excerpt, { name: "body", title: "Metin", ...richText }],
      })),
    },
  ],
  orderings: [{ title: "Yayın tarihi", name: "published", by: [{ field: "publishedAt", direction: "desc" }] }],
  preview: { select: { title: "title", subtitle: "publishedAt" } },
};

export const category = {
  name: "category",
  title: "Yazı kategorisi",
  type: "document",
  fields: [
    { name: "title", title: "Başlık", type: "string", validation: (Rule) => Rule.required() },
    { name: "description", title: "Açıklama", type: "text", rows: 3 },
  ],
};

export const author = {
  name: "author",
  title: "Yazar",
  type: "document",
  fields: [
    { name: "name", title: "Ad", type: "string", validation: (Rule) => Rule.required() },
    { name: "slug", title: "Adres", type: "slug", options: { source: "name" } },
    { name: "image", title: "Fotoğraf", type: "image", options: { hotspot: true } },
    { name: "bio", title: "Biyografi", type: "array", of: [{ type: "block" }] },
  ],
  preview: { select: { title: "name", media: "image" } },
};
