"use client";

import { useEffect, useRef, useState } from "react";
import { LOCALES, LOCALE_META, type Locale } from "@/lib/i18n/config";
import { useI18n } from "@/lib/i18n/LanguageProvider";

function Flag({ locale }: { locale: Locale }) {
  return (
    <svg viewBox="0 0 24 18" className="h-4 w-5 shrink-0 rounded-[3px] ring-1 ring-black/10" aria-hidden="true">
      {locale === "tr" && (
        <>
          <rect width="24" height="18" fill="#E30A17" />
          <circle cx="9.5" cy="9" r="4.2" fill="#fff" />
          <circle cx="10.6" cy="9" r="3.4" fill="#E30A17" />
          <polygon points="15.8,9 13.7,9.7 14.5,7.8 14.5,10.2 13.7,8.3" fill="#fff" />
        </>
      )}
      {locale === "en" && (
        <>
          <rect width="24" height="18" fill="#012169" />
          <path d="M0,0 L24,18 M24,0 L0,18" stroke="#fff" strokeWidth="3.2" />
          <path d="M0,0 L24,18 M24,0 L0,18" stroke="#C8102E" strokeWidth="1.6" />
          <path d="M12,0 V18 M0,9 H24" stroke="#fff" strokeWidth="5" />
          <path d="M12,0 V18 M0,9 H24" stroke="#C8102E" strokeWidth="3" />
        </>
      )}
      {locale === "bg" && (
        <>
          <rect width="24" height="6" y="0" fill="#fff" />
          <rect width="24" height="6" y="6" fill="#00966E" />
          <rect width="24" height="6" y="12" fill="#D62612" />
        </>
      )}
      {locale === "el" && (
        <>
          <rect width="24" height="18" fill="#0D5EAF" />
          <path d="M0,3 H24 M0,7 H24 M0,11 H24 M0,15 H24" stroke="#fff" strokeWidth="2" />
          <rect width="10" height="10" fill="#0D5EAF" />
          <path d="M5,0 V10 M0,5 H10" stroke="#fff" strokeWidth="2.2" />
        </>
      )}
      {locale === "ro" && (
        <>
          <rect width="8" height="18" x="0" fill="#002B7F" />
          <rect width="8" height="18" x="8" fill="#FCD116" />
          <rect width="8" height="18" x="16" fill="#CE1126" />
        </>
      )}
    </svg>
  );
}

export default function LanguageSwitcher() {
  const { locale, setLocale, t } = useI18n();
  const [open, setOpen] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const onClick = (e: MouseEvent) => {
      if (ref.current && !ref.current.contains(e.target as Node)) setOpen(false);
    };
    document.addEventListener("mousedown", onClick);
    return () => document.removeEventListener("mousedown", onClick);
  }, []);

  return (
    <div ref={ref} className="relative">
      <button
        onClick={() => setOpen((o) => !o)}
        aria-label={t.lang.label}
        aria-expanded={open}
        className="flex items-center gap-2 rounded-full border border-ink/15 bg-white px-3 py-1.5 text-sm font-medium shadow-xs transition hover:border-brand"
      >
        <Flag locale={locale} />
        <span>{LOCALE_META[locale].short}</span>
        <svg viewBox="0 0 16 16" className={`h-3.5 w-3.5 text-ink/50 transition ${open ? "rotate-180" : ""}`} fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
          <path d="M4 6l4 4 4-4" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      </button>
      {open && (
        <ul className="absolute right-0 mt-2 w-44 overflow-hidden rounded-xl border border-ink/10 bg-white py-1 shadow-lg">
          {LOCALES.map((l) => (
            <li key={l}>
              <button
                onClick={() => { setLocale(l); setOpen(false); }}
                className={`flex w-full items-center justify-between px-3.5 py-2 text-left text-sm transition hover:bg-cream ${l === locale ? "font-semibold text-brand" : ""}`}
              >
                <span className="flex items-center gap-2.5">
                  <Flag locale={l} />
                  {LOCALE_META[l].label}
                </span>
                <span className="text-xs text-ink/45">{LOCALE_META[l].short}</span>
              </button>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
