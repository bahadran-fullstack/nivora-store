# Nivora | نیوورا — Persian Fashion Storefront (Astro)

<div align="center">
  <img src="public/favicon.svg" width="72" alt="Nivora" />
  <br/>
  <b>بوتیک آنلاین مد و پوشاک ایرانی — ساخته‌شده با Astro</b>
</div>

A complete, production-quality **Persian (RTL) e-commerce storefront** built with **Astro 5 + TypeScript**, reverse-engineered from the UX patterns of a real Iranian fashion store ([mahootan.ir](https://mahootan.ir/)) and rebuilt under an original brand identity, **Nivora (نیوورا)**.

> ⚠️ This is a **portfolio / showcase project**: catalog data, orders and payments run fully client-side on purpose (no real payment gateway is connected), while the entire purchase journey — cart → checkout → payment → order tracking — is functional.

## ✨ Highlights

- **Astro-first architecture** — 100% static output (SSG), zero framework runtime; interactive parts are small hand-written TypeScript islands. No React/Vue runtime, no heavy libraries.
- **Real shopping flows** — mini-cart drawer, multi-step checkout (customer → address → shipping → review), shipping methods with free-shipping threshold, gift packaging, working coupon engine, order creation with structured codes + tracking.
- **Working storefront features** — live quick-search in header, real filters (category, subcategory, color, size, dual-range price, stock, sale) with URL-synced state, 5 sort modes, pagination, wishlist, recently viewed, order tracking timeline, reviews with star picker.
- **Original brand system** — warm-cream editorial palette, pine-green identity, copper accent, 8-weight Vazirmatn, consistent spacing/radius/shadow tokens (`src/styles/tokens.css`).
- **Persian craft** — full RTL layout, Persian digits & thousand separators everywhere, Jalali dates via `Intl`, Persian-IRANSher locale formatting.
- **SEO & performance** — per-page titles/descriptions, canonical URLs, Open Graph/Twitter cards, JSON-LD (`Product`, `BreadcrumbList`, `ClothingStore`, `WebSite+SearchAction`), sitemap + robots, preloaded fonts, lazy images, `prefers-reduced-motion` support, WCAG-minded semantics.

## 🗂 Pages

| Route | Purpose |
|---|---|
| `/` | Editorial hero slider, category tiles, special offers + countdown, carousels (newest/bestsellers/discounts), promo banners, trust strip, recently viewed |
| `/shop/` | Full catalog with real filters & sorting |
| `/category/[slug]/` | Category landing (women / men / kids / accessories) with subcategory chips |
| `/product/[slug]/` | Gallery with zoom, variant selection (color/size), qty stepper, tabs (description/specs/reviews), related & complementary products, sticky mobile buy bar |
| `/special-offers/` | Discount campaign + countdown |
| `/search/?q=` | Search results with suggestions |
| `/cart/` | Cart management + coupon box + free-shipping progress |
| `/checkout/` | 4-step checkout + payment gateway UI (online / card-to-card / COD) |
| `/checkout/success/` | Order receipt with code + tracking number |
| `/order-tracking/` | Order status timeline |
| `/login/` · `/register/` · `/profile/` · `/profile/orders/` | Browser-local demo accounts & orders |
| `/wishlist/` | Saved products |
| `/about/` `/contact/` `/faq/` `/terms/` `/returns/` `/shipping/` `/privacy/` | Content pages |
| `404` | Friendly not-found |

## 🧱 Architecture

```
src/
├── data/          # products (36 SKUs), categories, coupons, shipping, banners — UI is fully decoupled
├── lib/           # store.ts (localStorage state + events), shop-filter.ts, coupon-engine.ts, format.ts (fa-IR)
├── components/    # Header, Footer, MiniCart, ProductCard, HeroSlider, FilterPanel, …
├── layouts/       # Base.astro — SEO head, fonts, JSON-LD, toast root
├── pages/         # 25 routes (static, getStaticPaths driven)
└── styles/        # tokens.css (design system) · base.css · components.css · sections.css
```

State management is a single typed module (`src/lib/store.ts`) with schema-versioned `localStorage` keys (`nivora:*:v1`) and document-level events (`nivora:cart-changed`, …), so every island stays in sync without a framework.

## 🚀 Run

```bash
npm install
npm run dev        # http://localhost:4321/nivora-store/
npm run build      # static build → dist/
npm run preview
```

## 📦 Deploy (GitHub Pages)

The repo ships with `.github/workflows/deploy.yml`. Enable **Settings → Pages → Source: GitHub Actions**; pushes to `main` build and deploy automatically. The site is served at `https://bahadran-fullstack.github.io/nivora-store/` (base path is already configured in `astro.config.mjs`).

## 🎟 Demo coupon codes

| Code | Effect |
|---|---|
| `NIVORA10` | 10% (max 300,000 T) — min 500,000 T |
| `WELCOME150` | 150,000 T off — min 1,000,000 T |
| `FREESHIP` | Free shipping — min 800,000 T |
| `YALDA20` | 20% Yalda campaign (max 600,000 T) — min 2,000,000 T |

## 📄 Credits

Product & lifestyle photography is sourced via public image search and is used **for demonstration only**. Fonts: [Vazirmatn](https://github.com/rastikerdar/vazirmatn) (OFL). Built with [Astro](https://astro.build).
