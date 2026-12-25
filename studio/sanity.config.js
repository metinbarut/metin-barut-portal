import { defineConfig } from "sanity";
import { structureTool } from "sanity/structure";
import { projectId, dataset } from "./project";
import { schemaTypes } from "./schemaTypes";

// Documents that exist exactly once. The website reads them by these IDs.
const singletons = { siteSettings: "siteSettings", profile: "metin-profile" };

export default defineConfig({
  name: "default",
  title: "Metin Barut Portal",
  projectId,
  dataset,
  plugins: [
    structureTool({
      structure: (S) => {
        const singleton = (type, title) =>
          S.listItem().id(type).title(title).child(S.document().schemaType(type).documentId(singletons[type]).title(title));
        return S.list().title("İçerik").items([
          singleton("siteSettings", "Site metinleri"),
          singleton("profile", "Profil"),
          S.divider(),
          S.documentTypeListItem("project").title("Projeler"),
          S.documentTypeListItem("publication").title("Araştırma makaleleri"),
          S.documentTypeListItem("patent").title("Patentler"),
          S.documentTypeListItem("experience").title("Deneyim"),
          S.divider(),
          S.documentTypeListItem("post").title("Yazılar"),
          S.documentTypeListItem("category").title("Yazı kategorileri"),
          S.documentTypeListItem("author").title("Yazarlar"),
        ]);
      },
    }),
  ],
  schema: {
    types: schemaTypes,
    templates: (templates) => templates.filter(({ schemaType }) => !(schemaType in singletons)),
  },
  document: {
    actions: (actions, { schemaType }) =>
      schemaType in singletons
        ? actions.filter(({ action }) => !["duplicate", "delete", "unpublish"].includes(action))
        : actions,
  },
});
