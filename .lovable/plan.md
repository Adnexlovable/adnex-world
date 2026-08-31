# Step 1: PWA Safe-Area Header, Full-Width Mobile Cards, Smooth Back Navigation

## 1. iOS PWA safe-area header
The header is fixed at the top with no safe-area padding, so in standalone mode on iOS it sits under the status bar / dynamic island (`viewport-fit=cover` and `black-translucent` are already set in index.html, which makes the content run to the very top edge).

- Add safe-area top padding to the fixed header so its content starts below the status bar, with at least 12px extra clearance.
- Keep the existing scrolled/unscrolled behaviour, but base the vertical padding on top of the safe-area inset instead of replacing it.
- Apply the dark translucent treatment (`bg-neutral-950/95`, blur, border, `z-50`) consistently so the strip behind the status bar is never transparent.
- Verify the logo, the ع / EN language toggle, and the hamburger button are all fully tappable below the inset.
- Also pad the mobile drawer so it opens below the shifted header.

## 2. Full-width mobile cards and hero spacing
- Homepage machinery/cars sections: reduce the horizontal container padding on mobile to `px-3` (keeping `sm:px-6`) so cards fill the viewport minus roughly 12px per side; remove leftover narrow-width constraints (e.g. the `max-w-md` header block on the category page) that make content look pinched.
- Cards themselves stay full width of that container on mobile and keep the existing desktop grid.
- Remove the dead vertical gap between the hero and the section below it by trimming the top padding of the first section after the hero on mobile, so the machinery flow starts immediately after the hero without an empty band.

## 3. Context-aware back navigation
Back buttons currently link to hardcoded routes (`/#machinery`, `/#cars`), which reloads the homepage at the top and drops any brand tab state.

- Add a small shared "back" helper/hook that calls `navigate(-1)` when the user arrived from within the app (detected via history state / location key), and falls back to the hardcoded hash route otherwise (direct link, refresh, external entry).
- Use it for "Back to Machinery" (category, brand, showcase detail pages) and "Back to Cars" (brand detail).
- Keep the visible label and breadcrumb links unchanged; only the click behaviour changes so the browser restores the previous scroll position and selected tab.

## Technical notes
- Files touched: `src/components/adnex/Header.tsx`, `src/pages/Index.tsx`, `src/components/adnex/MachinerySection.tsx`, `src/components/adnex/CarsSection.tsx`, `src/pages/MachineryCategoryDetail.tsx`, `src/pages/MachineryBrandDetail.tsx`, `src/pages/BrandDetail.tsx`, `src/pages/ShowcaseDetail.tsx`, plus a new `src/hooks/useSmartBack.ts`.
- Safe-area handled with `env(safe-area-inset-top)` via arbitrary Tailwind values; no config change needed.
- No backend, data, or content changes.
