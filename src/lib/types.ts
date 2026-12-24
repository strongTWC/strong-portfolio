export type Lang = "en" | "th";

export type Localized = {
  en: string;
  th: string;
};

export type ProjectCategory = "ld" | "initiative" | "app";

export type Project = {
  slug: string;
  index: string;
  featured: boolean;
  category: ProjectCategory;
  title: Localized;
  kicker: Localized;
  summary: Localized;
  status: Localized;
  context: Localized;
  framework: Localized;
  deliverables: Localized[];
  href?: string;
};

export function t(value: Localized, lang: Lang): string {
  return value[lang];
}
