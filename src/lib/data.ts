/**
 * ═══════════════════════════════════════════════════════════════════
 * SUSHI KAMA — Central Data File
 * Edit this file to update ALL content on the website.
 * ═══════════════════════════════════════════════════════════════════
 */

// ─── Interfaces ────────────────────────────────────────────────────────────

export interface NavLink {
  href: string;
  label: string;
  labelPl: string;
}

export interface Category {
  id: string;
  name: string;
  namePl: string;
  slug: string;
  image: string;
  description: string;
  descriptionPl: string;
  priceFrom?: number;
}

export interface MenuItem {
  id: string;
  name: string;
  description: string;
  descriptionPl?: string;
  pieces?: number;
  price: number;
  image?: string;
  categoryId: string;
  isBestseller?: boolean;
  isNew?: boolean;
  isSpicy?: boolean;
  isVegetarian?: boolean;
  allergens?: string[];
}

export interface Review {
  id: string;
  author: string;
  date: string;
  rating: number;
  text: string;
  textPl?: string;
  source: string;
}

export interface SiteConfig {
  restaurantName: string;
  restaurantNameShort: string;
  tagline: string;
  taglinePl: string;
  heroTitle: string;
  heroTitlePl: string;
  heroSubtitle: string;
  heroSubtitlePl: string;
  aboutTitle: string;
  aboutTitlePl: string;
  aboutText: string;
  aboutTextPl: string;
  aboutTextExtended: string;
  aboutTextExtendedPl: string;
  ingredientsTitle: string;
  ingredientsTitlePl: string;
  ingredientsSubtitle: string;
  ingredientsSubtitlePl: string;
  address: string;
  city: string;
  postalCode: string;
  phone: string;
  email: string;
  orderUrl: string;
  googleMapsUrl: string;
  socialLinks: {
    instagram: string;
    facebook: string;
  };
}

export interface OpeningHours {
  label: string;
  labelPl: string;
  hours: string;
}

// ─── Navigation ────────────────────────────────────────────────────────────

export const navLinks: NavLink[] = [
  { href: "/", label: "Home", labelPl: "Start" },
  { href: "/o-nas", label: "About Us", labelPl: "O Nas" },
  { href: "/menu", label: "Menu", labelPl: "Menu" },
  { href: "/catering", label: "Catering", labelPl: "Catering" },
  { href: "/zamowienia", label: "Orders & Delivery", labelPl: "Zamówienia i Dostawa" },
  { href: "/kontakt", label: "Contact", labelPl: "Kontakt" },
];

// ─── Site Configuration ────────────────────────────────────────────────────

export const siteConfig: SiteConfig = {
  restaurantName: "Sushi Kama",
  restaurantNameShort: "SUSHI KAMA",
  tagline: "Authentic Japanese Cuisine in Bydgoszcz",
  taglinePl: "Autentyczna kuchnia japońska w Bydgoszczy",
  heroTitle: "Welcome to Sushi Kama",
  heroTitlePl: "Witaj w Sushi Kama",
  heroSubtitle: "Experience the best Japanese cuisine",
  heroSubtitlePl: "Doświadcz najlepszej kuchni japońskiej",
  aboutTitle: "Get to know us better",
  aboutTitlePl: "Poznaj nas lepiej",
  aboutText:
    "Sushi Kama brings together highly trained sushi masters who prepare fresh sushi from premium ingredients every day, inspired by Japanese culture and individual guest preferences.",
  aboutTextPl:
    "Restauracja Sushi Kama skupia dobrze wyszkolonych sushimasterów, którzy codziennie przygotowują sushi ze składników najwyższej jakości, inspirując się kulturą Japonii oraz indywidualnymi preferencjami klientów. Do Sushi Kama warto wpaść nie tylko na klasyczne maki, nigiri, czy obłędny tatar z łososia.",
  aboutTextExtended:
    "Every day our sushi masters surprise guests with new takes on classic dishes and create unique compositions for even the most demanding palates. We use plenty of vegetables, fresh herbs and seafood for both great taste and nutritional value.",
  aboutTextExtendedPl:
    "Każdego dnia sushimasterzy zaskoczą Państwa nową interpretacją znanych klasyków, a dla najbardziej wybrednych przygotują niepowtarzalne przysmaki według wskazówek klienta. Stosujemy mnóstwo warzyw, świeżych ziół oraz owoców morza, które dostarczają oprócz kulinarnych wrażeń również pełną gamę składników odżywczych. Unikalny klimat miejsca sprawia, że każdy znajdzie tam coś dla siebie!",
  ingredientsTitle: "Fresh ingredients, delicious meals",
  ingredientsTitlePl: "Świeże składniki, smaczne posiłki",
  ingredientsSubtitle: "only the best",
  ingredientsSubtitlePl: "tylko najlepsze",
  address: "ul. Marii Skłodowskiej-Curie 84 A",
  city: "Bydgoszcz",
  postalCode: "85-733",
  phone: "577 578 222",
  email: "kontakt@sushikama.pl",
  orderUrl: "/zamowienia",
  googleMapsUrl:
    "https://www.google.com/maps/place/Sushi+Kama+Bydgoszcz/@53.1235,18.0084,17z",
  socialLinks: {
    instagram: "https://www.instagram.com/sushi_kama_bydgoszcz/",
    facebook: "https://www.facebook.com/p/Sushi-Kama-Bydgoszcz-61577779074404/",
  },
};

// ─── Opening Hours ─────────────────────────────────────────────────────────

export const openingHours: OpeningHours[] = [
  { label: "Monday – Thursday", labelPl: "Poniedziałek – Czwartek", hours: "12:00 – 21:00" },
  { label: "Friday – Saturday", labelPl: "Piątek – Sobota", hours: "12:00 – 22:00" },
  { label: "Sunday", labelPl: "Niedziela", hours: "12:00 – 20:00" },
];

export const lunchHours: OpeningHours[] = [
  { label: "Monday – Friday", labelPl: "Poniedziałek – Piątek", hours: "12:00 – 15:00" },
];

// ─── Placeholder Images ────────────────────────────────────────────────────
// Replace with your own images in /public/images/ when ready

const IMG = {
  hero: "https://images.unsplash.com/photo-1579871494447-9811cf80d66c?w=1920&q=80",
  hero2: "https://images.unsplash.com/photo-1553621042-f6e147245754?w=1920&q=80",
  hero3: "https://images.unsplash.com/photo-1617196034796-73dfa7b1fd56?w=1920&q=80",
  about: "https://images.unsplash.com/photo-1617196034796-73dfa7b1fd56?w=800&q=80",
  about2: "https://images.unsplash.com/photo-1579871494447-9811cf80d66c?w=800&q=80",
  sushi: "https://images.unsplash.com/photo-1579871494447-9811cf80d66c?w=800&q=80",
  sets: "https://images.unsplash.com/photo-1553621042-f6e147245754?w=800&q=80",
  lunches: "https://images.unsplash.com/photo-1563245372-f21724e3856d?w=800&q=80",
  starters: "https://images.unsplash.com/photo-1546069901-ba9599a7e63c?w=800&q=80",
  soups: "https://images.unsplash.com/photo-1557872943-16a5ac26437e?w=800&q=80",
  mains: "https://images.unsplash.com/photo-1563245372-f21724e3856d?w=800&q=80",
  nigiri: "https://images.unsplash.com/photo-1617196034796-73dfa7b1fd56?w=800&q=80",
  ramen: "https://images.unsplash.com/photo-1557872943-16a5ac26437e?w=800&q=80",
  catering: "https://images.unsplash.com/photo-1553621042-f6e147245754?w=800&q=80",
};

export { IMG };

// ─── Categories ────────────────────────────────────────────────────────────

export const categories: Category[] = [
  {
    id: "tatary-salatki",
    name: "Tartares & Salads",
    namePl: "Tatary i Azjatyckie Sałatki",
    slug: "tatary-salatki",
    image: IMG.starters,
    description:
      "Salmon and tuna tartares served with additions, plus a selection of fresh Asian salads and wakame.",
    descriptionPl:
      "Tatary z łososia i tuńczyka oraz wybór azjatyckich sałatek: ogóreczki, kim-chi, edamame, wakame i colesław.",
    priceFrom: 15,
  },
  {
    id: "poke",
    name: "Poke Bowls",
    namePl: "Miski Poke",
    slug: "miski-poke",
    image: IMG.lunches,
    description:
      "Poke bowls with rice, fresh toppings and sauces: tofu, salmon, shrimp or tuna.",
    descriptionPl:
      "Miski poke na ryżu z dodatkami i sosami: tofu, łosoś, krewetka lub tuńczyk.",
    priceFrom: 40,
  },
  {
    id: "box-padthai",
    name: "Box & Pad Thai",
    namePl: "Box Krewetkowy i Pad Thai",
    slug: "box-pad-thai",
    image: IMG.mains,
    description:
      "Crispy black tiger shrimp box with sides and sauces, plus Pad Thai in three variants.",
    descriptionPl:
      "Box krewetkowy black tiger w panko z dodatkami i sosami oraz azjatycki makaron pad thai.",
    priceFrom: 43,
  },
  {
    id: "zupy-tajskie",
    name: "Thai Soups",
    namePl: "Aromatyczne Tajskie Zupy",
    slug: "aromatyczne-zupy",
    image: IMG.soups,
    description:
      "Miso soup and coconut Tom soup with tofu, salmon, chicken or shrimp.",
    descriptionPl:
      "Aromatyczne zupy: miso i tom z mleczkiem kokosowym w wariantach z tofu, łososiem, kurczakiem lub krewetką.",
    priceFrom: 16,
  },
  {
    id: "rolki-klasyczne",
    name: "Classic Rolls",
    namePl: "Rolki Klasyczne",
    slug: "rolki-klasyczne",
    image: IMG.sushi,
    description:
      "Classic hosomaki, futomaki/datemaki, california, nigiri and gunkan rolls.",
    descriptionPl:
      "Klasyczne rolki: hosomaki, futomaki/datemaki, california, nigiri i gunkan.",
    priceFrom: 17,
  },
  {
    id: "zestawy-pieczone",
    name: "Baked Sets",
    namePl: "Sushi Zestawy Pieczone",
    slug: "zestawy-pieczone",
    image: IMG.sets,
    description:
      "Baked sushi sets with selected rolls and sides.",
    descriptionPl:
      "Sushi zestawy pieczone. Cena obejmuje dodatki: pałeczki, sosy, imbir i wasabi.",
    priceFrom: 109,
  },
  {
    id: "zestawy-tempura",
    name: "Tempura Sets",
    namePl: "Sushi Zestawy w Tempurze",
    slug: "zestawy-tempura",
    image: IMG.catering,
    description:
      "Tempura-based sushi sets in three sizes.",
    descriptionPl:
      "Sushi zestawy w tempurze w trzech wariantach wielkości.",
    priceFrom: 79,
  },
  {
    id: "zestawy-mieszane",
    name: "Mixed Sets",
    namePl: "Sushi Zestawy Mieszane",
    slug: "zestawy-mieszane",
    image: IMG.about2,
    description:
      "Mixed sushi sets with assorted rolls, nigiri and gunkan.",
    descriptionPl:
      "Sushi zestawy mieszane z różnymi rolkami, nigiri i gunkan.",
    priceFrom: 58,
  },
];

// ─── Menu Items (Big Menu!) ────────────────────────────────────────────────

export const menuItems: MenuItem[] = [
  // ── TATARY I SAŁATKI ───────────────────────────────────────
  {
    id: "ts1",
    name: "Tatar z łososia",
    description:
      "Bagietka, chips krewetkowy, awokado, ogórek, majonez japoński, ikra, szczypior, limonka (120 g).",
    price: 35,
    categoryId: "tatary-salatki",
    isBestseller: true,
  },
  {
    id: "ts2",
    name: "Tatar z tuńczyka",
    description:
      "Bagietka, chips krewetkowy, awokado, ogórek, majonez japoński, ikra, szczypior, limonka (120 g).",
    price: 40,
    categoryId: "tatary-salatki",
  },
  {
    id: "ts3",
    name: "Azjatyckie ogóreczki",
    description: "Chrupiące ogórki w azjatyckiej zalewie.",
    price: 15,
    categoryId: "tatary-salatki",
    isVegetarian: true,
  },
  {
    id: "ts4",
    name: "Koreańska kiszonka kim-chi",
    description: "Pikantna kiszonka koreańska.",
    price: 19,
    categoryId: "tatary-salatki",
    isVegetarian: true,
    isSpicy: true,
  },
  {
    id: "ts5",
    name: "Fasolka edamame",
    description: "Fasolka edamame.",
    price: 17,
    categoryId: "tatary-salatki",
    isVegetarian: true,
  },
  {
    id: "ts6",
    name: "Sałatka z glonów wakame",
    description: "Sałatka z glonów wakame.",
    price: 15,
    categoryId: "tatary-salatki",
    isVegetarian: true,
  },
  {
    id: "ts7",
    name: "Azjatycki colesław z czerwonej kapusty",
    description: "Colesław w azjatyckim stylu.",
    price: 16,
    categoryId: "tatary-salatki",
    isVegetarian: true,
  },
  {
    id: "ts8",
    name: "Goma wakame",
    description: "Wakame z sezamem.",
    price: 17,
    categoryId: "tatary-salatki",
    isVegetarian: true,
  },

  // ── MISKI POKE ─────────────────────────────────────────────
  {
    id: "p1",
    name: "Poke Tofu",
    description:
      "Smażone wędzone tofu, awokado, ogórek, batat, oshinko, szczypior, sezam.",
    price: 40,
    categoryId: "poke",
    isVegetarian: true,
  },
  {
    id: "p2",
    name: "Poke Łosoś",
    description:
      "Surowy marynowany łosoś, awokado, ogórek, oshinko, goma wakame, szczypior, sezam.",
    price: 45,
    categoryId: "poke",
    isBestseller: true,
  },
  {
    id: "p3",
    name: "Poke Krewetka",
    description:
      "Krewetki ebi w panko, edamame, awokado, mango, ogórek, kiełki fasoli mung, kolendra.",
    price: 44,
    categoryId: "poke",
  },
  {
    id: "p4",
    name: "Poke Tuńczyk",
    description:
      "Surowy marynowany tuńczyk, omlet tamago, ogórek, goma wakame, oshinko, prażony migdał, szczypior.",
    price: 48,
    categoryId: "poke",
  },

  // ── BOX KREWETKOWY I PAD THAI ──────────────────────────────
  {
    id: "bp1",
    name: "Box krewetkowy (8 szt.)",
    description:
      "Krewetki black tiger w panko. Dodatki do wyboru: frytki z batata lub bagietka czosnkowa, colesław lub kiszonka z ogórków. Sosy: spicy majo + sweet chilli.",
    pieces: 8,
    price: 68,
    categoryId: "box-padthai",
    isBestseller: true,
  },
  {
    id: "bp2",
    name: "Box krewetkowy (12 szt.)",
    description:
      "Krewetki black tiger w panko. Dodatki do wyboru: frytki z batata lub bagietka czosnkowa, colesław lub kiszonka z ogórków. Sosy: spicy majo + sweet chilli.",
    pieces: 12,
    price: 99,
    categoryId: "box-padthai",
  },
  {
    id: "bp3",
    name: "Pad Thai z tofu",
    description:
      "Makaron ryżowy ze świeżymi warzywami, jajkiem i kiełkami fasoli mung.",
    price: 43,
    categoryId: "box-padthai",
    isVegetarian: true,
  },
  {
    id: "bp4",
    name: "Pad Thai z krewetkami 16/20",
    description:
      "Makaron ryżowy ze świeżymi warzywami, jajkiem i kiełkami fasoli mung.",
    price: 52,
    categoryId: "box-padthai",
  },
  {
    id: "bp5",
    name: "Pad Thai z kurczakiem",
    description:
      "Makaron ryżowy ze świeżymi warzywami, jajkiem i kiełkami fasoli mung.",
    price: 47,
    categoryId: "box-padthai",
  },

  // ── AROMATYCZNE TAJSKIE ZUPY ───────────────────────────────
  {
    id: "zt1",
    name: "Zupa Miso z tofu",
    description: "Glony wakame, ryż, kiełki fasoli mung.",
    price: 16,
    categoryId: "zupy-tajskie",
    isVegetarian: true,
  },
  {
    id: "zt2",
    name: "Zupa Miso z łososiem",
    description: "Glony wakame, ryż, kiełki fasoli mung.",
    price: 19,
    categoryId: "zupy-tajskie",
  },
  {
    id: "zt3",
    name: "Zupka Tom z krewetką",
    description:
      "Mleczko kokosowe, trawa cytrynowa, cebula, makaron ryżowy i kiełki fasoli mung.",
    pieces: 5,
    price: 34,
    categoryId: "zupy-tajskie",
  },
  {
    id: "zt4",
    name: "Zupka Tom z kurczakiem",
    description:
      "Mleczko kokosowe, trawa cytrynowa, cebula, makaron ryżowy i kiełki fasoli mung (50 g kurczaka).",
    price: 28,
    categoryId: "zupy-tajskie",
  },
  {
    id: "zt5",
    name: "Zupka Tom z tofu",
    description:
      "Mleczko kokosowe, trawa cytrynowa, cebula, makaron ryżowy i kiełki fasoli mung (40 g tofu).",
    price: 25,
    categoryId: "zupy-tajskie",
    isVegetarian: true,
  },

  // ── ROLKI KLASYCZNE ────────────────────────────────────────
  { id: "rk1", name: "Hosomaki - Krewetka tempura", description: "Rolka klasyczna.", pieces: 8, price: 21, categoryId: "rolki-klasyczne" },
  { id: "rk2", name: "Hosomaki - Łosoś pieczony", description: "Rolka klasyczna.", pieces: 8, price: 21, categoryId: "rolki-klasyczne" },
  { id: "rk3", name: "Hosomaki - Węgorz", description: "Rolka klasyczna.", pieces: 8, price: 26, categoryId: "rolki-klasyczne" },
  { id: "rk4", name: "Hosomaki - Tuńczyk", description: "Rolka klasyczna.", pieces: 8, price: 24, categoryId: "rolki-klasyczne" },
  { id: "rk5", name: "Hosomaki - Łosoś", description: "Rolka klasyczna.", pieces: 8, price: 22, categoryId: "rolki-klasyczne" },
  { id: "rk6", name: "Hosomaki - Wege", description: "Rolka klasyczna.", pieces: 8, price: 17, categoryId: "rolki-klasyczne", isVegetarian: true },

  { id: "rk7", name: "Futomaki/Datemaki - Krewetka tempura", description: "Rolka klasyczna.", pieces: 6, price: 27, categoryId: "rolki-klasyczne" },
  { id: "rk8", name: "Futomaki/Datemaki - Łosoś pieczony", description: "Rolka klasyczna.", pieces: 6, price: 26, categoryId: "rolki-klasyczne" },
  { id: "rk9", name: "Futomaki/Datemaki - Tuńczyk", description: "Rolka klasyczna.", pieces: 6, price: 31, categoryId: "rolki-klasyczne" },
  { id: "rk10", name: "Futomaki/Datemaki - Węgorz", description: "Rolka klasyczna.", pieces: 6, price: 32, categoryId: "rolki-klasyczne" },
  { id: "rk11", name: "Futomaki/Datemaki - Tilapia", description: "Rolka klasyczna.", pieces: 6, price: 27, categoryId: "rolki-klasyczne" },
  { id: "rk12", name: "Futomaki/Datemaki - Łosoś", description: "Rolka klasyczna.", pieces: 6, price: 28, categoryId: "rolki-klasyczne" },
  { id: "rk13", name: "Futomaki/Datemaki - Wege", description: "Rolka klasyczna.", pieces: 6, price: 25, categoryId: "rolki-klasyczne", isVegetarian: true },

  { id: "rk14", name: "California - Łosoś", description: "Rolka klasyczna.", pieces: 5, price: 27, categoryId: "rolki-klasyczne" },
  { id: "rk15", name: "California - Wege", description: "Rolka klasyczna.", pieces: 5, price: 24, categoryId: "rolki-klasyczne", isVegetarian: true },
  { id: "rk16", name: "California - Węgorz", description: "Rolka klasyczna.", pieces: 5, price: 31, categoryId: "rolki-klasyczne" },
  { id: "rk17", name: "California - Tilapia", description: "Rolka klasyczna.", pieces: 5, price: 26, categoryId: "rolki-klasyczne" },
  { id: "rk18", name: "California - Tuńczyk", description: "Rolka klasyczna.", pieces: 5, price: 30, categoryId: "rolki-klasyczne" },
  { id: "rk19", name: "California - Łosoś pieczony", description: "Rolka klasyczna.", pieces: 5, price: 25, categoryId: "rolki-klasyczne" },
  { id: "rk20", name: "California - Krewetka tempura", description: "Rolka klasyczna.", pieces: 5, price: 26, categoryId: "rolki-klasyczne" },

  { id: "rk21", name: "Nigiri - Węgorz", description: "Nigiri klasyczne.", pieces: 2, price: 23, categoryId: "rolki-klasyczne" },
  { id: "rk22", name: "Nigiri - Tuńczyk", description: "Nigiri klasyczne.", pieces: 2, price: 21, categoryId: "rolki-klasyczne" },
  { id: "rk23", name: "Nigiri - Łosoś", description: "Nigiri klasyczne.", pieces: 2, price: 19, categoryId: "rolki-klasyczne" },
  { id: "rk24", name: "Nigiri - Wege", description: "Nigiri klasyczne.", pieces: 2, price: 17, categoryId: "rolki-klasyczne", isVegetarian: true },

  { id: "rk25", name: "Gunkan - Tatar łosoś", description: "Gunkan klasyczne.", pieces: 2, price: 25, categoryId: "rolki-klasyczne" },
  { id: "rk26", name: "Gunkan - Tatar tuńczyk", description: "Gunkan klasyczne.", pieces: 2, price: 28, categoryId: "rolki-klasyczne" },

  // ── SUSHI ZESTAWY PIECZONE ────────────────────────────────
  {
    id: "zp1",
    name: "Akai Set",
    description:
      "Datemaki z pieczonym łososiem i sosem mango (6 szt.), futomaki z krewetką w tempurze (6 szt.), california z tilapią w tempurze w sezamie (5 szt.), hosomaki z pieczonym łososiem - rolka w panko (8 szt.) + colesław azjatycki.",
    pieces: 25,
    price: 109,
    categoryId: "zestawy-pieczone",
    isBestseller: true,
  },
  {
    id: "zp2",
    name: "Grill Set",
    description:
      "Summer roll ebi (8 szt.), california z węgorzem w tempurze obkładana awokado (5 szt.), futomaki z tilapią w tempurze (6 szt.), futomaki z surimi i warzywami - rolka w panko (6 szt.), hosomaki z ogórkiem (4 szt.), hosomaki z oshinko (4 szt.) + azjatyckie ogóreczki.",
    pieces: 33,
    price: 135,
    categoryId: "zestawy-pieczone",
  },

  // ── SUSHI ZESTAWY W TEMPURZE ──────────────────────────────
  {
    id: "ztm1",
    name: "Tempura Set I",
    description:
      "California krewetka w tempurze w sezamie (5 szt.), futomaki z batatem - rolka w migdale (6 szt.), hosomaki z oshinko - rolka w panko (4 szt.), hosomaki z kanpyo - rolka w panko (4 szt.) + fasolka edamame.",
    pieces: 19,
    price: 79,
    categoryId: "zestawy-tempura",
  },
  {
    id: "ztm2",
    name: "Tempura Set II",
    description:
      "California z tilapią w tempurze w sezamie (10 szt.), fuji special roll z tatarem z łososia (6 szt.), hosomaki z awokado - rolka w panko (8 szt.), futomaki z awokado i smażonym tofu - rolka w panko (6 szt.), futomaki z krewetką i surimi - rolka w tempurze (6 szt.) + colesław azjatycki.",
    pieces: 36,
    price: 164,
    categoryId: "zestawy-tempura",
  },
  {
    id: "ztm3",
    name: "Tempura Set III",
    description:
      "California z krewetką w tempurze obkładaną opalanym łososiem (5 szt.), california z krewetką w tempurze obkładana awokado (5 szt.), california z pieczonym łososiem w sezamie (5 szt.), fuji special roll z sałatką surimi - rolka w panko (6 szt.), hosomaki z pieczonym łososiem - rolka w migdale (8 szt.), futomaki z tatarem z tuńczyka - rolka w słoneczniku (6 szt.), futomaki z tatarem z łososia - rolka w tempurze (6 szt.) + goma wakame.",
    pieces: 41,
    price: 184,
    categoryId: "zestawy-tempura",
  },

  // ── SUSHI ZESTAWY MIESZANE ────────────────────────────────
  {
    id: "zm1",
    name: "Yama Set",
    description:
      "California z pieczonym łososiem w sezamie (5 szt.), futomaki z krewetką w tempurze obkładane łososiem (6 szt.), gunkan z tatarem z łososia (2 szt.) + fasolka edamame.",
    pieces: 13,
    price: 58,
    categoryId: "zestawy-mieszane",
  },
  {
    id: "zm2",
    name: "Kawai Set",
    description:
      "California z awokado i warzywami obkładana tuńczykiem (5 szt.), futomaki z tilapią w tempurze i warzywami (6 szt.), hosomaki z łososiem - rolka w migdale (8 szt.), fuji special roll z sałatką surimi - rolka w panko (6 szt.), nigiri z krewetką gotowaną (2 szt.), gunkan z tatarem z łososia (2 szt.) + azjatyckie ogóreczki.",
    pieces: 29,
    price: 132,
    categoryId: "zestawy-mieszane",
  },
  {
    id: "zm3",
    name: "Sumo Set",
    description:
      "Summer roll ebi (8 szt.), futomaki z pieczonym łososiem i mango (6 szt.), california z warzywami obkładana łososiem (5 szt.), california z tilapią obkładana awokado (5 szt.), fuji special roll z tatarem z łososia - rolka w panko (6 szt.), hosomaki z oshinko (4 szt.), hosomaki z ogórkiem (4 szt.), nigiri z tamago (2 szt.) + goma wakame.",
    pieces: 40,
    price: 179,
    categoryId: "zestawy-mieszane",
    isBestseller: true,
  },
];

// ─── Reviews ───────────────────────────────────────────────────────────────

export const reviews: Review[] = [
  {
    id: "r1",
    author: "Anna Kowalska",
    date: "15/01/2026",
    rating: 5,
    text: "Delicious sushi! Fresh ingredients and beautiful presentation. We will definitely come back!",
    textPl: "Pyszne sushi! Świeże składniki i piękna prezentacja. Na pewno wrócimy!",
    source: "Google",
  },
  {
    id: "r2",
    author: "Marek Nowak",
    date: "10/01/2026",
    rating: 5,
    text: "The best sushi in Bydgoszcz. Dragon Roll is an absolute must-have!",
    textPl: "Najlepsze sushi w Bydgoszczy. Dragon Roll to absolutny must-have!",
    source: "Google",
  },
  {
    id: "r3",
    author: "Katarzyna Wiśniewska",
    date: "05/01/2026",
    rating: 5,
    text: "I ordered the set for two. Huge portion and everything was delicious. I recommend the ramen!",
    textPl: "Zamówiłam zestaw dla dwojga – ogromna porcja i wszystko przepyszne. Polecam ramen!",
    source: "Google",
  },
  {
    id: "r4",
    author: "Piotr Zieliński",
    date: "28/12/2025",
    rating: 5,
    text: "Their commitment to quality is impressive. They also create a great atmosphere. You can feel the passion.",
    textPl: "Ogromną dbałość o jakość należy podziwiać. Potrafią też stworzyć nastrój. Widać pasję.",
    source: "Google",
  },
  {
    id: "r5",
    author: "Ewa Kamińska",
    date: "20/12/2025",
    rating: 5,
    text: "Ramen... I love it! I ordered Bamboo soup. Very delicate and balanced. Highly recommended :)",
    textPl: "Rameny… kocham! Zamówiłam zupkę Bamboo – mega delikatna, stonowana. Polecam :)",
    source: "Google",
  },
  {
    id: "r6",
    author: "Robert Lewandowski",
    date: "15/12/2025",
    rating: 5,
    text: "Great service and very good sushi. Excellent coconut milk soup. Highly recommended!",
    textPl: "Świetna obsługa i bardzo dobre sushi. Świetna zupka na mleczku kokosowym. Polecam gorąco!",
    source: "Google",
  },
  {
    id: "r7",
    author: "Magdalena Dąbrowska",
    date: "10/12/2025",
    rating: 4,
    text: "Good food and quick delivery. California Roll is always top quality.",
    textPl: "Dobre jedzenie, szybka dostawa. California Roll zawsze na wysokim poziomie.",
    source: "Google",
  },
  {
    id: "r8",
    author: "Tomasz Jankowski",
    date: "01/12/2025",
    rating: 5,
    text: "I haven't had sushi this good in a long time. The salmon tartare is pure poetry!",
    textPl: "Dawno nie jadłem tak dobrego sushi. Tatar z łososia to poezja!",
    source: "Google",
  },
];

// ─── Helpers ───────────────────────────────────────────────────────────────

export const getBestsellers = () =>
  menuItems.filter((item) => item.isBestseller);

export const getMenuByCategory = (categoryId: string) =>
  menuItems.filter((item) => item.categoryId === categoryId);

export const getCategoryBySlug = (slug: string) =>
  categories.find((c) => c.slug === slug);
