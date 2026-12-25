import { localeString, localeText } from "./locale";
import { siteSettings } from "./siteSettings";
import { profile } from "./profile";
import { project, experience, publication, patent } from "./portfolio";
import { post, category, author } from "./writing";

export const schemaTypes = [
  localeString, localeText,
  siteSettings, profile,
  project, experience, publication, patent,
  post, category, author,
];
