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
  /** Kept in the data, left off the site. */
  hidden?: boolean;
  /** Concrete, user-confirmed facts. Shown on the card and in the case note. */
  facts?: Localized[];
  deliverables: Localized[];
  href?: string;
  casePage?: Localized;
};

export function t(value: Localized, lang: Lang): string {
  return value[lang];
}
