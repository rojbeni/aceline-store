**Still open:**
- **#1 and #2 product data (Medusa admin):** set `metadata.condition` and the spec fields on each product, and rename the "Shirt" category.
- **#4 password form:** already hidden on the profile page (commented out), so nothing visible to fix.
- **#7 server-side filtering and pagination:** filters still cover the first 100 products only.
- **#8 collection links:** "Voir tout" on collection rails needs a collection page, which doesn't exist yet. Social proof needs your content.
- **#9 footer About column, FAQ and payment icons:** need pages and your payment methods.
- **#12 image sizes:** not measured.
- [x] **#21 product page:** "Sélectionner une variante" flashed on a direct load. *Done: the starting selection (`?v_id=`, the only variant, or single-value options) is set in the initial state, so the server HTML already reads "Ajouter au panier". Products with several sizes still ask for a choice, as they should.*

---

## Fourth review: homepage (2026-12-01)

Checked on `localhost:8000/tn` at 1568px. Mobile not re-checked (window could not be resized). Motion and press feedback were already in good shape; the issues were content and repetition.

- [x] **#22 Repeated claims.** "20 points", "-60 %" and delivery/returns appeared in the trust strip, the 3-icon "Philosophy" section and the footer, with a `$` icon in a DT store. *Done: Philosophy section removed; the trust strip and footer keep the claims.*
- [x] **#23 Hero repeats the rail.** The hero showed the 3 newest products, which are also the first cards in "Nouveautés". *Done: the hero starts after the rail's 12 products, skips sold pieces, and falls back to the newest when the catalog is small.*
- [x] **#24 Thin category tiles.** Tiles read 25 / 1 / 1 produits. *Done: categories with fewer than 4 products become compact links under the tiles; a single tile spans the full width.* Data part still open: assign the 17 uncategorised products and rename "Shirt" (#1).
- [x] **#25 No size entry point.** *Done: "Acheter par pointure" row of in-stock shoe sizes with counts, linking to `/store?opt_Size=<size>`.*
- [x] **#26 Size hidden on cards.** Size only showed on hover (desktop). *Done: "Taille : 42" is always visible under the title; hover overlay removed.*
- [x] **#27 Weak hero CTA.** "Chaussures →" read as a label. *Done: "Voir les chaussures →".*
- [x] **#28 Language label.** "Français (France)" in the top bar. *Done: shows "Français"; the region is kept only when two locales share a language.*

### Stress test (break-ui, 2026-12-01)

Dev-only toggle at the bottom of `localhost:8000/tn` (`?data=worst|empty|one|huge`), fixtures in `src/lib/dev/home-fixtures.ts`. Keep them as the regression check for the homepage.

- [x] Category tile names clipped at 320px ("CHAUSSUR…"). *Smaller type below `xsmall`, `overflow-wrap:anywhere`.*
- [x] Fractional EU sizes (`42 2/3`) missing from "Acheter par pointure". *Parsed and sorted numerically; US and apparel sizes stay out.*
- [x] Hero mosaic left empty cells with 1–2 photographed products. *Equal tiles below 3.*
- [x] "1284 produits". *Locale number format: "1 284 produits".*
- [x] "Prix indisponible" larger than prices beside it. *Same `text-sm` as prices.*
- [x] Empty catalog: both hero buttons led to `/store`. *Second button hidden without categories.*
- [x] "1 disponible(s)" in size labels. *Singular/plural keys.*
- [x] Rail arrows shown with nothing to scroll. *Hidden when neither direction can scroll.*
- [x] A 0 DT price showed "Prix indisponible". *`== null` check in `getPricesForVariant`.*
- [ ] Size row counts only the first 100 products — fix with server-side filtering (#7).
- [ ] Decisions: size range on cards with more than 3 sizes; horizontal size row on mobile; "Pointure" vs "Taille" on shoe cards.

### Mobile baseline (mobile-native, 2026-12-01)

- [x] Viewport: `viewport-fit=cover`, `interactive-widget=resizes-content` (`app/layout.tsx`). This also turns on the `env(safe-area-inset-bottom)` padding that the buy bar and filter sheet already had.
- [x] `theme-color` follows the class-based theme (init script + toggle), `color-scheme` per theme.
- [x] Tailwind `hoverOnlyWhenSupported`: all 33 `hover:` rules on the homepage are now behind `(hover: hover) and (pointer: fine)`; `.performance-card:hover` gated by hand.
- [x] Global: no tap highlight, no text inflation, `touch-action: manipulation` on controls, no long-press select on buttons, 16px fields on touch (no iOS zoom).
- [x] Safe areas: `content-container` sides, cart drawer checkout footer, mobile menu footer, free-shipping nudge.
- [x] Sheets: `85dvh` / `75dvh`, `overscroll-contain` on the drawer, menu and filter lists; carousels `touch-pan-y`.
- [ ] Check on a real phone (iPhone + Android): see the list in the session notes.
