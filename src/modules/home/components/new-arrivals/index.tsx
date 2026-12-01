import { HttpTypes } from "@medusajs/types"

import { getLocale } from "@lib/data/locale-actions"
import { listProducts } from "@lib/data/products"
import { isProductSoldOut } from "@lib/util/product-options"
import { getTranslation } from "@lib/util/translations"
import ProductRailCarousel from "@modules/home/components/featured-products/product-rail/product-rail-carousel"

export const NEW_ARRIVALS_LIMIT = 12

// Latest products across the whole catalog — independent of collections, so
// the homepage always shows stock even when no collection is curated yet.
export default async function NewArrivals({
  region,
}: {
  region: HttpTypes.StoreRegion
}) {
  const locale = await getLocale()
  const t = (key: string) => getTranslation(locale, key)

  const {
    response: { products },
  } = await listProducts({
    regionId: region.id,
    queryParams: {
      limit: NEW_ARRIVALS_LIMIT,
      order: "-created_at",
    },
  })

  // Sold pieces stay listed (they show what we carry) but go last, so the
  // rail opens on stock that can still be bought.
  const available = (products ?? []).filter((p) => !isProductSoldOut(p))
  const sold = (products ?? []).filter((p) => isProductSoldOut(p))
  const ordered = [...available, ...sold]

  if (!ordered.length) {
    return null
  }

  return (
    <ProductRailCarousel
      title={t("New arrivals")}
      viewAllHref="/store"
      products={ordered}
      region={region}
    />
  )
}
