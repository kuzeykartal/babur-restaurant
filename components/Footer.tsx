"use client";

import { useI18n } from "@/lib/i18n/LanguageProvider";
import { SITE } from "@/lib/site";

export default function Footer() {
  const { t } = useI18n();
  return (
    <footer className="bg-ink pb-24 pt-8 text-sm text-white/70 sm:pb-8">
      <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-3 px-4">
        <p>© {new Date().getFullYear()} {SITE.name}. {t.footer.rights}</p>
        <a href={SITE.instagram} target="_blank" rel="noopener noreferrer" className="hover:text-white">Instagram @baburrestorant</a>
      </div>
    </footer>
  );
}
