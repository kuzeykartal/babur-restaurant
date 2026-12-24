# Babür Restaurant Web Sitesi — Uygulama Planı (Devir Dokümanı)

> Bu dosya, işi yarıda devralacak herhangi bir yapay zeka/geliştirici için TEK referanstır.
> Sırayla ilerle, biten adımı `[x]` yap.

## 0. Bağlam
- İşletme: Babür Restaurant, Kırklareli. Yöresel: Edirne tava ciğer, Kırklareli köftesi, ızgara.
- Bilgiler: `lib/site.ts` (adres, tel 0507 945 00 39, saat 09:00–21:00, Instagram, Yemeksepeti, Google 4.9 / 131 yorum).
- Menü kaynağı: dükkandaki basılı menü → `data/menu.ts` içinde (fiyatlar TL). Mercimek 100 TL (dükkan teyitli).
- Diller: **TR (varsayılan), EN, BG, EL (Yunanca), RO**.
- Referans mimari: `../DEV ARŞİV/chemras-web-master` (Next.js 16 + React 19 + TS + Tailwind v4, güvenlik başlıkları, SEO).

## 0.1 Teknoloji ve Diller (kesin karar)
- Programlama dili: **TypeScript** (strict). JS dosyası yazma.
- Framework: **Next.js 16 (App Router) + React 19**. Stil: **Tailwind CSS v4**. Paket yöneticisi: **npm**.
- Çok dil: kütüphanesiz, kendi `LanguageProvider` (React Context). Site dilleri: TR (varsayılan), EN, BG, EL, RO. Yeni dil eklemek: `lib/i18n/config.ts` → LOCALES + LOCALE_META, sonra TS hataları çıkan her yeri (dictionaries, menu) doldur.
- Veri: şimdilik statik TS dosyası (`data/menu.ts`), veritabanı yok.
- Hosting: **Vercel**, kaynak: GitHub (sonra bağlanacak).
- Kod yorumları İngilizce, kullanıcıya dönük metinler 5 dilde sözlükten.

## 1. Kullanıcı Gereksinimleri (değişmez)
1. Basit, modern, profesyonel. Abartı animasyon/efekt YOK.
2. Ürünlere kolay erişim: kategori sekmeleri + arama.
3. Ürün kartı tıklanınca açılan modal: görsel, ad, gramaj, açıklama, fiyat.
4. Ürünlere görsel eklenebilir (`image` alanı, `/public/menu/*.jpg`); görsel yoksa şık placeholder.
5. Çok dil: dil değişince **sayfa yenilenmez** (client-side Context), seçim `localStorage`'da saklanır.
6. Seçilen dilde **%100 çeviri**: tüm UI metinleri `lib/i18n/dictionaries.ts` (TS tipi eksik anahtarı derleme hatası yapar), tüm ürün ad/açıklamaları `Localized` tipinde (5 dil zorunlu).
7. Para birimi geleceğe hazır: `lib/currency.ts` → `CURRENCY_BY_LOCALE` + `RATES`. Şu an hepsi TRY.
8. Önce Vercel'e canlı; sonra kullanıcının GitHub'ına bağlanacak.

## 2. Dosya Yapısı (hedef)
```
babür/
  package.json, next.config.ts, tsconfig.json, postcss.config.mjs, .gitignore   [x] yazıldı, npm install yapıldı
  PLAN.md                                                                       [x]
  lib/site.ts                     işletme bilgileri                             [x]
  lib/currency.ts                 formatPrice(priceTRY, locale)                 [x]
  lib/i18n/config.ts              LOCALES, Locale, Localized, LOCALE_META       [x]
  lib/i18n/dictionaries.ts        5 dil UI metinleri                            [x]
  lib/i18n/LanguageProvider.tsx   Context + useI18n() → {locale,setLocale,t,l}  [x]
  data/menu.ts                    CATEGORIES + MENU (37 ürün, 5 dil)            [x]
  app/globals.css                 Tailwind v4 + tema renkleri                   [x]
  app/layout.tsx                  metadata, JSON-LD Restaurant, Provider        [x]
  app/page.tsx                    bölümleri birleştirir                         [x]
  app/sitemap.ts, app/robots.ts                                                 [x]
  components/Header.tsx           logo, nav (#menu #about #contact), dil seçici [x]
  components/LanguageSwitcher.tsx dropdown, 5 dil                               [x]
  components/Hero.tsx             başlık, CTA: Menü / Ara, Google puanı         [x]
  components/MenuSection.tsx      sticky kategori sekmeleri + arama + grid      [x]
  components/MenuCard.tsx         kart (görsel/placeholder, ad, gramaj, fiyat)  [x]
  components/ItemModal.tsx        dialog, ESC/arka plan ile kapanır             [x]
  components/About.tsx            metin + 4 özellik                             [x]
  components/Contact.tsx          adres, tel, saat, harita iframe, butonlar     [x]
  components/Footer.tsx                                                         [x]
  components/FloatingActions.tsx  mobilde sabit Ara + WhatsApp butonu           [x]
  public/menu/                    ürün görselleri (opsiyonel)                   [ ]
  README.md                       menü/fiyat/görsel/dil/döviz nasıl güncellenir [x]
```

## 3. Tasarım Kuralları
- Renkler (logodaki lale motifi): bordo `#8B1E2D` (primary), koyu `#1F1A17`, krem arka plan `#FAF6EF`, altın vurgu `#C8A24A`.
- Font: `next/font/google` → başlık `Playfair Display`, gövde `Inter` (subsets: latin, latin-ext, greek, cyrillic — BG/EL için ŞART).
- Mobil öncelikli; kartlar grid `1 / 2 / 3` sütun. Yuvarlatılmış köşe, ince gölge.
- Tüm metinler `t.xxx` veya `l(item.name)` ile; JSX'e sabit Türkçe metin YAZMA.
- Fiyat gösterimi her yerde `formatPrice(item.price, locale)`.

## 4. Teknik Kurallar
- Tüm interaktif bileşenler `"use client"`. Sayfa tek route (`/`), statik.
- Dil değişimi: sadece `setLocale` (router kullanma → yenileme olmaz).
- Görsel: `next/image`, `sizes` ver. `image` yoksa kategori ikonlu gradient placeholder.
- SEO: layout'ta `Restaurant` JSON-LD (adres, tel, saat, aggregateRating 4.9/131, servesCuisine "Turkish"), OpenGraph.
- Erişilebilirlik: modal `role="dialog"`, `aria-modal`, ESC kapatır, body scroll kilidi.

## 5. Doğrulama
1. `npm run build` hatasız (TS tipleri çeviri eksiklerini yakalar).
2. `npm run dev` + tarayıcı: 5 dilde geçiş, yenileme olmadığını, modal, arama, mobil görünüm kontrol.

## 6. Canlıya Alma
- `npm i -g vercel` (veya `npx vercel`) → `vercel login` (kullanıcı onayı) → `vercel --prod`.
- Not: sandbox'ta npm registry 403 verdi; ağ gerektiren komutlar sandbox dışı çalıştırılmalı.
- Sonra: `git init`, ilk commit; kullanıcı GitHub repo verince `git remote add origin …` + push, Vercel projesini repo'ya bağla.

## 7. Gelecek (kullanıcının planladığı)
- Ürün görsellerini `public/menu/` altına ekleyip `data/menu.ts` → `image` alanını doldurmak.
- Döviz: `lib/currency.ts` içinde örn. `el: "EUR"`, `RATES.EUR` ayarla (veya API'den çek).
- İleride admin paneli/CMS: `data/menu.ts` aynı tipte veri döndüren bir kaynağa çevrilebilir; UI değişmez.

## 8. Açık Noktalar (müşteriye teyit)
- Tam Tava Ciğeri **500 TL** olarak teyit edildi, para birimi tüm dillerde **TRY (TL)** kalacak.
- Kutu Kola/Fanta/Sprite/Meyve Suyu/Ice Tea/Şalgam **90** okundu (30 olabilir) — teyit edilmeli → `data/menu.ts`.
- Logo dosyası yok; şimdilik metin logo. Logo gelince `public/logo.png`.
