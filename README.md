# Babür Restaurant — Web Sitesi

Kırklareli Merkez'deki **Babür Restaurant** için hazırlanmış, mobil öncelikli, çok dilli (TR / EN / BG / EL / RO) ve kolay güncellenebilir web sitesi.

- **Canlı Adres:** https://babur-restaurant.vercel.app
- **Teknoloji:** Next.js 16 (App Router) · React 19 · TypeScript · Tailwind CSS v4

## Geliştirme

```bash
npm install
npm run dev      # http://localhost:3000
npm run build    # Üretim derlemesi + TypeScript (çeviri eksik) kontrolü
```

## Menü, Fiyat ve Görsel Güncelleme

Tüm ürünler tek bir dosyadadır: **`data/menu.ts`**

- **Fiyat değiştirme:** İlgili ürünün `price` değerini TL olarak güncelleyin.
- **Ürün fotoğrafı ekleme:**
  1. Görseli `public/menu/` klasörüne koyun (ör. `public/menu/tava-ciger.jpg`).
  2. `data/menu.ts` içinde ilgili ürüne `image: "/menu/tava-ciger.jpg"` ekleyin.
  3. `image` alanı boşsa şık kategori ikonlu yer tutucu otomatik gösterilir.
- **Yeni ürün ekleme:** `MENU` dizisine yeni bir kayıt ekleyin ve 5 dilde (`tr`, `en`, `bg`, `el`, `ro`) adını/açıklamasını doldurun. Eksik dil bırakırsanız `npm run build` uyarı/hata verir.

## Dil ve Döviz Ayarları

- **Desteklenen diller:** `lib/i18n/config.ts` (`tr`, `en`, `bg`, `el`, `ro`)
- **Arayüz çevirileri:** `lib/i18n/dictionaries.ts`
- **Dil değişimi:** Tamamen istemci tarafında (`LanguageProvider`) çalışır, **sayfa yenilenmez** ve seçim `localStorage` içinde saklanır.
- **Döviz gösterimi:** `lib/currency.ts` içinde `CURRENCY_BY_LOCALE` ve `RATES` alanlarını düzenleyerek seçilen dile göre döviz (EUR, BGN, USD vb.) gösterebilirsiniz. Şu an tüm dillerde **TRY** gösterilir.

## İşletme Bilgileri

Adres, telefon, WhatsApp, Instagram, Yemeksepeti ve Google Maps bağlantıları **`lib/site.ts`** dosyasındadır.

## GitHub ve Vercel ile Otomatik Yayın

1. GitHub'da yeni ve boş bir depo (repository) oluşturun (ör. `babur-restaurant`).
2. Proje klasöründe şu komutları çalıştırın:
   ```bash
   git remote add origin https://github.com/KULLANICI_ADINIZ/babur-restaurant.git
   git branch -M main
   git push -u origin main
   ```
3. Vercel panelinde projeyi açıp **Settings → Git → Connect Git Repository** üzerinden bu GitHub deposunu bağlayın.
4. Bundan sonra yaptığınız her `git push` otomatik olarak canlı siteyi günceller.
