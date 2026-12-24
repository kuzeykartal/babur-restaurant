"use client";

import { useI18n } from "@/lib/i18n/LanguageProvider";
import { SITE } from "@/lib/site";

export default function Contact() {
  const { t } = useI18n();
  const btn = "rounded-full px-5 py-2.5 text-sm font-semibold";
  return (
    <section id="contact" className="mx-auto max-w-6xl px-4 py-14">
      <h2 className="mb-6 font-serif text-3xl font-bold">{t.contact.title}</h2>
      <div className="grid gap-8 md:grid-cols-2">
        <div className="space-y-4">
          <div><p className="text-sm text-ink/55">{t.contact.address}</p><p className="font-medium">{SITE.address}</p></div>
          <div><p className="text-sm text-ink/55">{t.contact.phone}</p><a href={`tel:${SITE.phone}`} className="font-medium text-brand">{SITE.phoneDisplay}</a></div>
          <div><p className="text-sm text-ink/55">{t.contact.hours}</p><p className="font-medium">{t.contact.hoursValue}</p></div>
          <div className="flex flex-wrap gap-3 pt-2">
            <a href={SITE.mapsUrl} target="_blank" rel="noopener noreferrer" className={`${btn} bg-brand text-white hover:bg-brand-dark`}>📍 {t.contact.directions}</a>
            <a href={`https://wa.me/${SITE.whatsapp}`} target="_blank" rel="noopener noreferrer" className={`${btn} bg-green-600 text-white hover:bg-green-700`}>💬 {t.contact.whatsapp}</a>
            <a href={SITE.yemeksepeti} target="_blank" rel="noopener noreferrer" className={`${btn} border border-ink/20 bg-white hover:border-brand`}>🛵 {t.contact.order}</a>
          </div>
        </div>
        <iframe
          title="Map"
          src={SITE.mapsEmbed}
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
          className="h-72 w-full rounded-2xl border border-ink/10 md:h-full"
        />
      </div>
    </section>
  );
}
