"use client";

import { useI18n } from "@/lib/i18n/LanguageProvider";
import { SITE } from "@/lib/site";

export default function Hero() {
  const { t } = useI18n();
  return (
    <section id="top" className="bg-brand text-white">
      <div className="mx-auto max-w-6xl px-4 py-16 sm:py-24">
        <p className="mb-3 text-sm font-semibold uppercase tracking-widest text-gold">{t.hero.tagline}</p>
        <h1 className="max-w-2xl font-serif text-3xl font-bold leading-tight sm:text-5xl">{t.hero.title}</h1>
        <p className="mt-4 max-w-xl text-white/85">{t.hero.subtitle}</p>
        <div className="mt-8 flex flex-wrap gap-3">
          <a href="#menu" className="rounded-full bg-white px-6 py-3 font-semibold text-brand hover:bg-cream">{t.hero.viewMenu}</a>
          <a href={`tel:${SITE.phone}`} className="rounded-full border border-white/60 px-6 py-3 font-semibold hover:bg-white/10">📞 {t.hero.call}</a>
        </div>
        <p className="mt-6 text-sm text-white/80">⭐ {SITE.rating} · {t.hero.reviews}</p>
      </div>
    </section>
  );
}
