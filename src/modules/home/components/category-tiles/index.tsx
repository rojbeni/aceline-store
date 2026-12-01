import Image from "next/image"
import { ArrowUpRight } from "lucide-react"
import { HttpTypes } from "@medusajs/types"

import { getLocale } from "@lib/data/locale-actions"
import { getTranslation } from "@lib/util/translations"
import LocalizedClientLink from "@modules/common/components/localized-client-link"
import { clx } from "@modules/common/components/ui"

const MIN_TILE_PRODUCTS = 4

/** Fastest route into the catalog, especially on mobile. */
export default async function CategoryTiles({
  categories,
}: {
  categories: HttpTypes.StoreProductCategory[]
}) {
  if (!categories.length) {
    return null
  }

  // A big tile that opens on one product makes the shop look empty, so thin
  // categories become compact links under the tiles instead.
  const count = (c: HttpTypes.StoreProductCategory) => c.products?.length ?? 0
  const big = categories.filter((c) => count(c) >= MIN_TILE_PRODUCTS)
  const tiles = (big.length ? big : categories).slice(0, 8)
  const links = big.length
    ? categories.filter((c) => count(c) < MIN_TILE_PRODUCTS && count(c) > 0)
    : []
  const locale = await getLocale()
  const t = (key: string) => getTranslation(locale, key)
  // "1 284 produits", not "1284 produits"
  const formatCount = (n: number) =>
    new Intl.NumberFormat(locale ?? undefined).format(n)

  return (
    <section
      className="content-container pt-12 small:pt-16"
      aria-labelledby="shop-by-category"
    >
      <h2
        id="shop-by-category"
        className="mb-6 font-display text-3xl font-bold uppercase leading-none text-surface-on md:text-4xl"
      >
        {t("Shop by category")}
      </h2>
      {/* Column count follows the number of categories so the row is full */}
      <ul
        className={clx(
          "grid gap-3 small:gap-4",
          tiles.length === 1
            ? "grid-cols-1"
            : tiles.length === 2
              ? "grid-cols-2"
              : tiles.length % 3 === 0 && tiles.length % 4 !== 0
                ? "grid-cols-2 small:grid-cols-3"
                : "grid-cols-2 small:grid-cols-4"
        )}
      >
        {tiles.map((category, i) => {
          // The category's newest photographed product stands in for a cover.
          const cover = category.products?.find((p) => p.thumbnail)?.thumbnail
          return (
          <li
            key={category.id}
            // An odd count leaves a hole in the 2-column mobile grid
            className={
              tiles.length > 1 &&
              tiles.length % 2 === 1 &&
              i === tiles.length - 1
                ? "col-span-2 small:col-span-1"
                : undefined
            }
          >
            <LocalizedClientLink
              href={`/categories/${category.handle}`}
              className={clx(
                "group relative flex h-full min-h-[140px] flex-col justify-between overflow-hidden rounded-large border border-outline-variant p-4 transition-[border-color,transform] duration-150 ease-out hover:border-accent-fg active:scale-[0.98] motion-reduce:active:scale-100 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-focus small:min-h-[200px] small:p-5",
                cover ? "bg-surface-container" : "bg-surface-container-low"
              )}
            >
              {cover ? (
                <>
                  <Image
                    src={cover}
                    alt=""
                    fill
                    sizes="(max-width: 1024px) 50vw, 33vw"
                    className="object-cover transition-transform duration-300 ease-out [@media(hover:hover)]:group-hover:scale-[1.03] motion-reduce:transition-none"
                  />
                  <span
                    className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/30 to-transparent"
                    aria-hidden
                  />
                </>
              ) : null}
              <ArrowUpRight
                className={clx(
                  "relative h-5 w-5 self-end transition-colors group-hover:text-accent-fg",
                  cover ? "text-white" : "text-surface-on-variant"
                )}
                aria-hidden
              />
              <span className="relative">
                <span
                  className={clx(
                    "block font-display text-xl font-bold uppercase leading-none [overflow-wrap:anywhere] xsmall:text-2xl small:text-3xl",
                    cover ? "text-white" : "text-surface-on"
                  )}
                >
                  {category.name}
                </span>
                {category.products?.length ? (
                  <span
                    className={clx(
                      "mt-1 block text-small-regular",
                      cover ? "text-white/80" : "text-surface-on-variant"
                    )}
                  >
                    {t(
                      category.products.length === 1
                        ? "{n} product"
                        : "{n} products"
                    ).replace("{n}", formatCount(category.products.length))}
                  </span>
                ) : null}
              </span>
            </LocalizedClientLink>
          </li>
          )
        })}
      </ul>
      {links.length > 0 ? (
        <ul className="mt-4 flex flex-wrap gap-2">
          {links.map((category) => (
            <li key={category.id}>
              <LocalizedClientLink
                href={`/categories/${category.handle}`}
                className="inline-flex min-h-[44px] items-center gap-x-2 rounded-full border border-outline-variant px-4 text-small-semi text-surface-on transition-[border-color,transform] duration-150 ease-out hover:border-accent-fg active:scale-[0.97] motion-reduce:active:scale-100 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-focus"
              >
                {category.name}
                <span className="text-surface-on-variant">
                  {formatCount(count(category))}
                </span>
              </LocalizedClientLink>
            </li>
          ))}
        </ul>
      ) : null}
    </section>
  )
}
