"use client";

import Image from "next/image";
import { useI18n } from "@/lib/i18n/LanguageProvider";
import { SITE } from "@/lib/site";

export default function Hero() {
  const { t } = useI18n();
  return (
    <section id="top" className="relative overflow-hidden bg-brand text-white">
      <Image
        src="/hero-bg.jpg"
        alt=""
        fill
        priority
        sizes="100vw"
        className="object-cover object-center opacity-35"
      />
      <div className="absolute inset-0 bg-gradient-to-r from-brand-dark/90 via-brand/80 to-brand/55" />
      <div className="relative mx-auto max-w-6xl px-4 py-16 sm:py-24">
        <p className="mb-3 text-sm font-semibold uppercase tracking-widest text-gold">{t.hero.tagline}</p>
        <h1 className="max-w-2xl font-serif text-3xl font-bold leading-tight sm:text-5xl">{t.hero.title}</h1>
        <p className="mt-4 max-w-xl text-white/90">{t.hero.subtitle}</p>
        <div className="mt-8 flex flex-wrap gap-3">
          <a href="#menu" className="rounded-full bg-white px-6 py-3 font-semibold text-brand shadow-sm transition hover:bg-cream">
            {t.hero.viewMenu}
          </a>
          <a href={`tel:${SITE.phone}`} className="rounded-full border border-white/60 bg-black/15 px-6 py-3 font-semibold backdrop-blur-sm transition hover:bg-white/15">
            📞 {t.hero.call}
          </a>
        </div>
        <p className="mt-6 text-sm text-white/85">⭐ {SITE.rating} · {t.hero.reviews}</p>
      </div>
    </section>
  );
}
