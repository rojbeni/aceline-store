"use client"

import { useMemo, useState } from "react"
import { notFound } from "next/navigation"

import { useTranslation } from "@lib/context/translation-context"
import Breadcrumbs from "@modules/common/components/breadcrumbs"
import ActiveFilters from "@modules/store/components/active-filters"
import Filter, { OptionFilterGroup } from "@modules/store/components/filter"
import { PriceBounds } from "@modules/store/components/filter/price-filter"
import ProductSort, { SortOptions } from "@modules/store/components/sort"
import PaginatedProducts, {
  getOptionGroups,
  getPriceBounds,
  ProductGridData,
} from "@modules/store/templates/paginated-products"
import { useProductFilters } from "@modules/store/templates/use-product-filters"
import LocalizedClientLink from "@modules/common/components/localized-client-link"
import { HttpTypes } from "@medusajs/types"

export default function CategoryTemplate({
  category,
  sortBy,
  page,
  countryCode,
  initialData,
}: {
  category: HttpTypes.StoreProductCategory
  sortBy?: SortOptions
  page?: string
  countryCode: string
  initialData?: ProductGridData
}) {
  const { t } = useTranslation()
  const pageNumber = page ? parseInt(page) : 1
  const sort = sortBy || "created_at"

  const {
    selectedOptions,
    priceRange,
    setOption,
    setPriceRange,
    clearAll,
    clearQuery,
  } = useProductFilters()
  // Seeded from the server-fetched page so the sidebar doesn't grow after hydration.
  const [optionGroups, setOptionGroups] = useState<OptionFilterGroup[]>(() =>
    getOptionGroups(initialData?.products ?? [])
  )
  const [priceBounds, setPriceBounds] = useState<PriceBounds | undefined>(() =>
    getPriceBounds(initialData?.products ?? [])
  )
  const [resultCount, setResultCount] = useState<number>()

  const filter = useMemo(
    () => ({
      categoryId: category?.id,
      options: selectedOptions,
      priceRange,
    }),
    [category?.id, selectedOptions, priceRange]
  )

  if (!category || !countryCode) notFound()

  const parents = [] as HttpTypes.StoreProductCategory[]

  const getParents = (category: HttpTypes.StoreProductCategory) => {
    if (category.parent_category) {
      parents.unshift(category.parent_category)
      getParents(category.parent_category)
    }
  }

  getParents(category)

  return (
    <div
      className="py-6 small:py-10 content-container"
      data-testid="category-container"
    >
      <div className="w-full">
        <div className="mb-4">
          <Breadcrumbs
            items={[
              { label: t("Home"), href: "/" },
              { label: t("Store"), href: "/store" },
              ...parents.map((parent) => ({
                label: parent.name,
                href: `/categories/${parent.handle}`,
              })),
              { label: category.name },
            ]}
          />
        </div>
        <div className="flex flex-col small:flex-row small:items-end justify-between mb-6 gap-4">
          <div className="flex flex-col gap-y-2">
            <h1
              className="heading-display text-surface-on"
              data-testid="category-page-title"
            >
              {category.name}
            </h1>
            {category.description && (
              <p className="max-w-2xl text-sm text-surface-on-variant">
                {category.description}
              </p>
            )}
          </div>
          <ProductSort sortBy={sort} />
        </div>
        {category.category_children &&
          category.category_children.length > 0 && (
            <ul
              className="-mx-6 mb-8 flex gap-2 overflow-x-auto px-6 no-scrollbar small:mx-0 small:flex-wrap small:px-0"
              aria-label={t("Subcategories")}
            >
              {category.category_children.map((c) => (
                <li key={c.id} className="shrink-0">
                  <LocalizedClientLink
                    href={`/categories/${c.handle}`}
                    className="inline-flex min-h-[40px] items-center rounded-full border border-outline-variant px-4 text-small-semi text-surface-on transition-colors hover:border-accent-fg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-focus"
                  >
                    {c.name}
                  </LocalizedClientLink>
                </li>
              ))}
            </ul>
          )}
        <div className="flex flex-col small:flex-row small:items-start gap-8">
          <Filter
            categories={[]}
            selectedCategory=""
            onCategoryChange={() => {}}
            optionGroups={optionGroups}
            selectedOptions={selectedOptions}
            onOptionChange={setOption}
            priceBounds={priceBounds}
            priceRange={priceRange}
            onPriceRangeChange={setPriceRange}
            resultCount={resultCount}
            onClearAll={clearAll}
            data-testid="category-filters"
          />
          <div className="w-full min-w-0">
            <ActiveFilters
              selectedOptions={selectedOptions}
              priceRange={priceRange}
              currencyCode={priceBounds?.currencyCode}
              onClearQuery={clearQuery}
              onOptionChange={setOption}
              onPriceRangeChange={setPriceRange}
              onClearAll={clearAll}
            />
            <PaginatedProducts
              sortBy={sort}
              page={pageNumber}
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
    </div>
  )
}
