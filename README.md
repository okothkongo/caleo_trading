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
| Placeholder product art | `public/images/products/<category>.svg` |

The cart and the 18+ age confirmation are saved in the browser's localStorage. Checkout is a disabled placeholder until a backend is chosen.

To use real product photos, add an `image` field to products and update `productImage()` in `lib/data/products.ts`.
