# Sushi Restaurant Website

A premium, dark-themed sushi restaurant website inspired by otosushi.pl. Built with Next.js 14, Tailwind CSS, Framer Motion, and Lucide React.

## Tech Stack

- **Framework:** Next.js 14 (App Router)
- **Styling:** Tailwind CSS
- **Icons:** Lucide React
- **Animations:** Framer Motion
- **Fonts:** Playfair Display (headings), Inter (body)

## Getting Started

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Order Setup (Required)

Ordering will fail until Supabase is configured.

1. Add environment variables to `.env.local`:

```bash
SUPABASE_URL=...
SUPABASE_SERVICE_ROLE_KEY=...
NEXT_PUBLIC_SUPABASE_URL=...
NEXT_PUBLIC_SUPABASE_ANON_KEY=...
```

2. In Supabase SQL Editor, run `supabase/orders.sql`.
3. Restart the app.

Notes:
- API order creation uses server-side Supabase credentials.
- `paymentMethod: "online"` is currently disabled until a payment gateway (Stripe/Przelewy24/PayU) is integrated.

## Customizing Your Data

All content is centralized in `src/lib/data.ts`. Edit this file to:

- **categories** – Menu category cards (Sushi Sets, Nigiri, etc.)
- **menuItems** – Featured/bestseller products
- **siteConfig** – Restaurant name, tagline, contact info, social links
- **openingHours** – Opening hours for the footer

Replace placeholder image URLs with your own (e.g. `/images/categories/sets.jpg` in the `public` folder).

## Project Structure

```
src/
├── app/
│   ├── layout.tsx
│   ├── page.tsx
│   └── globals.css
├── components/
│   ├── Navbar.tsx
│   ├── Hero.tsx
│   ├── AboutSection.tsx
│   ├── CategoryGrid.tsx
│   ├── FeaturedProducts.tsx
│   ├── DeliverySection.tsx
│   ├── ContactSection.tsx
│   └── Footer.tsx
└── lib/
    └── data.ts
```

## License

MIT
