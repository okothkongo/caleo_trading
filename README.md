# CALEOT TRADING

Frontend-only online liquor store for Nairobi. Built with Next.js 16 (App Router, Cache Components), React 19, Tailwind CSS v4, zustand and lucide-react. Mobile-first.

## Run

```bash
npm install
npm run dev     # http://localhost:3000
npm run build && npm start
```

## Where things live

| What | Where |
| --- | --- |
| Store name, phone, WhatsApp, hours, delivery areas | `lib/site.ts` |
| Products (prices, sizes, offers, tags) | `lib/data/products.ts` |
| Categories | `lib/data/categories.ts` |
| Theme colours and fonts | `app/globals.css` (`@theme`) |
| Product photos | `public/images/photos/*.jpg` |
| Placeholder art (products without a photo) | `public/images/products/<category>.svg` |

The cart and the 18+ age confirmation are saved in the browser's localStorage. Checkout is a disabled placeholder until a backend is chosen.

## Adding product photos

1. Put the photo in `public/images/photos/`.
2. On the product in `lib/data/products.ts`, set `image: "/images/photos/<file>.jpg"`.
3. Optional: `imagePosition: "30% 50%"` (CSS object-position) frames the bottle when the photo is cropped to the 3:4 card. For a photo showing several bottles, `imageFocus: { x, y, zoom }` zooms into one of them.

Products without `image` fall back to the category placeholder SVG.
