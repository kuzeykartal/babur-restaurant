"use client";

import { useEffect } from "react";
import type { MenuItem } from "@/data/menu";
import { formatPrice } from "@/lib/currency";
import { useI18n } from "@/lib/i18n/LanguageProvider";
import { ItemImage } from "./MenuCard";

export default function ItemModal({ item, onClose }: { item: MenuItem; onClose: () => void }) {
  const { l, locale, t } = useI18n();

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && onClose();
    document.addEventListener("keydown", onKey);
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = prev;
    };
  }, [onClose]);

  return (
    <div className="fixed inset-0 z-50 flex items-end justify-center bg-black/60 p-0 sm:items-center sm:p-4" onClick={onClose}>
      <div
        role="dialog"
        aria-modal="true"
        aria-label={l(item.name)}
        onClick={(e) => e.stopPropagation()}
        className="max-h-[90vh] w-full max-w-lg overflow-y-auto rounded-t-3xl bg-white sm:rounded-3xl"
      >
        <div className="relative aspect-[16/10] w-full">
          <ItemImage item={item} sizes="512px" />
          <button
            onClick={onClose}
            aria-label={t.menu.close}
            className="absolute right-3 top-3 flex h-9 w-9 items-center justify-center rounded-full bg-white/90 text-lg shadow"
          >
            ✕
          </button>
        </div>
        <div className="space-y-3 p-6">
          <h3 className="font-serif text-2xl font-bold">{l(item.name)}</h3>
          {item.portion && (
            <p className="text-sm text-ink/60">{t.menu.portion}: {item.portion}</p>
          )}
          {item.description && <p className="leading-relaxed text-ink/80">{l(item.description)}</p>}
          <p className="pt-2 text-2xl font-bold text-brand">{formatPrice(item.price, locale)}</p>
          <p className="text-xs text-ink/50">{t.menu.priceNote}</p>
        </div>
      </div>
    </div>
  );
}
