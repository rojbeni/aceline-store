import { HttpTypes } from "@medusajs/types"
import { getLocale } from "@lib/data/locale-actions"
import {
  getProductBrand,
  getProductCondition,
  isProductSoldOut,
} from "@lib/util/product-options"
import { getTranslation } from "@lib/util/translations"
import { Heading, Text } from "@modules/common/components/ui"
import ProductCondition from "@modules/products/components/product-condition"

type ProductInfoProps = {
  product: HttpTypes.StoreProduct
}

const ProductInfo = async ({ product }: ProductInfoProps) => {
  const locale = await getLocale()
  const t = (key: string) => getTranslation(locale, key)
  const soldOut = isProductSoldOut(product)
  const brand = getProductBrand(product)
  const condition = getProductCondition(product)
  // Products flagged new skip the used-gear condition block entirely.
  const isNew = condition === "new"

  return (
    <div id="product-info" className="flex flex-col gap-y-4">
      <div className="flex flex-col gap-y-2">
        {brand && (
          <Text
            className="text-xs uppercase tracking-wider text-surface-on-variant"
            data-testid="product-brand"
          >
            {brand}
          </Text>
        )}

        <Heading
          level="h1"
          className="font-display text-3xl small:text-4xl font-bold leading-tight text-surface-on"
          data-testid="product-title"
        >
          {product.title}
        </Heading>
      </div>

      {soldOut && (
        <p
          className="rounded-large border border-outline-variant bg-surface-container-low p-4 text-sm text-surface-on-variant"
          data-testid="product-sold-out"
        >
          <span className="mr-2 inline-flex rounded-full bg-surface-on px-2.5 py-0.5 text-xs font-bold uppercase text-surface">
            {t("Sold")}
          </span>
          {t("This piece has found a new owner. See similar items below.")}
        </p>
      )}

      {!isNew && <ProductCondition grade={condition} />}

      {product.description && (
        <Text
          className="text-sm leading-relaxed text-surface-on-variant whitespace-pre-line"
          data-testid="product-description"
        >
          {product.description}
        </Text>
      )}
    </div>
  )
}

export default ProductInfo
