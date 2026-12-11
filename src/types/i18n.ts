export const locales = ["en", "tr"] as const;
export type Locale = (typeof locales)[number];
export const defaultLocale: Locale = "en";

/** A value written in every supported language. */
export type Localized<T = string> = Record<Locale, T>;

/** Home path for each locale (trailing slash matches next.config). */
export const localeHome: Record<Locale, string> = { en: "/", tr: "/tr/" };
