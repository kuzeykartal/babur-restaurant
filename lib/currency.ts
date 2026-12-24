import type { Locale } from "./i18n/config";

/**
 * All prices are stored in TRY. Display currency per language is configured here.
 * Today every language shows TRY. To show e.g. EUR for Greek/Romanian later,
 * set `el: "EUR"` and fill `RATES` (or fetch rates from an API).
 */
export type Currency = "TRY" | "EUR" | "BGN" | "USD";

export const CURRENCY_BY_LOCALE: Record<Locale, Currency> = {
  tr: "TRY",
  en: "TRY",
  bg: "TRY",
  el: "TRY",
  ro: "TRY",
};

/** 1 TRY = x units of currency. Update when enabling foreign currencies. */
export const RATES: Record<Currency, number> = {
  TRY: 1,
  EUR: 0,
  BGN: 0,
  USD: 0,
};

const INTL_LOCALE: Record<Locale, string> = {
  tr: "tr-TR",
  en: "en-GB",
  bg: "bg-BG",
  el: "el-GR",
  ro: "ro-RO",
};

export function formatPrice(priceTRY: number, locale: Locale): string {
  let currency = CURRENCY_BY_LOCALE[locale];
  if (!RATES[currency]) currency = "TRY"; // fallback if rate not set
  const value = priceTRY * RATES[currency];
  return new Intl.NumberFormat(INTL_LOCALE[locale], {
    style: "currency",
    currency,
    maximumFractionDigits: currency === "TRY" ? 0 : 2,
  }).format(value);
}
