export const profile = {
  name: "profile",
  title: "Profil",
  type: "document",
  fields: [
    { name: "name", title: "Ad", type: "string", validation: (Rule) => Rule.required() },
    { name: "headline", title: "Profil başlığı", type: "localeString" },
    { name: "bio", title: "Hakkımda metni", type: "localeText", description: "Paragrafları boş bir satırla ayır." },
    { name: "focusAreas", title: "Odak alanları", type: "array", of: [{ type: "localeString", options: { collapsed: false }, preview: { select: { title: "tr", subtitle: "en" } } }] },
    {
      name: "stats",
      title: "Yan paneldeki öne çıkanlar",
      type: "array",
      of: [{
        name: "stat",
        type: "object",
        fields: [
          { name: "value", title: "Değer", type: "localeString" },
          { name: "label", title: "Açıklama", type: "localeString" },
        ],
        preview: { select: { title: "value.tr", subtitle: "label.tr" } },
      }],
    },
    { name: "location", title: "Konum", type: "localeString" },
    { name: "email", title: "E-posta (sitede görünür)", type: "string", validation: (Rule) => Rule.email() },
    { name: "linkedin", title: "LinkedIn", type: "url" },
    { name: "github", title: "GitHub", type: "url" },
    { name: "cv", title: "CV (PDF, herkese açık)", type: "file", options: { accept: "application/pdf" } },
    { name: "coverLetter", title: "Ön yazı (PDF, herkese açık)", type: "file", options: { accept: "application/pdf" } },
  ],
  preview: { select: { title: "name" } },
};
