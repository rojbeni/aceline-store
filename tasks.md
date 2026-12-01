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
