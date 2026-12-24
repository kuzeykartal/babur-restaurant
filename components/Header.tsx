"use client";

import Image from "next/image";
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
    <header className="sticky top-0 z-40 border-b border-ink/10 bg-cream/95 backdrop-blur">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-4">
        <a href="#top" className="flex items-center gap-2.5">
          <Image
            src="/logo.jpg"
            alt="Babür Restaurant"
            width={42}
            height={42}
            className="h-10 w-10 rounded-lg object-cover ring-1 ring-ink/10"
            priority
          />
          <span className="font-serif text-xl font-bold text-brand">
            Babür <span className="font-sans text-xs font-medium uppercase tracking-widest text-ink/60">Restoran</span>
          </span>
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
