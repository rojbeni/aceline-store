import { getLocale } from "@lib/data/locale-actions"
import { listProducts } from "@lib/data/products"
import { getTranslation } from "@lib/util/translations"
import { HttpTypes } from "@medusajs/types"
import ProductRailCarousel from "@modules/home/components/featured-products/product-rail/product-rail-carousel"

const RELATED_LIMIT = 9

type RelatedProductsProps = {
  product: HttpTypes.StoreProduct
  region: HttpTypes.StoreRegion
}

// Same category first, falling back to the same collection — tag matching
// was too narrow for single-piece resale stock and usually came back empty.
export default async function RelatedProducts({
  product,
  region,
}: RelatedProductsProps) {
  const locale = await getLocale()
  const t = (key: string) => getTranslation(locale, key)

  const categoryId = product.categories?.[0]?.id
  const queryParams: HttpTypes.StoreProductListParams = {
    limit: RELATED_LIMIT + 1,
    ...(categoryId
      ? { category_id: [categoryId] }
      : product.collection_id
        ? { collection_id: [product.collection_id] }
        : {}),
  }

  const products = await listProducts({
    regionId: region.id,
    queryParams,
  })
    .then(({ response }) =>
      response.products
        .filter((p) => p.id !== product.id)
        .slice(0, RELATED_LIMIT)
    )
    .catch(() => [])

  if (!products.length) {
    return null
  }

  return (
    <ProductRailCarousel
      title={t("You may also like")}
      viewAllHref={
        product.categories?.[0]?.handle
          ? `/categories/${product.categories[0].handle}`
          : "/store"
      }
      products={products}
      region={region}
    />
  )
}
