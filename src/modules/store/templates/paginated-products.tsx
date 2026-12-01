"use client"

import { useEffect, useMemo, useRef, useState, useTransition } from "react"
import { HttpTypes } from "@medusajs/types"

import { useTranslation } from "@lib/context/translation-context"
import { listProductGrid } from "@lib/data/products"
import { getProductPrice } from "@lib/util/get-product-price"
import { Button, clx, Text } from "@modules/common/components/ui"
import ButtonLink from "@modules/common/components/button-link"
import { SearchX } from "lucide-react"
import ProductPreview from "@modules/products/components/product-preview"
import SkeletonProductGrid from "@modules/skeletons/templates/skeleton-product-grid"
import {
  OptionFilterGroup,
  ProductFilter,
} from "@modules/store/components/filter"
import { PriceBounds } from "@modules/store/components/filter/price-filter"
import { SortOptions } from "@modules/store/components/sort"

export type ProductGridData = {
  products: HttpTypes.StoreProduct[]
  region: HttpTypes.StoreRegion | null
}

/** Option filters (Size, Brand, ...) offered by a set of products. */
export const getOptionGroups = (
  products: HttpTypes.StoreProduct[]
): OptionFilterGroup[] => {
  const valuesByTitle = new Map<string, Set<string>>()
  products.forEach((p) =>
    p.options?.forEach((option) => {
      if (!option.title) return
      const values = valuesByTitle.get(option.title) ?? new Set<string>()
      option.values?.forEach((v) => values.add(v.value))
      valuesByTitle.set(option.title, values)
    })
  )

  return Array.from(valuesByTitle.entries()).map(([title, values]) => ({
    title,
    items: Array.from(values)
      .sort((a, b) => a.localeCompare(b, undefined, { numeric: true }))
      .map((value) => ({ value, label: value })),
  }))
}

const getCheapestPrices = (products: HttpTypes.StoreProduct[]) => {
  const map = new Map<string, { amount: number; currencyCode: string }>()
  products.forEach((p) => {
    const cheapest = getProductPrice({ product: p }).cheapestPrice
    if (cheapest) {
      map.set(p.id, {
        amount: cheapest.calculated_price_number,
        currencyCode: cheapest.currency_code,
      })
    }
  })
  return map
}

const getBoundsFromPrices = (
  prices: Map<string, { amount: number; currencyCode: string }>
): PriceBounds | undefined => {
  const amounts = Array.from(prices.values())
  if (amounts.length === 0) return undefined
  return {
    min: Math.floor(Math.min(...amounts.map((a) => a.amount))),
    max: Math.ceil(Math.max(...amounts.map((a) => a.amount))),
    currencyCode: amounts[0].currencyCode,
  }
}

/** Price range across a set of products, for the price filter. */
export const getPriceBounds = (products: HttpTypes.StoreProduct[]) =>
  getBoundsFromPrices(getCheapestPrices(products))

type PaginatedProductsProps = {
  sortBy?: SortOptions
  page: number
  countryCode: string
  filter?: ProductFilter
  /** Server-fetched first page — rendered into the initial HTML so crawlers see the grid. */
  initialData?: ProductGridData
  onOptionGroupsChange?: (groups: OptionFilterGroup[]) => void
  onPriceBoundsChange?: (bounds: PriceBounds | undefined) => void
  /** Shown as "Clear filters" in the empty state when provided. */
  onClearFilters?: () => void
  onResultCountChange?: (count: number) => void
}

export default function PaginatedProducts({
  sortBy,
  page,
  countryCode,
  filter,
  initialData,
  onOptionGroupsChange,
  onPriceBoundsChange,
  onClearFilters,
  onResultCountChange,
}: PaginatedProductsProps) {
  const { t } = useTranslation()
  const [products, setProducts] = useState<HttpTypes.StoreProduct[]>(
    initialData?.products ?? []
  )
  const [region, setRegion] = useState<HttpTypes.StoreRegion | undefined>(
    initialData?.region ?? undefined
  )
  const [isPending, startTransition] = useTransition()

  const categoryId = filter?.categoryId
  const q = filter?.q
  const selectedOptions = filter?.options
  const priceRange = filter?.priceRange

  // The server already fetched the initial query — only refetch once
  // category/sort/page/country actually change.
  const skipInitialFetch = useRef(!!initialData)

  useEffect(() => {
    if (skipInitialFetch.current) {
      skipInitialFetch.current = false
      return
    }

    startTransition(async () => {
      const data = await listProductGrid({
        page,
        sortBy,
        countryCode,
        categoryId,
        q: q || undefined,
      })

      setProducts(data.products)
      setRegion(data.region ?? undefined)
    })
  }, [categoryId, q, sortBy, page, countryCode])

  useEffect(() => {
    onOptionGroupsChange?.(getOptionGroups(products))
  }, [products, onOptionGroupsChange])

  const cheapestPriceByProductId = useMemo(
    () => getCheapestPrices(products),
    [products]
  )

  useEffect(() => {
    onPriceBoundsChange?.(getBoundsFromPrices(cheapestPriceByProductId))
  }, [cheapestPriceByProductId, onPriceBoundsChange])

  const filteredProducts = useMemo(() => {
    const activeOptionFilters = Object.entries(selectedOptions ?? {}).filter(
      ([, value]) => value
    )

    return products.filter((p) => {
      if (activeOptionFilters.length > 0) {
        const optionTitleById = new Map(
          p.options?.map((option) => [option.id, option.title]) ?? []
        )

        const matchesOptions = activeOptionFilters.every(([title, value]) =>
          p.variants?.some((variant) =>
            variant.options?.some(
              (optionValue) =>
                optionValue.value === value &&
                optionTitleById.get(optionValue.option_id ?? "") === title
            )
          )
        )

        if (!matchesOptions) return false
      }

      if (priceRange?.min !== undefined || priceRange?.max !== undefined) {
        const price = cheapestPriceByProductId.get(p.id)?.amount
        if (price === undefined) return false
        if (priceRange.min !== undefined && price < priceRange.min) return false
        if (priceRange.max !== undefined && price > priceRange.max) return false
      }

      return true
    })
  }, [products, selectedOptions, priceRange, cheapestPriceByProductId])

  useEffect(() => {
    onResultCountChange?.(filteredProducts.length)
  }, [filteredProducts.length, onResultCountChange])

  if ((isPending && products.length === 0) || !region) {
    return <SkeletonProductGrid />
  }

  return (
    <div className="w-full">
      {filteredProducts.length === 0 ? (
        <div
          className="flex flex-col items-center justify-center rounded-large border border-outline-variant bg-surface-container-low px-6 py-20 text-center"
          data-testid="products-empty"
        >
          <div className="mb-5 rounded-full border border-outline-variant bg-surface p-4 text-surface-on-variant">
            <SearchX className="h-7 w-7" aria-hidden />
          </div>
          <Text className="text-surface-on text-lg font-semibold">
            {q
              ? t("No results for “{q}”").replace("{q}", q)
              : t("No products found")}
          </Text>
          <Text className="mt-2 max-w-sm text-surface-on-variant text-small-regular">
            {q
              ? t("Check the spelling, or try a brand or a model name.")
              : t("Try adjusting or clearing your filters.")}
          </Text>
          <div className="mt-6 flex flex-wrap justify-center gap-3">
            {onClearFilters && (
              <Button variant="secondary" onClick={onClearFilters}>
                {t("Clear all")}
              </Button>
            )}
            <ButtonLink href="/store">{t("View all")}</ButtonLink>
          </div>
        </div>
      ) : (
        <>
          <Text
            className="mb-4 text-small-regular text-surface-on-variant"
            data-testid="products-count"
          >
            {t(
              filteredProducts.length === 1 ? "{n} product" : "{n} products"
            ).replace("{n}", `${filteredProducts.length}`)}
          </Text>
          <ul
            className={clx(
              "grid grid-cols-2 w-full small:grid-cols-3 medium:grid-cols-4 gap-x-4 gap-y-8 small:gap-x-6 transition-opacity duration-200 ease-out",
              isPending && "opacity-60 pointer-events-none"
            )}
            data-testid="products-list"
          >
            {filteredProducts.map((p) => (
              <li key={p.id}>
                <ProductPreview product={p} region={region} />
              </li>
            ))}
          </ul>
        </>
      )}
    </div>
  )
}
