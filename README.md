# BADAM'S — Furniture for a Better Life

Luxury 3D-inspired furniture showroom website for **BADAM'S Furniture Store** (Vizianagaram, Andhra Pradesh, India), built with React, Vite, Tailwind CSS, Framer Motion, and Supabase.

## Features

- **Brand Identity & Design System**: Dark walnut and obsidian surfaces (`#090705` / `#17100A`), champagne gold and amber accents (`#D4AF6A` / `#F3DCA4`), ivory typography, `Cormorant Garamond` headings, `Plus Jakarta Sans` body text, and a custom armchair monogram logo.
- **Cinematic Hero**: Full-screen living room visual with Ken Burns motion, desktop mouse parallax, gold light-trail canvas particles, and responsive CTAs.
- **Six Curated Categories**: Living Room, Bedroom, Dining Room, Storage, Office, and Home Furniture & Decor.
- **53-Product Interactive 3D Catalogue**: Unique local photography for every product, hover 3D tilt (desktop pointer devices), finish swatches, animated category filters, live search (`Ctrl+K`), sorting, and WhatsApp enquiry links.
- **Product Detail & 3D/360° Studio Modal**: Drag-to-tilt studio view (supports multi-angle 360° frames via `product.angles[]`), zoom controls, finish tone preview, specs, and a Supabase-backed callback form. Opens as a bottom sheet on mobile devices.
- **Mobile & Desktop Responsive**: Safe-area insets (`viewport-fit=cover`), `100dvh` layout, slide-over mobile drawer with Call/Search/WhatsApp actions, touch-friendly controls, swipeable gallery carousel, and lightbox view.
- **Supabase Backend Integration**:
  - Reads categories and products from `public.badams_categories` and `public.badams_products` with automatic local fallback.
  - Saves consultation and product callback requests into `public.badams_enquiries` (RLS enabled, `INSERT`-only for anonymous clients).

## Local Development

```bash
npm install
npm run dev
```

Build and type-check:

```bash
npx tsc --noEmit
npm run build
```

## Environment Variables

Copy `.env.example` to `.env` and fill in your Supabase project details:

```env
VITE_SUPABASE_URL=https://your-project-ref.supabase.co
VITE_SUPABASE_PUBLISHABLE_KEY=sb_publishable_your_key_here
```

## Supabase Database Setup

1. Run [`supabase/migrations/20261230_create_badams_showroom_schema.sql`](supabase/migrations/20261230_create_badams_showroom_schema.sql) to create the `badams_*` tables, indexes, trigger, and RLS policies.
2. Run [`supabase/seed_badams.sql`](supabase/seed_badams.sql) in the **Supabase SQL Editor** to populate all 6 categories and 53 products.
3. Update showroom contact info (`phoneDisplay`, `whatsappNumber`, `email`, `address`) in [`src/config/brand.ts`](src/config/brand.ts) and verified INR prices in [`src/data/products.ts`](src/data/products.ts) / `public.badams_products`.
