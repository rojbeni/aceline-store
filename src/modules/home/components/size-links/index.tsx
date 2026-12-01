import { HttpTypes } from "@medusajs/types"

import { getLocale } from "@lib/data/locale-actions"
import { listProducts } from "@lib/data/products"
import { isProductSoldOut } from "@lib/util/product-options"
import { getTranslation } from "@lib/util/translations"
import LocalizedClientLink from "@modules/common/components/localized-client-link"

const MIN_SIZES = 3

/**
 * Size is the first thing a second-hand buyer checks, so the homepage offers
 * it as an entry point. Each link opens the store with the size filter set
 * (same `opt_<Option>` URL the store filters write).
 */
export default async function SizeLinks({
  region,
}: {
  region: HttpTypes.StoreRegion
}) {
  const locale = await getLocale()
  const t = (key: string) => getTranslation(locale, key)

  const products = await listProducts({
    regionId: region.id,
    queryParams: { limit: 100 },
  })
    .then(({ response }) => response.products)
    .catch(() => [])

  // Option title as stored ("Size"), kept for the filter URL
  let optionTitle = ""
  const counts = new Map<string, number>()
  for (const product of products) {
    if (isProductSoldOut(product)) continue
    const option = product.options?.find(
      (o) => o.title?.toLowerCase() === "size"
    )
    if (!option?.title) continue
    optionTitle ||= option.title
    for (const { value } of option.values ?? []) {
      // Shoe sizes only — apparel sizes (S, M, L) live in their category
      if (value && !Number.isNaN(Number(value))) {
        counts.set(value, (counts.get(value) ?? 0) + 1)
      }
    }
  }

  const sizes = Array.from(counts.keys()).sort((a, b) => Number(a) - Number(b))
  if (sizes.length < MIN_SIZES) {
    return null
  }

  return (
    <section
      className="content-container pt-12 small:pt-16"
      aria-labelledby="shop-by-size"
    >
      <h2
        id="shop-by-size"
        className="mb-6 font-display text-3xl font-bold uppercase leading-none text-surface-on md:text-4xl"
      >
        {t("Shop by size")}
      </h2>
      <ul className="flex flex-wrap gap-2">
        {sizes.map((size) => (
          <li key={size}>
            <LocalizedClientLink
              href={`/store?opt_${encodeURIComponent(optionTitle)}=${encodeURIComponent(size)}`}
              className="flex h-11 min-w-[3.5rem] items-center justify-center gap-x-1.5 rounded-full border border-outline-variant px-4 text-small-semi tabular-nums text-surface-on transition-[border-color,transform] duration-150 ease-out hover:border-accent-fg active:scale-[0.97] motion-reduce:active:scale-100 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-focus"
              aria-label={t("Size {size}: {n} available")
                .replace("{size}", size)
                .replace("{n}", `${counts.get(size)}`)}
            >
              {size}
              <span className="text-xs font-normal text-surface-on-variant">
                {counts.get(size)}
              </span>
            </LocalizedClientLink>
          </li>
        ))}
      </ul>
    </section>
  )
}
