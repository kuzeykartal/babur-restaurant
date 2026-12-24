// Supported languages. Add a new locale here + fill translations; TypeScript will flag missing keys.
export const LOCALES = ["tr", "en", "bg", "el", "ro"] as const;
export type Locale = (typeof LOCALES)[number];
export const DEFAULT_LOCALE: Locale = "tr";

export type Localized = Record<Locale, string>;

export const LOCALE_META: Record<Locale, { label: string; short: string; htmlLang: string }> = {
  tr: { label: "Türkçe", short: "TR", htmlLang: "tr" },
  en: { label: "English", short: "EN", htmlLang: "en" },
  bg: { label: "Български", short: "BG", htmlLang: "bg" },
  el: { label: "Ελληνικά", short: "EL", htmlLang: "el" },
  ro: { label: "Română", short: "RO", htmlLang: "ro" },
};

export function isLocale(v: unknown): v is Locale {
  return typeof v === "string" && (LOCALES as readonly string[]).includes(v);
}
