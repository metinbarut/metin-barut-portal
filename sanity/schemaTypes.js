const localeString = (name, title) => ({
  name,
  title,
  type: "object",
  fields: ["tr", "en", "ar", "bg", "ru"].map((locale) => ({
    name: locale,
    title: locale.toUpperCase(),
    type: "string",
  })),
});

const localeText = (name, title) => ({
  name,
  title,
  type: "object",
  fields: ["tr", "en", "ar", "bg", "ru"].map((locale) => ({
    name: locale,
    title: locale.toUpperCase(),
    type: "text",
    rows: 4,
  })),
});

export const profile = {
  name: "profile",
  title: "Profile",
  type: "document",
  fields: [
    { name: "name", type: "string", validation: (Rule) => Rule.required() },
    localeString("headline", "Localized headline"),
    localeText("bio", "Localized biography"),
    { name: "location", type: "string" },
    { name: "email", type: "string" },
    { name: "linkedin", type: "url" },
    { name: "github", type: "url" },
  ],
};

export const experience = {
  name: "experience",
  title: "Career experience",
  type: "document",
  fields: [
    { name: "company", type: "string", validation: (Rule) => Rule.required() },
    { name: "role", type: "string", validation: (Rule) => Rule.required() },
    { name: "startDate", type: "date", options: { dateFormat: "YYYY-MM" } },
    { name: "endDate", type: "date", options: { dateFormat: "YYYY-MM" } },
    { name: "orderRank", type: "number" },
    localeText("summary", "Localized summary"),
  ],
  orderings: [{ title: "Career order", name: "careerOrder", by: [{ field: "orderRank", direction: "asc" }] }],
};

export const project = {
  name: "project",
  title: "Project",
  type: "document",
  fields: [
    localeString("title", "Localized title"),
    { name: "slug", type: "slug", options: { source: "title.en", maxLength: 96 } },
    localeText("summary", "Localized summary"),
    { name: "category", type: "string", options: { list: ["Edge AI", "Hybrid Edge-Cloud", "Product", "Distributed systems", "Research", "Engineering"] } },
    { name: "tags", type: "array", of: [{ type: "string" }] },
    { name: "coverImage", type: "image", options: { hotspot: true }, fields: [{ name: "alt", type: "string", title: "Alt text" }] },
    { name: "repoUrl", type: "url" },
    { name: "demoUrl", type: "url" },
    { name: "externalUrl", type: "url" },
    { name: "featured", type: "boolean", initialValue: false },
    { name: "orderRank", type: "number" },
  ],
};

export const post = {
  name: "post",
  title: "Article",
  type: "document",
  fields: [
    localeString("title", "Localized title"),
    { name: "slug", type: "slug", options: { source: "title.en", maxLength: 96 } },
    localeText("excerpt", "Localized excerpt"),
    { name: "body", type: "object", fields: ["tr", "en", "ar", "bg", "ru"].map((locale) => ({ name: locale, title: locale.toUpperCase(), type: "array", of: [{ type: "block" }, { type: "image", options: { hotspot: true } }] })) },
    { name: "coverImage", type: "image", options: { hotspot: true }, fields: [{ name: "alt", type: "string", title: "Alt text" }] },
    { name: "category", type: "string", options: { list: ["AI Architecture", "Edge AI", "Hybrid Edge-Cloud", "LLM & RAG", "Agentic AI", "Computer Science", "Product & Leadership", "Engineering Notes"] } },
    { name: "tags", type: "array", of: [{ type: "string" }] },
    { name: "publishedAt", type: "datetime" },
  ],
  preview: { select: { title: "title.en", media: "coverImage", subtitle: "category" } },
};

export const publication = {
  name: "publication",
  title: "Research publication",
  type: "document",
  fields: [
    localeString("title", "Localized title"),
    localeText("summary", "Localized summary"),
    { name: "authors", type: "array", of: [{ type: "string" }] },
    { name: "venue", type: "string" },
    { name: "publishedAt", type: "date" },
    { name: "doi", type: "url", title: "DOI or publication URL" },
  ],
};

export const patent = {
  name: "patent",
  title: "Patent",
  type: "document",
  fields: [
    localeString("title", "Localized title"),
    localeText("summary", "Localized summary"),
    { name: "number", type: "string" },
    { name: "status", type: "string", options: { list: ["Filed", "Granted", "Published", "Pending", "Unknown"] } },
    { name: "date", type: "date" },
    { name: "externalUrl", type: "url" },
  ],
};

export const siteSettings = {
  name: "siteSettings",
  title: "Site settings",
  type: "document",
  fields: [
    localeString("tagline", "Localized tagline"),
    { name: "email", type: "string" },
    { name: "linkedin", type: "url" },
    { name: "github", type: "url" },
    { name: "googleScholar", type: "url" },
  ],
};

export const schemaTypes = [profile, experience, project, post, publication, patent, siteSettings];
