const byRank = [{ title: "Sıra", name: "rank", by: [{ field: "orderRank", direction: "asc" }] }];
const orderRank = { name: "orderRank", title: "Sıra (küçük olan önce)", type: "number" };

export const project = {
  name: "project",
  title: "Proje",
  type: "document",
  fields: [
    { name: "title", title: "Başlık", type: "localeString" },
    { name: "summary", title: "Özet", type: "localeText" },
    { name: "category", title: "Kategori", type: "string", options: { list: ["Edge AI", "Hybrid Edge-Cloud", "Product", "Distributed systems", "Research", "Engineering"] } },
    { name: "tags", title: "Etiketler", type: "array", of: [{ type: "string" }], options: { layout: "tags" } },
    { name: "repoUrl", title: "Kaynak kod adresi", type: "url" },
    { name: "demoUrl", title: "Demo adresi", type: "url" },
    { name: "featured", title: "Ana sayfada göster", type: "boolean", initialValue: true },
    orderRank,
  ],
  orderings: byRank,
  preview: { select: { title: "title.tr", fallback: "title.en", subtitle: "category" }, prepare: ({ title, fallback, subtitle }) => ({ title: title || fallback, subtitle }) },
};

export const experience = {
  name: "experience",
  title: "Deneyim",
  type: "document",
  fields: [
    { name: "company", title: "Şirket", type: "string", validation: (Rule) => Rule.required() },
    { name: "role", title: "Görev", type: "localeString" },
    { name: "startDate", title: "Başlangıç", type: "date", options: { dateFormat: "YYYY-MM" } },
    { name: "endDate", title: "Bitiş (sürüyorsa boş bırak)", type: "date", options: { dateFormat: "YYYY-MM" } },
    { name: "summary", title: "Özet", type: "localeText" },
    orderRank,
  ],
  orderings: byRank,
  preview: { select: { title: "company", subtitle: "role.en" } },
};

export const publication = {
  name: "publication",
  title: "Araştırma makalesi",
  type: "document",
  fields: [
    { name: "title", title: "Başlık", type: "localeString" },
    { name: "summary", title: "Özet", type: "localeText" },
    { name: "authors", title: "Yazarlar", type: "array", of: [{ type: "string" }] },
    { name: "venue", title: "Yayın yeri", type: "string" },
    { name: "publishedAt", title: "Yayın tarihi", type: "date" },
    { name: "doi", title: "DOI veya yayın adresi", type: "url" },
  ],
  preview: { select: { title: "title.en", subtitle: "venue" } },
};

export const patent = {
  name: "patent",
  title: "Patent",
  type: "document",
  fields: [
    { name: "title", title: "Başlık", type: "localeString" },
    { name: "summary", title: "Özet", type: "localeText" },
    { name: "number", title: "Numara", type: "string" },
    { name: "status", title: "Durum", type: "string", options: { list: ["Filed", "Granted", "Published", "Pending", "Unknown"] } },
    { name: "date", title: "Tarih", type: "date" },
    { name: "externalUrl", title: "Bağlantı", type: "url" },
  ],
  preview: { select: { title: "title.en", subtitle: "number" } },
};
