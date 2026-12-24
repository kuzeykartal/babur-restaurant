"use client";

import { useI18n } from "@/lib/i18n/LanguageProvider";
import { SITE } from "@/lib/site";

export default function FloatingActions() {
  const { t } = useI18n();
  return (
    <div className="fixed inset-x-0 bottom-0 z-40 flex gap-2 border-t border-ink/10 bg-white/95 p-3 backdrop-blur sm:hidden">
      <a href={`tel:${SITE.phone}`} className="flex-1 rounded-full bg-brand py-3 text-center text-sm font-semibold text-white">📞 {t.hero.call}</a>
      <a href={`https://wa.me/${SITE.whatsapp}`} target="_blank" rel="noopener noreferrer" className="flex-1 rounded-full bg-green-600 py-3 text-center text-sm font-semibold text-white">💬 {t.contact.whatsapp}</a>
    </div>
  );
}
