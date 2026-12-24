import type { Localized } from "@/lib/i18n/config";

/**
 * MENU DATA — single source of truth.
 * - price: always in TRY (display currency is handled in lib/currency.ts)
 * - image: optional, put files in /public/menu/ and set e.g. "/menu/tava-ciger.jpg"
 * - Later this file can be replaced by a CMS / database without touching UI components.
 */
export type CategoryId = "soups" | "grills" | "meze" | "desserts" | "drinks";

export type MenuItem = {
  id: string;
  category: CategoryId;
  price: number;
  portion?: string;
  image?: string;
  popular?: boolean;
  name: Localized;
  description?: Localized;
};

export const CATEGORIES: { id: CategoryId; icon: string; name: Localized }[] = [
  { id: "grills", icon: "🔥", name: { tr: "Izgara Çeşitleri", en: "Grills", bg: "Скара", el: "Ψητά", ro: "Grătare" } },
  { id: "soups", icon: "🥣", name: { tr: "Çorbalar", en: "Soups", bg: "Супи", el: "Σούπες", ro: "Ciorbe" } },
  { id: "meze", icon: "🥗", name: { tr: "Mezeler", en: "Starters & Sides", bg: "Мезета", el: "Μεζέδες", ro: "Aperitive" } },
  { id: "desserts", icon: "🍮", name: { tr: "Tatlılar", en: "Desserts", bg: "Десерти", el: "Επιδόρπια", ro: "Deserturi" } },
  { id: "drinks", icon: "🥤", name: { tr: "İçecekler", en: "Drinks", bg: "Напитки", el: "Ποτά", ro: "Băuturi" } },
];

const D = {
  garnish: {
    tr: "Közlenmiş biber, domates, soğan ve ekmek ile servis edilir.",
    en: "Served with roasted pepper, tomato, onion and bread.",
    bg: "Сервира се с печена чушка, домат, лук и хляб.",
    el: "Σερβίρεται με ψητή πιπεριά, ντομάτα, κρεμμύδι και ψωμί.",
    ro: "Servit cu ardei copt, roșii, ceapă și pâine.",
  },
} satisfies Record<string, Localized>;

export const MENU: MenuItem[] = [
  // ---------- GRILLS ----------
  {
    id: "tam-tava-ciger", category: "grills", price: 500, portion: "200 gr", popular: true, image: "/menu/tava-ciger.jpg",
    name: { tr: "Tam Tava Ciğeri", en: "Pan-Fried Liver (Full)", bg: "Пържен дроб (цяла порция)", el: "Τηγανιτό συκώτι (ολόκληρη μερίδα)", ro: "Ficat la tigaie (porție întreagă)" },
    description: {
      tr: "Edirne usulü, ince doğranmış kızarmış dana ciğeri. Soğan ve kuru biber kızartması ile.",
      en: "Edirne-style thinly sliced crispy beef liver, with onion and fried dried peppers.",
      bg: "Тънко нарязан хрупкав телешки дроб по одрински, с лук и пържени сушени чушки.",
      el: "Λεπτοκομμένο τραγανό μοσχαρίσιο συκώτι αλά Αδριανούπολη, με κρεμμύδι και τηγανητές ξερές πιπεριές.",
      ro: "Ficat de vită feliat subțire și crocant, în stil Edirne, cu ceapă și ardei uscați prăjiți.",
    },
  },
  {
    id: "az-tava-ciger", category: "grills", price: 300, portion: "120 gr", image: "/menu/tava-ciger.jpg",
    name: { tr: "Az Tava Ciğeri", en: "Pan-Fried Liver (Small)", bg: "Пържен дроб (малка порция)", el: "Τηγανιτό συκώτι (μικρή μερίδα)", ro: "Ficat la tigaie (porție mică)" },
    description: {
      tr: "Edirne usulü tava ciğerin küçük porsiyonu.",
      en: "A smaller portion of our Edirne-style pan-fried liver.",
      bg: "По-малка порция от нашия пържен дроб по одрински.",
      el: "Μικρότερη μερίδα από το τηγανιτό συκώτι αλά Αδριανούπολη.",
      ro: "O porție mai mică din ficatul nostru la tigaie în stil Edirne.",
    },
  },
  {
    id: "kofte", category: "grills", price: 420, portion: "240 gr", popular: true, image: "/menu/kofte.jpg",
    name: { tr: "Köfte", en: "Grilled Meatballs", bg: "Кюфтета на скара", el: "Κεφτεδάκια σχάρας", ro: "Chiftele la grătar" },
    description: {
      tr: "El yapımı Kırklareli köftesi, kömür ateşinde. " + D.garnish.tr,
      en: "Handmade Kırklareli meatballs, charcoal grilled. " + D.garnish.en,
      bg: "Домашни кюфтета от Къркларели на дървени въглища. " + D.garnish.bg,
      el: "Χειροποίητα κεφτεδάκια Κιρκλαρελί στα κάρβουνα. " + D.garnish.el,
      ro: "Chiftele de Kırklareli făcute în casă, la grătar pe cărbuni. " + D.garnish.ro,
    },
  },
  {
    id: "karisik-kofte", category: "grills", price: 430, portion: "240 gr",
    name: { tr: "Karışık Köfte", en: "Mixed Meatballs", bg: "Микс кюфтета", el: "Ανάμεικτα κεφτεδάκια", ro: "Chiftele asortate" },
    description: {
      tr: "Farklı köfte çeşitlerinden oluşan tabak. " + D.garnish.tr,
      en: "A plate of assorted meatballs. " + D.garnish.en,
      bg: "Плато с различни видове кюфтета. " + D.garnish.bg,
      el: "Πιάτο με διάφορα είδη κεφτέδων. " + D.garnish.el,
      ro: "Platou cu chiftele asortate. " + D.garnish.ro,
    },
  },
  {
    id: "kasarli-kofte", category: "grills", price: 440, portion: "240 gr", popular: true,
    name: { tr: "Kaşarlı Köfte", en: "Meatballs with Cheese", bg: "Кюфтета с кашкавал", el: "Κεφτεδάκια με κασέρι", ro: "Chiftele cu cașcaval" },
    description: {
      tr: "Eriyen kaşar peyniri ile ızgara köfte. " + D.garnish.tr,
      en: "Grilled meatballs with melted kashar cheese. " + D.garnish.en,
      bg: "Кюфтета на скара с разтопен кашкавал. " + D.garnish.bg,
      el: "Κεφτεδάκια σχάρας με λιωμένο κασέρι. " + D.garnish.el,
      ro: "Chiftele la grătar cu cașcaval topit. " + D.garnish.ro,
    },
  },
  {
    id: "sucuk", category: "grills", price: 420, portion: "240 gr",
    name: { tr: "Sucuk", en: "Grilled Turkish Sausage", bg: "Суджук на скара", el: "Σουτζούκι σχάρας", ro: "Sucuk la grătar" },
    description: {
      tr: "Izgarada baharatlı dana sucuk. " + D.garnish.tr,
      en: "Spiced beef sausage, grilled. " + D.garnish.en,
      bg: "Пикантен телешки суджук на скара. " + D.garnish.bg,
      el: "Πικάντικο μοσχαρίσιο λουκάνικο στη σχάρα. " + D.garnish.el,
      ro: "Cârnat condimentat de vită, la grătar. " + D.garnish.ro,
    },
  },
  {
    id: "izgara-tavuk", category: "grills", price: 300, portion: "240 gr",
    name: { tr: "Izgara Tavuk", en: "Grilled Chicken", bg: "Пиле на скара", el: "Κοτόπουλο σχάρας", ro: "Pui la grătar" },
    description: {
      tr: "Marine edilmiş tavuk, ızgarada. " + D.garnish.tr,
      en: "Marinated chicken, grilled. " + D.garnish.en,
      bg: "Мариновано пиле на скара. " + D.garnish.bg,
      el: "Μαριναρισμένο κοτόπουλο στη σχάρα. " + D.garnish.el,
      ro: "Pui marinat, la grătar. " + D.garnish.ro,
    },
  },
  {
    id: "kuzu-sis", category: "grills", price: 500, portion: "220-240 gr",
    name: { tr: "Kuzu Şiş", en: "Lamb Skewer", bg: "Агнешки шиш", el: "Αρνί σουβλάκι", ro: "Frigărui de miel" },
    description: {
      tr: "Şişte kuzu eti. " + D.garnish.tr,
      en: "Cubes of lamb on a skewer. " + D.garnish.en,
      bg: "Агнешко месо на шиш. " + D.garnish.bg,
      el: "Κομμάτια αρνιού σε σουβλάκι. " + D.garnish.el,
      ro: "Cuburi de miel pe frigăruie. " + D.garnish.ro,
    },
  },
  {
    id: "kuzu-pirzola", category: "grills", price: 600, portion: "220-240 gr",
    name: { tr: "Kuzu Pirzola", en: "Lamb Chops", bg: "Агнешки котлети", el: "Αρνίσια παϊδάκια", ro: "Cotlete de miel" },
    description: {
      tr: "Kömür ızgarada kuzu pirzola. " + D.garnish.tr,
      en: "Charcoal-grilled lamb chops. " + D.garnish.en,
      bg: "Агнешки котлети на дървени въглища. " + D.garnish.bg,
      el: "Αρνίσια παϊδάκια στα κάρβουνα. " + D.garnish.el,
      ro: "Cotlete de miel la grătar pe cărbuni. " + D.garnish.ro,
    },
  },
  {
    id: "kuzu-kulbasti", category: "grills", price: 600, portion: "220-240 gr",
    name: { tr: "Kuzu Külbastı", en: "Lamb Cutlet (Külbastı)", bg: "Агнешко филе (кюлбастъ)", el: "Αρνίσιο φιλέτο (κιουλμπαστί)", ro: "Mușchi de miel (külbastı)" },
    description: {
      tr: "İnce dövülmüş kuzu eti, ızgarada. " + D.garnish.tr,
      en: "Thinly pounded lamb fillet, grilled. " + D.garnish.en,
      bg: "Тънко начукано агнешко филе на скара. " + D.garnish.bg,
      el: "Λεπτό χτυπημένο αρνίσιο φιλέτο στη σχάρα. " + D.garnish.el,
      ro: "Mușchi de miel bătut subțire, la grătar. " + D.garnish.ro,
    },
  },
  {
    id: "kuzu-lokum", category: "grills", price: 600, portion: "200-220 gr",
    name: { tr: "Kuzu Lokum", en: "Lamb Tenderloin (Lokum)", bg: "Агнешко бонфиле (локум)", el: "Αρνίσιο φιλέτο (λουκούμι)", ro: "Mușchiuleț de miel (lokum)" },
    description: {
      tr: "Kuzunun en yumuşak bölümü, lokum kıvamında. " + D.garnish.tr,
      en: "The most tender cut of lamb, melt-in-the-mouth. " + D.garnish.en,
      bg: "Най-крехката част от агнето, топи се в устата. " + D.garnish.bg,
      el: "Το πιο τρυφερό κομμάτι του αρνιού, λιώνει στο στόμα. " + D.garnish.el,
      ro: "Cea mai fragedă bucată de miel, se topește în gură. " + D.garnish.ro,
    },
  },
  {
    id: "dana-antrikot", category: "grills", price: 600, portion: "240-260 gr",
    name: { tr: "Dana Antrikot", en: "Beef Entrecôte", bg: "Телешки антрекот", el: "Μοσχαρίσιο αντρεκότ", ro: "Antricot de vită" },
    description: {
      tr: "Izgarada dana antrikot. " + D.garnish.tr,
      en: "Grilled beef entrecôte. " + D.garnish.en,
      bg: "Телешки антрекот на скара. " + D.garnish.bg,
      el: "Μοσχαρίσιο αντρεκότ στη σχάρα. " + D.garnish.el,
      ro: "Antricot de vită la grătar. " + D.garnish.ro,
    },
  },
  {
    id: "dana-bonfile", category: "grills", price: 600, portion: "220-240 gr",
    name: { tr: "Dana Bonfile", en: "Beef Tenderloin", bg: "Телешко бонфиле", el: "Μοσχαρίσιο φιλέτο", ro: "Mușchi de vită" },
    description: {
      tr: "Izgarada dana bonfile. " + D.garnish.tr,
      en: "Grilled beef tenderloin. " + D.garnish.en,
      bg: "Телешко бонфиле на скара. " + D.garnish.bg,
      el: "Μοσχαρίσιο φιλέτο στη σχάρα. " + D.garnish.el,
      ro: "Mușchi de vită la grătar. " + D.garnish.ro,
    },
  },
  {
    id: "karisik-izgara", category: "grills", price: 800, portion: "340 gr",
    name: { tr: "Karışık Izgara", en: "Mixed Grill", bg: "Микс скара", el: "Ποικιλία σχάρας", ro: "Grătar asortat" },
    description: {
      tr: "Köfte, kuzu ve tavuktan oluşan karışık ızgara tabağı. " + D.garnish.tr,
      en: "A mixed plate of meatballs, lamb and chicken. " + D.garnish.en,
      bg: "Плато с кюфтета, агнешко и пилешко. " + D.garnish.bg,
      el: "Πιάτο με κεφτεδάκια, αρνί και κοτόπουλο. " + D.garnish.el,
      ro: "Platou cu chiftele, miel și pui. " + D.garnish.ro,
    },
  },

  // ---------- SOUPS ----------
  {
    id: "mercimek", category: "soups", price: 100, image: "/menu/mercimek.jpg",
    name: { tr: "Mercimek Çorbası", en: "Red Lentil Soup", bg: "Супа от червена леща", el: "Σούπα κόκκινης φακής", ro: "Supă de linte roșie" },
    description: {
      tr: "Günlük hazırlanan kırmızı mercimek çorbası, limon ve ekmek ile.",
      en: "Red lentil soup made daily, served with lemon and bread.",
      bg: "Ежедневно приготвена супа от червена леща, с лимон и хляб.",
      el: "Σούπα κόκκινης φακής, φτιαγμένη καθημερινά, με λεμόνι και ψωμί.",
      ro: "Supă de linte roșie preparată zilnic, cu lămâie și pâine.",
    },
  },
  {
    id: "az-mercimek", category: "soups", price: 70, image: "/menu/mercimek.jpg",
    name: { tr: "Az Mercimek", en: "Red Lentil Soup (Small)", bg: "Супа от леща (малка)", el: "Σούπα φακής (μικρή)", ro: "Supă de linte (mică)" },
    description: {
      tr: "Mercimek çorbasının küçük porsiyonu.",
      en: "A small bowl of red lentil soup.",
      bg: "Малка купичка супа от червена леща.",
      el: "Μικρό μπολ σούπας κόκκινης φακής.",
      ro: "Un bol mic de supă de linte roșie.",
    },
  },

  // ---------- MEZE ----------
  {
    id: "salata", category: "meze", price: 150,
    name: { tr: "Salata", en: "Salad", bg: "Салата", el: "Σαλάτα", ro: "Salată" },
    description: { tr: "Mevsim yeşillikleri ile taze salata.", en: "Fresh seasonal salad.", bg: "Свежа сезонна салата.", el: "Φρέσκια σαλάτα εποχής.", ro: "Salată proaspătă de sezon." },
  },
  {
    id: "piyaz", category: "meze", price: 150,
    name: { tr: "Piyaz", en: "Bean Salad (Piyaz)", bg: "Боб салата (пияз)", el: "Σαλάτα φασολιών (πιγιάζ)", ro: "Salată de fasole (piyaz)" },
    description: {
      tr: "Kuru fasulye, soğan, maydanoz ve sirkeli sos ile köfte yanının klasiği.",
      en: "White beans, onion, parsley and a vinegar dressing — the classic side for meatballs.",
      bg: "Бял боб, лук, магданоз и оцетен дресинг – класическа гарнитура към кюфтета.",
      el: "Άσπρα φασόλια, κρεμμύδι, μαϊντανός και ξιδάτη σάλτσα – η κλασική συνοδεία των κεφτέδων.",
      ro: "Fasole albă, ceapă, pătrunjel și sos cu oțet – garnitura clasică pentru chiftele.",
    },
  },
  {
    id: "koyun-yogurdu", category: "meze", price: 150,
    name: { tr: "Koyun Yoğurdu", en: "Sheep's Milk Yogurt", bg: "Овче кисело мляко", el: "Πρόβειο γιαούρτι", ro: "Iaurt de oaie" },
    description: { tr: "Yöresel, kaymaklı koyun yoğurdu.", en: "Local, creamy sheep's milk yogurt.", bg: "Местно, кремообразно овче кисело мляко.", el: "Τοπικό, κρεμώδες πρόβειο γιαούρτι.", ro: "Iaurt de oaie local, cremos." },
  },
  {
    id: "cacik", category: "meze", price: 100,
    name: { tr: "Cacık", en: "Cacık (Yogurt & Cucumber)", bg: "Таратор (джаджък)", el: "Τζατζίκι", ro: "Cacık (iaurt cu castravete)" },
    description: { tr: "Yoğurt, salatalık ve nane ile.", en: "Yogurt with cucumber and mint.", bg: "Кисело мляко с краставица и мента.", el: "Γιαούρτι με αγγούρι και δυόσμο.", ro: "Iaurt cu castravete și mentă." },
  },
  {
    id: "cips", category: "meze", price: 200,
    name: { tr: "Cips (Patates Kızartması)", en: "French Fries", bg: "Пържени картофи", el: "Πατάτες τηγανητές", ro: "Cartofi prăjiți" },
    description: { tr: "Çıtır patates kızartması.", en: "Crispy fried potatoes.", bg: "Хрупкави пържени картофи.", el: "Τραγανές τηγανητές πατάτες.", ro: "Cartofi prăjiți crocanți." },
  },

  // ---------- DESSERTS ----------
  {
    id: "hayrabolu", category: "desserts", price: 100, popular: true, image: "/menu/hayrabolu.jpg",
    name: { tr: "Hayrabolu Tatlısı", en: "Hayrabolu Dessert", bg: "Десерт Хайраболу", el: "Γλυκό Χαϊράμπολου", ro: "Desert Hayrabolu" },
    description: {
      tr: "Trakya'nın meşhur peynirli şerbetli tatlısı.",
      en: "The famous Thracian syrup-soaked cheese dessert.",
      bg: "Известният тракийски сиропиран десерт със сирене.",
      el: "Το φημισμένο θρακιώτικο σιροπιαστό γλυκό με τυρί.",
      ro: "Celebrul desert tracic cu brânză, însiropat.",
    },
  },
  {
    id: "sutlac", category: "desserts", price: 100,
    name: { tr: "Sütlaç", en: "Rice Pudding", bg: "Мляко с ориз", el: "Ρυζόγαλο", ro: "Orez cu lapte" },
    description: { tr: "Fırında, tarçınlı geleneksel sütlaç.", en: "Traditional oven-baked rice pudding with cinnamon.", bg: "Традиционно печено мляко с ориз и канела.", el: "Παραδοσιακό ρυζόγαλο φούρνου με κανέλα.", ro: "Orez cu lapte tradițional, la cuptor, cu scorțișoară." },
  },

  // ---------- DRINKS ----------
  { id: "ayran", category: "drinks", price: 30, name: { tr: "Ayran", en: "Ayran (Yogurt Drink)", bg: "Айрян", el: "Αϊράνι", ro: "Ayran" } },
  {
    id: "yayik-ayran", category: "drinks", price: 50, popular: true,
    name: { tr: "Yayık Ayran", en: "Churned Ayran", bg: "Бит айрян", el: "Αϊράνι χτυπητό", ro: "Ayran bătut" },
    description: { tr: "Köpüklü, açık yayık ayranı.", en: "Frothy, traditionally churned ayran.", bg: "Пенлив, традиционно бит айрян.", el: "Αφρώδες, παραδοσιακά χτυπημένο αϊράνι.", ro: "Ayran spumos, bătut tradițional." },
  },
  { id: "kutu-kola", category: "drinks", price: 90, name: { tr: "Kutu Kola", en: "Coca-Cola (Can)", bg: "Кока-Кола (кен)", el: "Coca-Cola (κουτάκι)", ro: "Coca-Cola (doză)" } },
  { id: "sise-kola", category: "drinks", price: 50, name: { tr: "Şişe Kola", en: "Coca-Cola (Bottle)", bg: "Кока-Кола (бутилка)", el: "Coca-Cola (μπουκάλι)", ro: "Coca-Cola (sticlă)" } },
  { id: "fanta", category: "drinks", price: 90, name: { tr: "Fanta", en: "Fanta", bg: "Фанта", el: "Fanta", ro: "Fanta" } },
  { id: "sprite", category: "drinks", price: 90, name: { tr: "Sprite", en: "Sprite", bg: "Спрайт", el: "Sprite", ro: "Sprite" } },
  { id: "meyve-suyu", category: "drinks", price: 90, name: { tr: "Meyve Suyu", en: "Fruit Juice", bg: "Плодов сок", el: "Χυμός φρούτων", ro: "Suc de fructe" } },
  { id: "ice-tea", category: "drinks", price: 90, name: { tr: "Ice Tea", en: "Iced Tea", bg: "Студен чай", el: "Κρύο τσάι", ro: "Ceai rece" } },
  { id: "salgam", category: "drinks", price: 90, name: { tr: "Şalgam", en: "Şalgam (Turnip Juice)", bg: "Шалгам (сок от ряпа)", el: "Σαλγκάμ (χυμός γογγυλιού)", ro: "Șalgam (suc de nap)" } },
  { id: "soda", category: "drinks", price: 30, name: { tr: "Soda", en: "Mineral Water", bg: "Минерална вода", el: "Σόδα", ro: "Apă minerală" } },
  { id: "meyveli-soda", category: "drinks", price: 40, name: { tr: "Meyveli Soda", en: "Flavoured Mineral Water", bg: "Плодова минерална вода", el: "Σόδα με γεύση φρούτων", ro: "Apă minerală cu fructe" } },
  { id: "su", category: "drinks", price: 20, name: { tr: "Su", en: "Water", bg: "Вода", el: "Νερό", ro: "Apă" } },
];
