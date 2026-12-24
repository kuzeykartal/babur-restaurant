"use client";

import Image from "next/image";
import { CATEGORIES, type MenuItem } from "@/data/menu";
import { formatPrice } from "@/lib/currency";
import { useI18n } from "@/lib/i18n/LanguageProvider";

export function ItemImage({ item, sizes }: { item: MenuItem; sizes: string }) {
  const icon = CATEGORIES.find((c) => c.id === item.category)?.icon ?? "🍽️";
  if (item.image) {
    return <Image src={item.image} alt="" fill sizes={sizes} className="object-cover" />;
  }
  return (
    <div className="flex h-full w-full items-center justify-center bg-gradient-to-br from-brand/10 to-gold/20 text-5xl">{icon}</div>
  );
}

export default function MenuCard({ item, onOpen }: { item: MenuItem; onOpen: () => void }) {
  const { l, locale, t } = useI18n();
  return (
    <button
      onClick={onOpen}
      className="group flex flex-col overflow-hidden rounded-2xl border border-ink/10 bg-white text-left shadow-sm transition hover:shadow-md"
    >
      <div className="relative aspect-[4/3] w-full overflow-hidden">
        <ItemImage item={item} sizes="(min-width:1024px) 33vw, (min-width:640px) 50vw, 100vw" />
        {item.popular && (
          <span className="absolute left-3 top-3 rounded-full bg-gold px-2.5 py-0.5 text-xs font-semibold text-ink">★ {t.menu.popular}</span>
        )}
      </div>
      <div className="flex flex-1 flex-col gap-1 p-4">
        <h3 className="font-semibold leading-snug">{l(item.name)}</h3>
        {item.portion && <p className="text-xs text-ink/55">{item.portion}</p>}
        <p className="mt-auto pt-2 text-lg font-bold text-brand">{formatPrice(item.price, locale)}</p>
      </div>
    </button>
  );
}
