import type { Metadata, Viewport } from "next";
import { Analytics } from "@vercel/analytics/next";
import { Inter, Playfair_Display } from "next/font/google";
import { CATEGORIES, MENU } from "@/data/menu";
import { LanguageProvider } from "@/lib/i18n/LanguageProvider";
import { SITE } from "@/lib/site";
import "./globals.css";

const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL ?? "https://babur-restaurant.vercel.app";

const inter = Inter({
  subsets: ["latin", "latin-ext", "greek", "cyrillic"],
  variable: "--font-inter",
  display: "swap",
});
const playfair = Playfair_Display({
  subsets: ["latin", "latin-ext", "cyrillic"],
  variable: "--font-playfair",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: "Babür Restaurant — Kırklareli Tava Ciğer, Köfte ve Izgara",
    template: "%s | Babür Restaurant",
  },
  description:
    "Kırklareli Merkez Cumhuriyet Caddesi'nde Edirne usulü tava ciğer, el yapımı Kırklareli köftesi ve kömür ızgara çeşitleri. Her gün 09:00–21:00.",
  keywords: [
    "Babür Restaurant",
    "Kırklareli tava ciğer",
    "Kırklareli köfte",
    "Kırklareli ızgara",
    "Kırklareli merkez restoran",
    "Edirne tava ciğer Kırklareli",
    "Cumhuriyet Caddesi restoran",
  ],
  alternates: { canonical: "/" },
  icons: {
    icon: [{ url: "/logo.jpg", type: "image/jpeg" }],
    apple: [{ url: "/logo.jpg", type: "image/jpeg" }],
  },
  openGraph: {
    title: "Babür Restaurant — Kırklareli Tava Ciğer, Köfte ve Izgara",
    description:
      "Kırklareli Merkez'de Edirne usulü tava ciğer, el yapımı köfte ve kömür ızgara çeşitleri. 4,9/5 Google puanı (131 yorum).",
    url: SITE_URL,
    siteName: SITE.name,
    type: "website",
    locale: "tr_TR",
    alternateLocale: ["en_GB", "bg_BG", "el_GR", "ro_RO"],
    images: [{ url: "/hero-bg.jpg", width: 1408, height: 768, alt: "Babür Restaurant — Kırklareli Tava Ciğer ve Izgara" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Babür Restaurant — Kırklareli",
    description: "Tava ciğer, el yapımı Kırklareli köftesi ve ızgaralar. Her gün 09:00–21:00.",
  },
  robots: {
    index: true,
    follow: true,
    googleBot: { index: true, follow: true, "max-image-preview": "large", "max-snippet": -1 },
  },
};

export const viewport: Viewport = { themeColor: "#8b1e2d" };

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "Restaurant",
  "@id": `${SITE_URL}/#restaurant`,
  name: SITE.name,
  logo: `${SITE_URL}/logo.jpg`,
  image: `${SITE_URL}/hero-bg.jpg`,
  description:
    "Kırklareli Merkez'de Edirne usulü tava ciğer, el yapımı Kırklareli köftesi ve kömür ızgara çeşitleri sunan aile işletmesi.",
  url: SITE_URL,
  telephone: SITE.phone,
  priceRange: "₺₺",
  servesCuisine: ["Turkish", "Thracian", "Grill"],
  currenciesAccepted: "TRY",
  paymentAccepted: "Cash, Credit Card",
  acceptsReservations: false,
  hasMap: SITE.mapsUrl,
  address: {
    "@type": "PostalAddress",
    streetAddress: "Karakaş, Cumhuriyet Cd. No: 7",
    addressLocality: "Kırklareli Merkez",
    addressRegion: "Kırklareli",
    postalCode: "39100",
    addressCountry: "TR",
  },
  geo: {
    "@type": "GeoCoordinates",
    latitude: 41.7351,
    longitude: 27.2252,
  },
  openingHoursSpecification: [
    {
      "@type": "OpeningHoursSpecification",
      dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"],
      opens: "09:00",
      closes: "21:00",
    },
  ],
  aggregateRating: {
    "@type": "AggregateRating",
    ratingValue: SITE.rating,
    bestRating: 5,
    worstRating: 1,
    reviewCount: SITE.reviewCount,
  },
  sameAs: [SITE.instagram, SITE.yemeksepeti],
  hasMenu: {
    "@type": "Menu",
    name: `${SITE.name} Menü`,
    url: `${SITE_URL}/#menu`,
    inLanguage: ["tr", "en", "bg", "el", "ro"],
    hasMenuSection: CATEGORIES.map((cat) => ({
      "@type": "MenuSection",
      name: cat.name.tr,
      hasMenuItem: MENU.filter((item) => item.category === cat.id).map((item) => ({
        "@type": "MenuItem",
        name: item.name.tr,
        ...(item.description ? { description: item.description.tr } : {}),
        offers: {
          "@type": "Offer",
          price: item.price,
          priceCurrency: "TRY",
          availability: "https://schema.org/InStock",
        },
      })),
    })),
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="tr" className={`${inter.variable} ${playfair.variable}`}>
      <body>
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
        <LanguageProvider>{children}</LanguageProvider>
        <Analytics />
      </body>
    </html>
  );
}
