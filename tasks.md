# Aceline Store — Design Tasks

Second design review, 2026-12-01. It covers the storefront **after** the redesign in `redesign-tasks.md`. That redesign was checked in the browser at 1568px (desktop) and 375px (mobile) on a production build against the live catalog: 44 products in 3 categories (Chaussures, Sac à dos, Shirt).

Order and checkout pages could not be viewed without placing an order, so those findings come from the code only.

Priority: **P0** = broken, misleading or inaccessible · **P1** = conversion and consistency · **P2** = polish

---

## Status (updated 2026-12-01)

**Done in code:** #1 copy and hero CTAs · #2 sole-wear spec fields · #3 single-value options · #4 translations, 404 pages, onboarding box removed · #5 order confirmation · #6 option buttons, "150 DT" price format, sold-out state · #7 bottom-sheet filters, size first, empty results · #8 category tile grid · #9 returns link in cart · #10 preset removed, lint guard, heading scale · #11 mobile top bar, locale pickers · #12 image priority (already correct).

**Still open:**
- **#1 and #2 product data (Medusa admin):** set `metadata.condition` and the spec fields on each product, and rename the "Shirt" category.
- **#4 password form:** already hidden on the profile page (commented out), so nothing visible to fix.
- **#7 server-side filtering and pagination:** filters still cover the first 100 products only.
- **#8 collection links:** "Voir tout" on collection rails needs a collection page, which doesn't exist yet. Social proof needs your content.
- **#9 footer About column, FAQ and payment icons:** need pages and your payment methods.
- **#12 image sizes:** not measured.

---

## Third review: interaction and motion (2026-12-01)

Checked on `localhost:8000/tn` (dev build, 1568px): home → store → product → add to cart → cart drawer, plus the motion code. Mobile was not re-checked because the window could not be resized. #13–#21 continue the numbering below.

**Status (updated 2026-12-01):** all code items in #13–#20 and the P2 table are done and checked in the browser, except the carousel dot (skipped, see the table). Still open: assign the 17 uncategorised products in the admin (#19) and #21 (new).

Motion basics are already solid: custom curves (`--ease-out`, `--ease-drawer`) in tokens, hover effects behind `@media (hover:hover)`, drawers exit faster than they enter, a global `prefers-reduced-motion` rule, and no `transition: all` in the stylesheet. The remaining issues are about **feedback** (what happens right after a click) and a few leftovers.

### P0

#### 13. Homepage rails mark every product "VENDU"
The first 4 "Nouveautés" cards all show **VENDU**, but the same products are for sale on `/store`. The rails pass `fields: "*variants.calculated_price"`, and that **replaces** the default field list in `listProducts`. As a result, `inventory_quantity` is missing and `isProductSoldOut()` treats every tracked variant as 0 stock. The same override also drops `metadata` (condition chip) and `options` (hover sizes).
- [x] Remove the `fields` override in `home/components/featured-products/product-rail/index.tsx:19` and `home/components/new-arrivals/index.tsx:27`, or append to the defaults instead of replacing them.
  *Done: both overrides removed; the rails now get stock, metadata and options.*
- [x] Hide sold items from the "Nouveautés" rail, or move them to the end. The homepage should not open with sold stock.
  *Done: sold pieces are moved to the end of "Nouveautés".*

### P1: Feedback after a click

#### 14. Clicking a product gives no feedback
`store`, `cart`, `account` and `order` have a `loading.tsx`, but `products/[handle]` does not. In dev, clicking a card left the store page frozen for more than 1s with no sign that anything happened.
- [x] Add `app/[countryCode]/(main)/products/[handle]/loading.tsx` with a gallery and info skeleton (the skeleton components exist already).
  *Done: the skeleton follows the product template grid.*
- [x] Add a press state to product cards: `active:scale-[0.98] transition-transform duration-150 ease-out` on the card link.

#### 15. Store sidebar and header shift after hydration
On first paint the filter card shows only "Catégorie". "Prix" and "Taille" appear a moment later and push content down. In the header, the theme toggle and the locale labels ("Langue :", "Livraison vers :") also appear empty first.
- [x] Render the filter groups on the server, or reserve their height with a skeleton.
  *Done: the option groups and price bounds are computed from the server-fetched first page (`getOptionGroups`/`getPriceBounds` in `paginated-products.tsx`), on both the store and category pages.*
- [x] Render the locale pickers' current values on the server. The theme toggle already reserves its 44px slot, so it's fine.
  *Done: the current value is derived during render instead of in a `useEffect`.*

#### 16. Add to cart: loading state and drawer content
- [x] While the item is being added, the button turns olive and its label disappears, but no spinner showed in the screenshot. Check the `Spinner` colour against `bg-primary` (`ui/index.tsx:145`). A blank button reads as broken.
  *Done: the cause was `disabled:opacity-50` fading the spinner along with the button. A loading button now stays at full opacity.*
- [x] Cart drawer line: **"Variant: Asics / 47"** is in English and hard-coded (`common/components/line-item-options/index.tsx:21`). Show "Taille : 47" (the brand is already in the title).
  *Done: it shows translated option names without Brand, e.g. "Taille : 47". The cart and order queries now expand `items.variant.options.option`.*
- [x] Hide "Quantité: 1" for single-piece items, or at least use the French spacing "Quantité : 1".
  *Done: the quantity is shown only when it is above 1, with the French spacing.*

#### 17. Scrims blur the whole page
The cart drawer, modal and mobile actions place `backdrop-blur-sm`/`-md` over the full viewport. It costs GPU on low-end phones (most of the audience), and it blurs the product the shopper just added, which is the one thing they want to keep seeing.
- [x] Use a plain `bg-black/50` scrim. Keep blur only on small floating controls (carousel arrows).
  *Done: blur removed from the cart drawer, modal, mobile actions and the lightbox (which was 95% opaque anyway).*

### P1: Visual consistency

#### 18. Product-page trust cards are too narrow
The 3 cards under "Ajouter au panier" sit in 3 columns about 130px wide, so "Une question sur cet article ?" wraps onto 4 lines.
- [x] Turn them into a stacked list (icon, title, one line of detail), or use 3 columns only when the info column is at least 480px wide.
  *Done: one bordered list with dividers.*

#### 19. Category tiles and homepage headings
- [x] Tiles are text only. Add each category's lead product photo, like the hero tiles. Two tiles have "1 produit" each but get the same weight as "Chaussures" (25).
  *Done: each tile uses the photo of the category's first product that has one, under a dark gradient, with press feedback.*
- [ ] Counts add up to 27, while `/store` shows 44 products, so 17 products have no category. Assign them in the admin.
- [x] "Acheter par catégorie" and "Nouveautés" use the sans font, while the hero and the store title use the uppercase display font. Pick one style for section headings (see #10 heading scale).
  *Done: section headings use the uppercase display font.*

#### 20. Badges that say nothing
Every store card carries "Pièce unique". When everything is unique, the badge is noise and it competes with the badges that matter ("Dernière pièce", "Vendu", condition).
- [x] Drop it from the cards and say it once in the trust strip ("Chaque article est une pièce unique").
  *Done: the badge is removed from the cards. The trust strip line is not added yet; it needs your copy.*
- [x] Use sentence case in French: "Toutes les catégories", not "Toutes Les Catégories".
  *Done: removed `capitalize` from `filter-chip-group`, so category names also keep their own casing ("Sac à dos").*

### P2: Motion details

| Before | After | Why |
| --- | --- | --- |
| Accordion `MorphingTrigger`: `duration-300` with no transition property, rotating and moving `left`/`right` (`accordion/index.tsx:93-94`) | `transition-transform duration-200 ease-out`, and draw the plus sign with `rotate`/`scale` only | A duration with no property means `transition-property: all`. `left`/`right` animate layout, not the compositor |
| Hero CTA arrow `group-hover:translate-x-1` (`hero/index.tsx:94`) | `[@media(hover:hover)]:group-hover:translate-x-1 duration-150 ease-out` | Without the hover guard, the arrow stays shifted after a tap on touch screens |
| Base `transition` timing = Tailwind default `cubic-bezier(0.4,0,0.2,1)`; buttons use `duration-200` for `active:scale-[0.98]` | Set `transitionTimingFunction.DEFAULT: "var(--ease-out)"` and press feedback to `duration-150` | 60+ elements still use the weak default curve; press feedback should feel instant |
| `mobile-actions.tsx:69` enter `ease-in-out duration-300` | `ease-out duration-200` | Entering elements use ease-out; ease-in-out feels slow at the start |
| `option-select.tsx` `transition-colors duration-200 ease-in-out`, no press state | `transition-[color,background-color,border-color,transform] duration-150 ease active:scale-[0.97]` | Hover colour changes use `ease`; size buttons are pressed often and need feedback |
| Free-shipping bar animates `width` (`free-shipping-price-nudge/index.tsx:178,254`) | Full-width bar with `origin-left` and `transform: scaleX(pct)` | `width` triggers layout on each frame; `transform` runs on the compositor |
| Carousel dot `transition-[width,background-color]` (`carousel/index.tsx:269`) | Fixed-width pill with `scaleX` on the active dot | Same reason, lower stakes |
| Theme toggle: `body` fades over 200ms, but cards and borders switch instantly | Disable transitions for one frame while the theme switches (add a `.no-transitions` class to `<html>`, apply the theme, remove the class on the next `requestAnimationFrame`) | A half-faded body behind instantly switched cards looks broken; an instant switch reads as intentional |
| Product cards: hover zoom only | Add `active:scale-[0.98]` on the card (see #14) | Every pressable element needs press feedback |

**P2 status:** all rows are done except the **carousel dot**, which was skipped on purpose. `scaleX` would also stretch the dot's rounded ends, and a 1.5px-high dot gives too little to gain. The free-shipping nudge now uses one track with a `scaleX` fill instead of two flex bars.

#### 21. Product page: "Sélectionner une variante" flashes on load (new)
Found while checking the fixes. On a direct load, the buy button reads "SÉLECTIONNER UNE VARIANTE" (disabled) until the client adds `?v_id=` and preselects the only variant. It then switches to "AJOUTER AU PANIER".
- [ ] Preselect the variant on the server when the product has one variant (or when every option has one value), so the first HTML already shows "Ajouter au panier".

---

## Where things stand

The shopping path (home → store → product → cart) is now in good shape:
- It works in both themes, with consistent tokens and a clear brand look.
- The resale trust cues are in place.
- No horizontal scroll at 375px.
- Touch targets are 44px.

What's weak now is everything **around** that path:
1. **The copy doesn't match the catalog.** The site talks about rackets everywhere, but sells almost only shoes.
2. **The account, order and 404 pages were never redesigned.** They still carry Medusa starter text in English.
3. **The trust features are empty until the product data is filled in.** Condition grades and specs are blank today.

---

## P0 — Fix first

### 1. The copy promises rackets the store doesn't sell
There is no rackets category; 25 of 44 products are shoes. Yet these all lead with rackets:
- the hero headline and its primary CTA, which falls back to "Découvrir" because no rackets category exists
- the search placeholder ("Une raquette…")
- the inspection text ("cadre, cordage, grip")
- the Philosophy section

Shoppers who come for rackets bounce, and shoe shoppers don't feel addressed.
- [ ] Rewrite the hero, philosophy and inspection copy around **shoes first**, gear second. Add rackets back once that category exists.
- [ ] Make the hero CTAs data-driven: the 2 categories with the most products, not a regex on "raquette" / "chaussure" (`home/components/hero/index.tsx`).
- [ ] Change the search placeholder to "Une chaussure, une marque, une taille…".
- [ ] Rename the **"Shirt"** category to French ("T-shirts" / "Textile") in the Medusa admin.

### 2. Condition grades and specs are invisible
The UI is built, but no product has `metadata.condition` or spec fields. So today:
- product cards show no condition chip
- the product page shows only the inspection box
- the "Informations produit" tab falls back to "ask us on WhatsApp"

Admin tasks for every product:
- [ ] **Condition:** `condition` = `like_new` | `very_good` | `good` | `fair` (or `new`).
- [ ] **Shoes:** `shoe_size`, `court_surface` (Terre battue / Dur / Toutes surfaces), `model_year`.
- [ ] **Code:** add an `insole_wear` and `outsole_wear` spec for shoes (`product-tabs/index.tsx` `SPEC_FIELDS`). For used shoes, sole wear is the #1 question.

### 3. Single-value options shown as choices
On the product page, "CHOISIR MARQUE" offers a single button ("Asics"). It's not a choice: it adds a decision step and a tap on mobile.
- [ ] Hide options with only one value in `product-actions/index.tsx`. Preselect them silently and show them as text ("Marque : Asics") if you want to keep the info.
- [ ] Longer term, move **Brand** from a variant option to product metadata or a collection. It is not a variant.

### 4. Account, order and 404 pages are untranslated and unstyled
They still read like the Medusa starter: English text, generic layout, no brand.

**Untranslated strings:**
- `account/components/account-nav`: "Log out"
- `overview`: "Recent orders", "Date placed", "No recent orders"
- `address-card/add-address`, `edit-address-modal`, `profile-name`, `profile-billing-address`: all field labels ("First name", "Postal code"…) and headings
- `profile-password`: "The password is not shown…"
- `order/components/help`: "Need help?"
- `order/templates/order-details-template`: "Order details"
- both `not-found.tsx` files: "Page not found", "Go to frontpage"
- `account-info`: the generic error text

**Code fixes:**
- [ ] Pass every one of those strings through `t()` and add the French translations.
- [ ] **Password change does nothing.** `profile-password` only logs "not implemented". Remove the form, or replace it with a "Mot de passe oublié ? Réinitialiser" link. A form that silently does nothing is worse than none.
- [ ] Delete `order/components/onboarding-cta` (emoji, "Complete setup in admin") and its import in `order-completed-template.tsx`.
- [ ] **Redesign the 404 page** with the empty-cart pattern: icon, short French message, primary CTA to `/store`, and the category tiles. Remove the duplicate `app/not-found.tsx` content, or make one reuse the other.

---

## P1 — Conversion and consistency

### 5. Order confirmation is the last impression
`order/templates/order-completed-template.tsx` is still a long plain stack: thank you, details, summary, items, totals, shipping, payment, help.
- [ ] **Top:** a confirmation header with a check icon, "Merci !" in the display font, the order number, and the email the receipt went to.
- [ ] **"What happens next":** a 3-step timeline: Préparation (J+0–1) › Expédition › Livraison sous 2 jours. Pull the timings from `SHIPPING_POLICY`.
- [ ] **WhatsApp button:** "Une question sur ma commande" linking to `WHATSAPP_URL` with the order number prefilled.
- [ ] **Layout:** items and totals in a summary card on the right on desktop, like the cart.
- [ ] **CTA:** "Continuer mes achats" button at the end.

### 6. Product page details
- [ ] **Option buttons:** they are `h-9` (36px) and still grow on hover (`hover:scale-[1.02]`, `option-select.tsx`). Make them `min-h-[44px]` and drop the scale.
- [ ] **Price format:** "À partir de TND 150.000" reads like 150 thousand to many shoppers. Format TND as **"150 DT"** (or "150,000 DT"). Drop "À partir de" when every variant costs the same, which is the case for single-piece resale.
- [ ] **Out of stock:** when a product is sold out, say so at the top of the product info ("Vendu") and dim the gallery. Point to "Vous aimerez aussi" instead of leaving a grey disabled button as the only signal.
- [ ] **Photo order:** the gallery holds up to 18 photos in upload order. Put the wear-detail shots (sole, heel, insole) right after the hero shot, and add captions with the image `alt`/metadata ("Semelle", "Talon").

### 7. Store and category: remaining from the first redesign
- [ ] **Pagination:** filtering runs on the first 100 products only. Move option and price filters server-side, and add "Charger plus" or pagination before the catalog passes 100 items.
- [ ] **Mobile filters:** today they are a collapsible card at the top. Make it a full-height bottom sheet with an "Afficher N produits" button, so products stay above the fold.
- [ ] **Empty search results:** reuse the empty-state pattern ("Aucun résultat pour « x »", suggestions, category chips) instead of the plain "No products found" box.
- [ ] **Shoe size:** sizes are the most-used filter for shoes. Show the size chips first and open by default; collapse Brand and Colour.

### 8. Homepage: remaining from the first redesign
- [ ] **Collection rails:** "Voir tout" still points to `/store`. Link it to the collection page.
- [ ] **Category tiles:** 3 categories in a 4-column grid leave an empty slot on desktop. Match the column count to the category count (`grid-cols-3` when there are 3), or add a 4th "Tout voir" tile.
- [ ] **Social proof** (needs your content): 3–6 WhatsApp or Facebook customer messages, a "X paires vendues" counter, and a "Comment on inspecte" section with real photos of the 20-point check.

### 9. Footer and cart: remaining from the first redesign
- [ ] **Footer About column:** "Notre inspection", "Guide des états" (the condition scale from `CONDITION_GRADES`), FAQ. This needs those pages; the condition guide can be generated from the existing data.
- [ ] **Payment and delivery:** add icons for the methods you actually accept (cash on delivery? card?) to the footer and to the cart reassurance block. Mention cash on delivery near "Ajouter au panier" if you offer it; it is a major trust factor in Tunisia.
- [ ] **Cart:** make the "10 jours pour retourner" line a link to `/livraison-retours`.

---

## P2 — Polish

### 10. Design system cleanup
- [ ] **Drop `@medusajs/ui-preset`** from `tailwind.config.js`. No `ui-*` classes remain, and keeping it ships unused CSS variables and shadows (`shadow-borders-*` is still used in `common/components/radio`, so migrate that first).
- [ ] **Lint guard:** add a rule (ESLint `no-restricted-syntax` on className strings, or a CI grep) that rejects `bg-white`, `text-black` and `gray-*` / `neutral-*` in `src/modules`. Exempt `shipping/free-shipping-price-nudge`, or migrate it too.
- [ ] **Heading scale:** define one, e.g. `display` (font-display uppercase 5xl/7xl), `h1` 4xl, `h2` 2xl/3xl, `h3` xl, `body` base, `small` sm, `caption` xs. Replace the remaining `text-2xl-semi`, `text-3xl-regular`, `text-xl-semi` in the account and order pages.
- [ ] **Neon glow:** keep it on the hero CTA only. Remove the unused `.neon-glow` usages elsewhere, if any come back.

### 11. Header and top bar
- [ ] **Top bar on mobile:** at 375px it costs 36px of every screen and the flags carry no label. Hide it on mobile (phone and WhatsApp are already in the footer and the product trust strip), or merge it into the menu.
- [ ] **Country/language selectors:** the flag-only triggers need visible text or an `aria-label` ("Langue : Français", "Livrer vers : Tunisie").
- [ ] **Category menus:** check that the mega-menu triggers (Chaussures, Sac à dos, Shirt) work with the keyboard: Enter opens them, Escape closes them, and `aria-expanded` is set. Not tested in this review.

### 12. Performance
- [ ] **Hero images:** the 3 hero tiles use the product thumbnails as uploaded (file sizes not measured). Check the transfer size in DevTools, make sure `next/image` optimization is active for the backend image host, and set `quality={70}` if they are heavy.
- [ ] **Gallery thumbnails:** the product page renders all 18 at once. Lazy-load beyond the first 6 (`loading="lazy"` is the `next/image` default; check `priority` is only on the first slide).

---

## Suggested order
0. ~~#13–#20~~ done. Next: **#21** (variant flash on the product page).
1. **#1 and #2:** copy and product data. No design work, biggest trust win.
2. **#3 and #4:** quick code fixes.
3. **#5 and #6:** order confirmation and product page.
4. **#7:** server-side filtering and pagination (largest engineering item).
5. **#8, #9:** need your content (testimonials, payment methods, FAQ).
6. **#10–#12:** polish.

## Checklist for each task
- [ ] Light and dark mode checked
- [ ] Every string through `t()`, with a French translation
- [ ] 375px with no horizontal scroll; touch targets ≥ 44px
- [ ] No raw `white` / `black` / `gray-*` classes
- [ ] Keyboard focus visible
