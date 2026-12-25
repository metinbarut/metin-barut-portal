// Field names must match the keys of `copy` in the website's lib/i18n.js.
const groups = [
  { name: "hero", title: "Giriş", default: true },
  { name: "menu", title: "Menü ve düğmeler" },
  { name: "sections", title: "Bölüm başlıkları" },
  { name: "empty", title: "Boş bölüm metinleri" },
  { name: "footer", title: "Alt bilgi ve arama motoru" },
];

const texts = {
  hero: [
    ["eyebrow", "Üst satır"],
    ["title", "Ana başlık"],
    ["intro", "Tanıtım metni", "localeText"],
    ["asideLabel", "Yan panel başlığı"],
  ],
  menu: [
    ["navAbout", "Menü: Hakkımda"],
    ["navWork", "Menü: Projeler"],
    ["navResearch", "Menü: Araştırma"],
    ["navWriting", "Menü: Yazılar"],
    ["navExperience", "Menü: Deneyim"],
    ["navContact", "Menü: İletişim"],
    ["menu", "Mobil menü düğmesi"],
    ["cv", "CV düğmesi"],
    ["letter", "Ön yazı düğmesi"],
    ["read", "Yazıyı oku bağlantısı"],
    ["all", "Tüm yazılar düğmesi"],
    ["view", "Detay bağlantısı"],
    ["source", "Kaynak kod bağlantısı"],
    ["demo", "Demo bağlantısı"],
  ],
  sections: [
    ["aboutKicker", "Profil: üst satır"],
    ["workKicker", "Projeler: üst satır"],
    ["projects", "Projeler: başlık"],
    ["researchKicker", "Araştırma: üst satır"],
    ["researchTitle", "Araştırma: başlık"],
    ["publicationsKicker", "Makaleler: üst satır"],
    ["papers", "Makaleler: başlık"],
    ["inventionKicker", "Patentler: üst satır"],
    ["patents", "Patentler: başlık"],
    ["writingKicker", "Yazılar: üst satır"],
    ["writing", "Yazılar: başlık"],
    ["careerKicker", "Deneyim: üst satır"],
    ["experience", "Deneyim: başlık"],
    ["present", "Deneyim: devam eden iş (Günümüz)"],
    ["contactKicker", "İletişim: üst satır"],
    ["contact", "İletişim: başlık"],
    ["note", "Kategorisiz yazı etiketi"],
  ],
  empty: [
    ["emptyProjects", "Proje yokken"],
    ["emptyPapers", "Makale yokken"],
    ["emptyPatents", "Patent yokken"],
    ["emptyPosts", "Yazı yokken"],
    ["emptyCareer", "Deneyim yokken"],
    ["notFoundTitle", "Yazı bulunamadı: başlık"],
    ["notFoundText", "Yazı bulunamadı: açıklama"],
  ],
  footer: [
    ["footerTagline", "Alt bilgi cümlesi"],
    ["seoTitle", "Arama motoru başlığı"],
    ["seoDescription", "Arama motoru açıklaması", "localeText"],
  ],
};

export const siteSettings = {
  name: "siteSettings",
  title: "Site metinleri",
  type: "document",
  description: "Boş bırakılan alanlarda sitenin varsayılan metni görünür.",
  groups,
  fields: Object.entries(texts).flatMap(([group, fields]) =>
    fields.map(([name, title, type = "localeString"]) => ({ name, title, type, group })),
  ),
  preview: { prepare: () => ({ title: "Site metinleri" }) },
};
