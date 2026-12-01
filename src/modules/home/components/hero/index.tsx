import Image from "next/image"
import { ArrowRightMini } from "@medusajs/icons"
import { HttpTypes } from "@medusajs/types"

import { getLocale } from "@lib/data/locale-actions"
import { listProducts } from "@lib/data/products"
import { isProductSoldOut } from "@lib/util/product-options"
import { getTranslation } from "@lib/util/translations"
import ButtonLink from "@modules/common/components/button-link"
import LocalizedClientLink from "@modules/common/components/localized-client-link"
import { clx } from "@modules/common/components/ui"
import { NEW_ARRIVALS_LIMIT } from "@modules/home/components/new-arrivals"

const HERO_PRODUCTS = 3
const MIN_SECONDARY_PRODUCTS = 5

type HeroProps = {
  region: HttpTypes.StoreRegion
  /** Top-level categories, used for the two quick-entry CTAs. */
  categories: HttpTypes.StoreProductCategory[]
  /** Dev-only stand-in for the catalog (see `lib/dev/home-fixtures`). */
  catalog?: HttpTypes.StoreProduct[]
}


/**
 * Static hero: one message, two category entry points, and real stock on the
 * right — a used-gear shop sells on what is actually in the store.
 */
export default async function Hero({ region, categories, catalog }: HeroProps) {
  const locale = await getLocale()
  const t = (key: string) => getTranslation(locale, key)

  // Start after the products the "New arrivals" rail already shows, so the
  // same shoes do not appear twice one scroll apart. A small catalog falls
  // back to the newest ones.
  const pickPhotographed = (offset: number) =>
    (catalog
      ? Promise.resolve(catalog.slice(offset, offset + 12))
      : listProducts({
          regionId: region.id,
          queryParams: { limit: 12, offset, order: "-created_at" },
        }).then(({ response }) => response.products)
    )
      .then((products) =>
        products
          .filter((p) => p.thumbnail && !isProductSoldOut(p))
          .slice(0, HERO_PRODUCTS)
      )
      .catch(() => [])

  let products = await pickPhotographed(NEW_ARRIVALS_LIMIT)
  if (products.length < HERO_PRODUCTS) {
    products = await pickPhotographed(0)
  }

  // The two categories with the most stock become the entry points, so the
  // CTAs follow the catalog instead of assuming what is sold.
  const [primary, runnerUp] = [...categories].sort(
    (a, b) => (b.products?.length ?? 0) - (a.products?.length ?? 0)
  )
  // A near-empty category makes a weak second CTA — fall back to the store
  const secondary =
    (runnerUp?.products?.length ?? 0) >= MIN_SECONDARY_PRODUCTS
      ? runnerUp
      : undefined

  return (
    <section
      className="relative overflow-hidden border-b border-outline-variant bg-surface"
      aria-labelledby="hero-heading"
    >
      {/* Faint court-line grid, drawn in currentColor for both themes */}
      <div
        className="absolute inset-0 opacity-[0.04] pointer-events-none text-surface-on"
        style={{
          backgroundImage:
            "linear-gradient(currentColor 1px, transparent 1px), linear-gradient(90deg, currentColor 1px, transparent 1px)",
          backgroundSize: "48px 48px",
        }}
        aria-hidden
      />

      <div className="content-container relative grid grid-cols-1 items-center gap-12 py-14 small:grid-cols-[1.1fr_1fr] small:py-20 medium:gap-16">
        <div className="flex flex-col items-start">
          <span className="mb-5 inline-flex items-center gap-x-2 rounded-full border border-outline-variant px-3 py-1 text-small-semi text-surface-on-variant">
            <span className="h-2 w-2 rounded-full bg-accent-fg" aria-hidden />
            {t("Second-hand tennis gear · Tunisia")}
          </span>
          <h1
            id="hero-heading"
            className="font-display text-[2.5rem] font-bold uppercase leading-[0.95] text-surface-on xsmall:text-5xl small:text-6xl medium:text-7xl"
          >
            {t("Second-hand tennis shoes & gear, inspected")}
          </h1>
          <p className="mt-6 max-w-xl text-base leading-relaxed text-surface-on-variant small:text-lg">
            {t(
              "Every pair and every piece of gear is checked by our team before it is listed."
            )}
          </p>
          <div className="mt-10 flex w-full flex-col gap-3 xsmall:w-auto xsmall:flex-row">
            <ButtonLink
              href={primary ? `/categories/${primary.handle}` : "/store"}
              size="large"
              className="group px-8 dark:neon-glow"
              data-testid="hero-primary-cta"
            >
              {primary
                ? t("Shop {category}").replace(
                    "{category}",
                    primary.name.toLowerCase()
                  )
                : t("Shop")}
              <ArrowRightMini className="transition-transform duration-150 ease-out [@media(hover:hover)]:group-hover:translate-x-1 motion-reduce:transition-none" />
            </ButtonLink>
            {/* With no category, both buttons would lead to /store */}
            {primary ? (
              <ButtonLink
                href={secondary ? `/categories/${secondary.handle}` : "/store"}
                variant="secondary"
                size="large"
                className="px-8"
              >
                {secondary ? secondary.name : t("View all")}
              </ButtonLink>
            ) : null}
          </div>
        </div>

        {products.length > 0 && (
          // Mosaic for 3 photos; with fewer, equal tiles so no cell sits empty
          <ul
            className={clx(
              "grid gap-3 small:gap-4",
              products.length === 1 ? "grid-cols-1" : "grid-cols-2",
              products.length >= HERO_PRODUCTS && "grid-rows-2"
            )}
            aria-label={t("New arrivals")}
          >
            {products.map((product, i) => (
              <li
                key={product.id}
                className={
                  i === 0 && products.length >= HERO_PRODUCTS
                    ? "row-span-2"
                    : undefined
                }
              >
                <LocalizedClientLink
                  href={`/products/${product.handle}`}
                  className="group relative block h-full overflow-hidden rounded-large border border-outline-variant bg-surface-container-low focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-focus"
                >
                  <div
                    className={
                      i === 0 || products.length < HERO_PRODUCTS
                        ? "relative h-full min-h-[280px] small:min-h-[420px]"
                        : "relative aspect-square"
                    }
                  >
                    <Image
                      src={product.thumbnail!}
                      alt={product.title}
                      fill
                      priority={i === 0}
                      sizes="(max-width: 1024px) 50vw, 25vw"
                      className="object-cover transition-transform duration-300 ease-out [@media(hover:hover)]:group-hover:scale-[1.03] motion-reduce:transition-none"
                    />
                  </div>
                  <span className="absolute inset-x-0 bottom-0 truncate bg-gradient-to-t from-black/75 to-transparent p-3 pt-8 text-small-semi text-white">
                    {product.title}
                  </span>
                </LocalizedClientLink>
              </li>
            ))}
          </ul>
        )}
      </div>
    </section>
  )
}
