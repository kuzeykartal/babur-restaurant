"use client";

import { useI18n } from "@/lib/i18n/LanguageProvider";

export default function About() {
  const { t } = useI18n();
  const feats = [t.about.f1, t.about.f2, t.about.f3, t.about.f4];
  return (
    <section id="about" className="bg-white py-14">
      <div className="mx-auto max-w-6xl px-4">
        <h2 className="mb-4 font-serif text-3xl font-bold">{t.about.title}</h2>
        <p className="max-w-3xl leading-relaxed text-ink/80">{t.about.text}</p>
        <ul className="mt-8 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {feats.map((f) => (
            <li key={f} className="rounded-xl border border-ink/10 bg-cream px-4 py-3 text-sm font-medium">✓ {f}</li>
          ))}
        </ul>
      </div>
    </section>
  );
}
