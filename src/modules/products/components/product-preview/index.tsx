"use client"

import { Text } from "@modules/common/components/ui"
import { getProductPrice } from "@lib/util/get-product-price"
import {
  getOptionValues,
  getProductBrand,
  getProductCondition,
  isProductSoldOut,
} from "@lib/util/product-options"
import { HttpTypes } from "@medusajs/types"
import { useTranslation } from "@lib/context/translation-context"
import LocalizedClientLink from "@modules/common/components/localized-client-link"
import { ConditionChip } from "@modules/products/components/product-condition"
import Thumbnail from "../thumbnail"
import PreviewPrice from "./price"

export default function ProductPreview({
  product,
  isFeatured,
  region: _region,
}: {
  product: HttpTypes.StoreProduct
  isFeatured?: boolean
  region: HttpTypes.StoreRegion
}) {
  const { t } = useTranslation()
  const { cheapestPrice } = getProductPrice({ product })

  const discountPercentage =
    cheapestPrice?.price_type === "sale"
      ? Math.round(Number(cheapestPrice.percentage_diff))
      : null

  const brand = getProductBrand(product)
  const condition = getProductCondition(product)
  const sizes = getOptionValues(product, "size")
  const soldOut = isProductSoldOut(product)

  return (
    <LocalizedClientLink
      href={`/products/${product.handle}`}
      className="group block rounded-large transition-transform duration-150 ease-out active:scale-[0.98] motion-reduce:active:scale-100 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-focus focus-visible:ring-offset-4 focus-visible:ring-offset-surface"
    >
      <div data-testid="product-wrapper">
        <div className="relative overflow-hidden rounded-large">
          <div className="absolute top-3 left-3 z-20 flex flex-col items-start gap-1.5">
            {discountPercentage ? (
              <span className="rounded-full bg-primary-container px-2.5 py-1 text-xs font-semibold text-primary-on-container">
                -{discountPercentage}%
              </span>
            ) : null}
            {soldOut ? (
              <span className="rounded-full bg-surface-on px-2.5 py-1 text-xs font-bold uppercase text-surface">
                {t("Sold")}
              </span>
            ) : null}
          </div>
          <div className={soldOut ? "opacity-60 grayscale-[40%]" : undefined}>
            <Thumbnail
              thumbnail={product.thumbnail}
              alt={product.title}
              images={product.images}
              size="full"
              isFeatured={isFeatured}
              aspectRatio="aspect-[4/5]"
            />
          </div>
        </div>
        <div className="flex flex-col mt-3 gap-y-1.5">
          {brand || condition ? (
            <div className="flex items-center justify-between gap-x-2">
              {brand ? (
                <Text
                  className="text-surface-on-variant truncate text-xs uppercase tracking-wide"
                  data-testid="product-brand"
                >
                  {brand}
                </Text>
              ) : (
                <span />
              )}
              {condition ? <ConditionChip grade={condition} /> : null}
            </div>
          ) : null}
          <Text
            className="text-surface-on w-full line-clamp-2 text-sm font-medium"
            data-testid="product-title"
          >
            {product.title}
          </Text>
          {sizes.length > 0 ? (
            // Always visible: size decides whether a used piece is relevant
            // at all, and touch screens have no hover to reveal it.
            <Text className="text-xs text-surface-on-variant">
              {t("Size")}: {sizes.join(", ")}
            </Text>
          ) : null}
          {cheapestPrice ? (
            <PreviewPrice price={cheapestPrice} />
          ) : (
            <Text className="text-surface-on-variant text-small-regular whitespace-nowrap">
              {t("Price unavailable")}
            </Text>
          )}
        </div>
      </div>
    </LocalizedClientLink>
  )
}
