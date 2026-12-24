import type { Metadata, Viewport } from "next";
import { Inter, Playfair_Display } from "next/font/google";
import { LanguageProvider } from "@/lib/i18n/LanguageProvider";
import { SITE } from "@/lib/site";
import "./globals.css";

const inter = Inter({ subsets: ["latin", "latin-ext", "greek", "cyrillic"], variable: "--font-inter", display: "swap" });
const playfair = Playfair_Display({ subsets: ["latin", "latin-ext", "cyrillic"], variable: "--font-playfair", display: "swap" });

export const metadata: Metadata = {
  title: "Babür Restaurant — Kırklareli",
  description: "Kırklareli'nin tava ciğer, köfte ve ızgara durağı. Babür Restaurant, Cumhuriyet Cd. No:7.",
  openGraph: { title: "Babür Restaurant — Kırklareli", type: "website", locale: "tr_TR" },
};
export const viewport: Viewport = { themeColor: "#8b1e2d" };

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "Restaurant",
  name: SITE.name,
  telephone: SITE.phone,
  servesCuisine: ["Turkish", "Grill"],
  priceRange: "₺₺",
  address: {
    "@type": "PostalAddress",
    streetAddress: "Karakaş, Cumhuriyet Cd. No: 7",
    addressLocality: "Kırklareli Merkez",
    postalCode: "39100",
    addressCountry: "TR",
  },
  openingHoursSpecification: {
    "@type": "OpeningHoursSpecification",
    dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"],
    opens: "09:00",
    closes: "22:00",
  },
  aggregateRating: { "@type": "AggregateRating", ratingValue: SITE.rating, reviewCount: SITE.reviewCount },
  sameAs: [SITE.instagram],
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="tr" className={`${inter.variable} ${playfair.variable}`}>
      <body>
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
        <LanguageProvider>{children}</LanguageProvider>
      </body>
    </html>
  );
}
