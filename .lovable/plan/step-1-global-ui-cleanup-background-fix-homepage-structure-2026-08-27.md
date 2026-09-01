# Step 1 — Global UI Cleanup, Background Fix & Homepage Structure

## 1. Remove the floating toggle
Delete the floating motion/settings button (bottom-right) from the homepage and all page layouts, and remove the dev performance overlay chip. Parallax scrolling itself stays exactly as it is — only the on-screen icon goes. The WhatsApp floating button stays.

## 2. Seamless background (no grid lines)
Remove the boxy grid-line overlays from the global theme utilities so every section renders a single continuous surface: deep charcoal with a soft reddish/amber gradient glow, no repeating lines, no visible seams between sections. Applies to the homepage, brand pages, and detail pages.

## 3. Homepage category layout
Revert the machinery categories from the 2/4-column tile grid to premium full-width, single-column cards stacked vertically: large image panel, category name, short description, and the brand chips that link to `/machinery/:category/:brand`. Alternating image/text sides on desktop for a magazine feel; stacked on mobile.

## 4. Spare parts
- Delete the "4×4 Offroad Kit / Outdoor Accessories" section and the hardcoded accessory cards (roof tent, recovery gear, camping furniture, fridge) from the homepage.
- Replace them with a live "Machinery Spare Parts" section that pulls published products in the existing `machinery-spare-parts` category from the database, so the admin can upload engines, hydraulics and parts with photos.
- Each card shows image, title, key specs, and an "Enquire on WhatsApp" button (+968 9867 5132) — no cart anywhere.
- Section hides itself gracefully while empty until the admin uploads stock.

## Technical notes
- Remove `ParallaxToggle` and `PerformanceOverlay` usages from `src/pages/Index.tsx` and `src/components/layout/PageLayout.tsx`, then delete the components; keep `useMobileParallax`/`useScrollParallax`.
- In `src/index.css`, strip the `::before`/`::after` grid-line layers from `.section-theme` and `.page-theme-bg` and align them with `.section-seamless` gradient tokens.
- Rework `src/components/adnex/MachinerySection.tsx` grid to a single-column full-width card list.
- Add `fetchProductsByCategory(categorySlug)` to `src/lib/catalog.ts` (same slug-insensitive matching as `fetchBrandProducts`) and a new `SparePartsSection` component using `ProductCard` + `EnquireButton`; remove `OffroadKitSection` and the accessories block from `Index.tsx`; drop the now-unused asset imports.
- No schema changes needed — `machinery-spare-parts` already exists as an admin category option.
