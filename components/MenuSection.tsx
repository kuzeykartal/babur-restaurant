"use client";

import { useMemo, useState } from "react";
import { CATEGORIES, MENU, type CategoryId, type MenuItem } from "@/data/menu";
import { useI18n } from "@/lib/i18n/LanguageProvider";
import MenuCard from "./MenuCard";
import ItemModal from "./ItemModal";

export default function MenuSection() {
  const { t, l } = useI18n();
  const [cat, setCat] = useState<CategoryId | "all">("all");
  const [q, setQ] = useState("");
  const [selected, setSelected] = useState<MenuItem | null>(null);

  const items = useMemo(() => {
    const needle = q.trim().toLocaleLowerCase();
    return MENU.filter((i) => (cat === "all" || i.category === cat) && (!needle || l(i.name).toLocaleLowerCase().includes(needle)));
  }, [cat, q, l]);

  const tab = (active: boolean) =>
    `shrink-0 rounded-full px-4 py-2 text-sm font-medium transition ${active ? "bg-brand text-white" : "bg-white text-ink hover:bg-brand/10 border border-ink/10"}`;

  return (
    <section id="menu" className="mx-auto max-w-6xl px-4 py-14">
      <h2 className="mb-6 font-serif text-3xl font-bold">{t.menu.title}</h2>

      <div className="sticky top-16 z-30 -mx-4 space-y-3 bg-cream/95 px-4 py-3 backdrop-blur">
        <input
          type="search"
          value={q}
          onChange={(e) => setQ(e.target.value)}
          placeholder={t.menu.search}
          className="w-full rounded-full border border-ink/15 bg-white px-5 py-2.5 text-sm outline-none focus:border-brand"
        />
        <div className="flex gap-2 overflow-x-auto pb-1">
          <button className={tab(cat === "all")} onClick={() => setCat("all")}>{t.menu.all}</button>
          {CATEGORIES.map((c) => (
            <button key={c.id} className={tab(cat === c.id)} onClick={() => setCat(c.id)}>
              {c.icon} {l(c.name)}
            </button>
          ))}
        </div>
      </div>

      {items.length === 0 ? (
        <p className="py-12 text-center text-ink/60">{t.menu.empty}</p>
      ) : (
        <div className="mt-4 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {items.map((i) => (
            <MenuCard key={i.id} item={i} onOpen={() => setSelected(i)} />
          ))}
        </div>
      )}
      <p className="mt-6 text-center text-xs text-ink/50">{t.menu.priceNote}</p>

      {selected && <ItemModal item={selected} onClose={() => setSelected(null)} />}
    </section>
  );
}
