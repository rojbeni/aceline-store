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

/** True when inventory is tracked and only one piece is left across variants. */
const isLastPiece = (product: HttpTypes.StoreProduct) => {
  const variants = product.variants ?? []
  if (!variants.length || variants.some((v) => !v.manage_inventory)) {
    return false
  }
  const total = variants.reduce(
    (sum, v) => sum + Math.max(v.inventory_quantity ?? 0, 0),
    0
  )
  return total === 1
}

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
  const lastPiece = !soldOut && isLastPiece(product)

  return (
    <LocalizedClientLink
      href={`/products/${product.handle}`}
      className="group block rounded-large focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-focus focus-visible:ring-offset-4 focus-visible:ring-offset-surface"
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
            {lastPiece ? (
              <span className="rounded-full bg-surface-container-lowest px-2.5 py-1 text-xs font-semibold text-surface-on shadow-sm">
                {t("Last piece")}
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
          {/* Sizes slide up over the bottom edge on hover, leaving the photo
              visible; touch devices get them under the title instead. */}
          {sizes.length > 0 ? (
            <div className="absolute inset-x-0 bottom-0 z-10 hidden translate-y-full flex-wrap gap-1.5 bg-gradient-to-t from-black/75 to-transparent p-3 pt-8 transition-transform duration-200 ease-out [@media(hover:hover)]:flex [@media(hover:hover)]:group-hover:translate-y-0">
              {sizes.map((size) => (
                <span
                  key={size}
                  className="rounded-full border border-white/40 px-2.5 py-0.5 text-xs font-medium text-white"
                >
                  {size}
                </span>
              ))}
            </div>
          ) : null}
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
            <Text className="text-xs text-surface-on-variant [@media(hover:hover)]:hidden">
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
