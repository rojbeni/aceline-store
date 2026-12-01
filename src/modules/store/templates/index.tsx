"use client"

import { useMemo, useState } from "react"
import { HttpTypes } from "@medusajs/types"

import { useTranslation } from "@lib/context/translation-context"
import ActiveFilters from "@modules/store/components/active-filters"
import Filter, { OptionFilterGroup } from "@modules/store/components/filter"
import { PriceBounds } from "@modules/store/components/filter/price-filter"
import ProductSort, { SortOptions } from "@modules/store/components/sort"

import PaginatedProducts, {
  getOptionGroups,
  getPriceBounds,
  ProductGridData,
} from "./paginated-products"
import { useProductFilters } from "./use-product-filters"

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
  const {
    query,
    selectedCategory,
    selectedOptions,
    priceRange,
    setCategory,
    setOption,
    setPriceRange,
    clearAll,
    clearQuery,
  } = useProductFilters()
  // Seeded from the server-fetched page so the sidebar is complete in the
  // first HTML instead of growing (and pushing content) after hydration.
  const [optionGroups, setOptionGroups] = useState<OptionFilterGroup[]>(() =>
    getOptionGroups(initialData?.products ?? [])
  )
  const [priceBounds, setPriceBounds] = useState<PriceBounds | undefined>(() =>
    getPriceBounds(initialData?.products ?? [])
  )
  const [resultCount, setResultCount] = useState<number>()

  const filter = useMemo(
    () => ({
      categoryId: selectedCategory || undefined,
      q: query || undefined,
      options: selectedOptions,
      priceRange,
    }),
    [selectedCategory, query, selectedOptions, priceRange]
  )

  const categoryOptions = useMemo(
    () => (categories ?? []).map((c) => ({ value: c.id, label: c.name })),
    [categories]
  )

  const categoryLabel = categoryOptions.find(
    (c) => c.value === selectedCategory
  )?.label

  return (
    <div
      className="py-6 small:py-10 content-container"
      data-testid="category-container"
    >
      <div className="flex flex-col small:flex-row small:items-end justify-between gap-4 mb-8">
        <div className="flex flex-col gap-y-2">
          <h1
            className="heading-display text-surface-on"
            data-testid="store-page-title"
          >
            {query
              ? t("Results for “{q}”").replace("{q}", query)
              : t("Shop all second-hand tennis gear")}
          </h1>
          <p className="max-w-2xl text-sm text-surface-on-variant">
            {t(
              "Tennis shoes and gear, inspected and ready for their second life."
            )}
          </p>
        </div>
        <ProductSort sortBy={sort} data-testid="store-sort" />
      </div>
      <div className="flex flex-col small:flex-row small:items-start gap-8">
        <Filter
          categories={categoryOptions}
          selectedCategory={selectedCategory}
          onCategoryChange={setCategory}
          optionGroups={optionGroups}
          selectedOptions={selectedOptions}
          onOptionChange={setOption}
          priceBounds={priceBounds}
          priceRange={priceRange}
          onPriceRangeChange={setPriceRange}
          resultCount={resultCount}
          onClearAll={clearAll}
          data-testid="store-filters"
        />
        <div className="w-full min-w-0">
          <ActiveFilters
            query={query}
            categoryLabel={categoryLabel}
            selectedOptions={selectedOptions}
            priceRange={priceRange}
            currencyCode={priceBounds?.currencyCode}
            onClearQuery={clearQuery}
            onClearCategory={() => setCategory("")}
            onOptionChange={setOption}
            onPriceRangeChange={setPriceRange}
            onClearAll={clearAll}
          />
          <PaginatedProducts
            sortBy={sort}
            page={1}
            countryCode={countryCode}
            filter={filter}
            initialData={initialData}
            onOptionGroupsChange={setOptionGroups}
            onPriceBoundsChange={setPriceBounds}
            onClearFilters={clearAll}
            onResultCountChange={setResultCount}
          />
        </div>
      </div>
    </div>
  )
}

export default StoreTemplate
