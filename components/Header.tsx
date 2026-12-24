"use client";

import LanguageSwitcher from "./LanguageSwitcher";
import { useI18n } from "@/lib/i18n/LanguageProvider";

export default function Header() {
  const { t } = useI18n();
  const links = [
    { href: "#menu", label: t.nav.menu },
    { href: "#about", label: t.nav.about },
    { href: "#contact", label: t.nav.contact },
  ];
  return (
    <header className="sticky top-0 z-40 border-b border-ink/10 bg-cream/90 backdrop-blur">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-4">
        <a href="#top" className="font-serif text-xl font-bold text-brand">
          Babür <span className="text-xs font-sans font-medium uppercase tracking-widest text-ink/60">Restaurant</span>
        </a>
        <nav className="hidden gap-6 text-sm font-medium sm:flex">
          {links.map((l) => (
            <a key={l.href} href={l.href} className="hover:text-brand">{l.label}</a>
          ))}
        </nav>
        <LanguageSwitcher />
      </div>
    </header>
  );
}
