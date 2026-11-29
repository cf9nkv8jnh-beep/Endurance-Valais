// Langues du site. Le français est la langue par défaut.
export const locales = ["fr", "de", "en"] as const;
export type Locale = (typeof locales)[number];
export const defaultLocale: Locale = "fr";

/** Cookie qui mémorise la langue choisie pour les prochaines visites. */
export const LOCALE_COOKIE = "NEXT_LOCALE";

export const localeNames: Record<Locale, string> = {
  fr: "Français",
  de: "Deutsch",
  en: "English",
};

/** Format des dates selon la langue. */
export const dateLocales: Record<Locale, string> = {
  fr: "fr-CH",
  de: "de-CH",
  en: "en-GB",
};

export const hasLocale = (value: string): value is Locale =>
  (locales as readonly string[]).includes(value);

/** Ajoute la langue devant un chemin : localePath("de", "/courses") → "/de/courses". */
export const localePath = (lang: Locale, path: string) =>
  `/${lang}${path === "/" ? "" : path}`;

/** Remplace les {variables} dans un texte traduit. */
export const t = (text: string, vars: Record<string, string | number> = {}) =>
  text.replace(/\{(\w+)\}/g, (_, key) => String(vars[key] ?? `{${key}}`));
