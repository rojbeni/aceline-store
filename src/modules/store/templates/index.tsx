"use client"

import { useCallback, useMemo, useState } from "react"
import { HttpTypes } from "@medusajs/types"

import { useTranslation } from "@lib/context/translation-context"
import Filter, { OptionFilterGroup } from "@modules/store/components/filter"
import { PriceBounds, PriceRange } from "@modules/store/components/filter/price-filter"
import ProductSort, { SortOptions } from "@modules/store/components/sort"

import PaginatedProducts, { ProductGridData } from "./paginated-products"

const StoreTemplate = ({
  countryCode,
  sortBy,
  categories,
  initialData,
}: {
  countryCode: string
  sortBy?: SortOptions
  categories?: HttpTypes.StoreProductCategory[]
  initialData?: ProductGridData
}) => {
  const { t } = useTranslation()
  const sort = sortBy || "created_at"
  const [selectedCategory, setSelectedCategory] = useState("")
  const [selectedOptions, setSelectedOptions] = useState<Record<string, string>>({})
  const [optionGroups, setOptionGroups] = useState<OptionFilterGroup[]>([])
  const [priceRange, setPriceRange] = useState<PriceRange>({})
  const [priceBounds, setPriceBounds] = useState<PriceBounds>()

  const handleCategoryChange = useCallback((value: string) => {
    setSelectedCategory(value)
    setSelectedOptions({})
    setPriceRange({})
  }, [])

  const handleOptionChange = useCallback((title: string, value: string) => {
    setSelectedOptions((prev) => {
      if (!value) {
        const { [title]: _removed, ...rest } = prev
        return rest
      }
      return { ...prev, [title]: value }
    })
  }, [])

  const filter = useMemo(
    () => ({
      categoryId: selectedCategory || undefined,
      options: selectedOptions,
      priceRange,
    }),
    [selectedCategory, selectedOptions, priceRange]
  )

  const categoryOptions = useMemo(
    () => (categories ?? []).map((c) => ({ value: c.id, label: c.name })),
    [categories]
  )

  return (
    <div className="py-6 content-container" data-testid="category-container">
      <div className="flex flex-col small:flex-row small:items-center justify-between gap-4 mb-8">
        <h1
          className="text-2xl-semi text-surface-on"
          data-testid="store-page-title"
        >
          {t("Shop all second-hand tennis gear")}
        </h1>
        <ProductSort sortBy={sort} data-testid="store-sort" />
      </div>
      <div className="flex flex-col small:flex-row small:items-start gap-8">
        <Filter
          categories={categoryOptions}
          selectedCategory={selectedCategory}
          onCategoryChange={handleCategoryChange}
          optionGroups={optionGroups}
          selectedOptions={selectedOptions}
          onOptionChange={handleOptionChange}
          priceBounds={priceBounds}
          priceRange={priceRange}
          onPriceRangeChange={setPriceRange}
          data-testid="store-filters"
        />
        <PaginatedProducts
          sortBy={sort}
          page={1}
          countryCode={countryCode}
          filter={filter}
          initialData={initialData}
          onOptionGroupsChange={setOptionGroups}
          onPriceBoundsChange={setPriceBounds}
        />
      </div>
    </div>
  )
}

export default StoreTemplate
