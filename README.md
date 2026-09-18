# KASTOR ENTERPRISES LLC

Contemporary industrial / modern utility retail storefront for KASTOR ENTERPRISES LLC.

Built on a reusable Next.js ecommerce engine. Brand, catalog, imagery, and visual design are specific to KASTOR.

## Contact

Email: kastorventuresllc@gmail.com

## Tech Stack

- Next.js (App Router)
- TypeScript
- Tailwind CSS v4
- shadcn/ui (Radix primitives)
- Lucide Icons
- Framer Motion
- Embla Carousel
- React Context (cart, wishlist, recently viewed)
- localStorage persistence (no backend)

## Getting Started

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

```bash
npm run build   # Production build
npm run start   # Start production server
```

## Store content

| What | Where |
|---|---|
| Company name and email | `data/company.ts` |
| Brand colors | `styles/theme.ts` + `app/globals.css` |
| Navigation & footer links | `data/navigation.ts` |
| Categories | `data/categories.ts` |
| Products | `data/products.ts` |
| Homepage content | `data/homepage.ts` |
| Testimonials | `data/testimonials.ts` |
| Logo | `public/logo/` |
| Hero images | `public/hero/` |
| Banners | `public/banners/` |
| Category images | `public/categories/` |
| Product images | `public/products/` |

## Features

- Editorial homepage with mixed layouts
- Working cart with add/remove/quantity and localStorage persistence
- Working wishlist with localStorage persistence
- Live search filtering in navbar and shop page
- Quick view modal on product cards
- Product detail page with gallery, related products, recently viewed
- Shop page with sidebar filters, sorting, and pagination
- Demo checkout and demo account
- Fully responsive (mobile, tablet, desktop)

## Checkout

Use coupon code `SAVE10` on the cart page for a 10% discount. Checkout remains a demonstration flow.

## Brand colors

- **Primary / charcoal:** `#1C1B19`
- **Accent / muted rust:** `#9A5A3C`
- **Background / warm off-white:** `#F4F1EB`
