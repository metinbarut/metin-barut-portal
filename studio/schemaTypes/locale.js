export const languages = [
  { id: "tr", title: "Türkçe" },
  { id: "en", title: "English" },
  { id: "ar", title: "العربية" },
  { id: "bg", title: "Български" },
  { id: "ru", title: "Русский" },
];

const localized = (name, title, field) => ({
  name,
  title,
  type: "object",
  options: { collapsible: true, collapsed: true },
  fields: languages.map(({ id, title }) => ({ name: id, title, ...field })),
});

export const localeString = localized("localeString", "Çok dilli metin", { type: "string" });
export const localeText = localized("localeText", "Çok dilli uzun metin", { type: "text", rows: 5 });
