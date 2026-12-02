# Alegrin · o pui de-un pui

The new site for Rotiseria Alegrin (Cristian, Brașov). Built with Next.js 16, React 19, Tailwind 4, GSAP + ScrollTrigger, Lenis and React Three Fiber.

```bash
npm install
npm run dev     # http://localhost:3000
npm run build   # every page prerenders as static
```

## Where things live

| What | File |
|---|---|
| Menu, prices, photos per item | `lib/menu.ts` (prices in bani: `3700` = 37 lei) |
| Phone, WhatsApp, address, socials | `lib/site.ts` |
| Opening hours | `lib/hours.ts` |
| Cart + WhatsApp order message | `lib/cart.ts` |
| Colours, type roles, page transition CSS | `app/globals.css` |
| Brand brief (competitor analysis, palette, type, motion) | `docs/brand-brief.md` |
| Logo vectors (traced from the original) | `lib/logo-geometry.ts`, `components/logo.tsx` |
| Food photos | `public/food/*.webp` |

## Motion

- `components/motion-scope.tsx` is the single engine. Pages mark elements with `data-flip`, `data-reveal`, `data-drop`, `data-pop`, `data-parallax` or `data-count`.
- Page changes use React `<ViewTransition>` (`components/page-shell.tsx`): the old page sinks back and the new one wipes up.
- The 3D hero (`components/home/hero-mark-3d.tsx`) loads after idle, only on capable devices. Weak phones, data saver and reduced-motion users get the flat SVG mark.
- `prefers-reduced-motion` turns all motion off.

## Ordering

There is no payment. The cart builds a WhatsApp message to the number in `lib/site.ts`, and the guest pays on pickup. Whole chickens are priced by estimated weight (4,9 lei / 100g) and weighed on pickup.

## Photos still needed

Items with no photo show a drawn placeholder labelled "Foto în curând": Sendviș, Costițe, Trenuleț, cartofi, salate, sosuri, pâine. To add one, drop a `.webp` file into `public/food/` and set `photo` on the item in `lib/menu.ts`.
