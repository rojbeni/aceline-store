import { ArrowUpRight } from "lucide-react"
import { HttpTypes } from "@medusajs/types"

import { getLocale } from "@lib/data/locale-actions"
import { getTranslation } from "@lib/util/translations"
import LocalizedClientLink from "@modules/common/components/localized-client-link"
import { clx } from "@modules/common/components/ui"

/** Fastest route into the catalog, especially on mobile. */
export default async function CategoryTiles({
  categories,
}: {
  categories: HttpTypes.StoreProductCategory[]
}) {
  if (!categories.length) {
    return null
  }

  const tiles = categories.slice(0, 8)
  const locale = await getLocale()
  const t = (key: string) => getTranslation(locale, key)

  return (
    <section
      className="content-container pt-12 small:pt-16"
      aria-labelledby="shop-by-category"
    >
      <h2
        id="shop-by-category"
        className="mb-6 text-2xl font-semibold text-surface-on md:text-3xl"
      >
        {t("Shop by category")}
      </h2>
      {/* Column count follows the number of categories so the row is full */}
      <ul
        className={clx(
          "grid grid-cols-2 gap-3 small:gap-4",
          tiles.length % 3 === 0 && tiles.length % 4 !== 0
            ? "small:grid-cols-3"
            : "small:grid-cols-4"
        )}
      >
        {tiles.map((category, i) => (
          <li
            key={category.id}
            // An odd count leaves a hole in the 2-column mobile grid
            className={
              tiles.length % 2 === 1 && i === tiles.length - 1
                ? "col-span-2 small:col-span-1"
                : undefined
            }
          >
            <LocalizedClientLink
              href={`/categories/${category.handle}`}
              className="group flex h-full min-h-[112px] flex-col justify-between rounded-large border border-outline-variant bg-surface-container-low p-4 transition-colors hover:border-accent-fg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-focus small:min-h-[140px] small:p-5"
            >
              <ArrowUpRight
                className="h-5 w-5 self-end text-surface-on-variant transition-colors group-hover:text-accent-fg"
                aria-hidden
              />
              <span>
                <span className="block font-display text-2xl font-bold uppercase leading-none text-surface-on small:text-3xl">
                  {category.name}
                </span>
                {category.products?.length ? (
                  <span className="mt-1 block text-small-regular text-surface-on-variant">
                    {t(
                      category.products.length === 1
                        ? "{n} product"
                        : "{n} products"
                    ).replace("{n}", `${category.products.length}`)}
                  </span>
                ) : null}
              </span>
            </LocalizedClientLink>
          </li>
        ))}
      </ul>
    </section>
  )
}
