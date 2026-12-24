"use client";

import { useEffect, useRef, useState } from "react";
import { LOCALES, LOCALE_META } from "@/lib/i18n/config";
import { useI18n } from "@/lib/i18n/LanguageProvider";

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
        className="flex items-center gap-1.5 rounded-full border border-ink/15 bg-white px-3 py-1.5 text-sm font-medium hover:border-brand"
      >
        🌐 {LOCALE_META[locale].short}
      </button>
      {open && (
        <ul className="absolute right-0 mt-2 w-40 overflow-hidden rounded-xl border border-ink/10 bg-white shadow-lg">
          {LOCALES.map((l) => (
            <li key={l}>
              <button
                onClick={() => { setLocale(l); setOpen(false); }}
                className={`flex w-full items-center justify-between px-4 py-2 text-left text-sm hover:bg-cream ${l === locale ? "font-semibold text-brand" : ""}`}
              >
                {LOCALE_META[l].label}
                <span className="text-xs text-ink/50">{LOCALE_META[l].short}</span>
              </button>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
