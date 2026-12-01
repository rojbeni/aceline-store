**Still open:**
- **#1 and #2 product data (Medusa admin):** set `metadata.condition` and the spec fields on each product, and rename the "Shirt" category.
- **#4 password form:** already hidden on the profile page (commented out), so nothing visible to fix.
- **#7 server-side filtering and pagination:** filters still cover the first 100 products only.
- **#8 collection links:** "Voir tout" on collection rails needs a collection page, which doesn't exist yet. Social proof needs your content.
- **#9 footer About column, FAQ and payment icons:** need pages and your payment methods.
- **#12 image sizes:** not measured.
- **#21 product page:** "Sélectionner une variante" flashes on a direct load until the client preselects the only variant. Preselect it on the server.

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
