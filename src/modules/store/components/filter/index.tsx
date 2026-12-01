"use client"

import { useEffect, useState } from "react"
import { Funnel } from "@medusajs/icons"
import {
  Dialog,
  DialogBackdrop,
  DialogPanel,
  DialogTitle,
} from "@headlessui/react"
import { X } from "lucide-react"
import { Button, Text } from "@modules/common/components/ui"
import Accordion from "@modules/common/components/accordion"
import FilterChipGroup from "@modules/common/components/filter-chip-group"
import { useTranslation } from "@lib/context/translation-context"
import PriceFilter, { PriceBounds, PriceRange } from "./price-filter"

export type FilterItem = {
  value: string
  label: string
}

export type OptionFilterGroup = {
  title: string
  items: FilterItem[]
}

export type ProductFilter = {
  categoryId?: string
  q?: string
  options?: Record<string, string>
  priceRange?: PriceRange
}

type FilterProps = {
  categories: FilterItem[]
  selectedCategory: string
  onCategoryChange: (value: string) => void
  optionGroups: OptionFilterGroup[]
  selectedOptions: Record<string, string>
  onOptionChange: (title: string, value: string) => void
  priceBounds?: PriceBounds
  priceRange: PriceRange
  onPriceRangeChange: (range: PriceRange) => void
  /** Products matching the current filters, for the sheet's apply button. */
  resultCount?: number
  onClearAll?: () => void
  "data-testid"?: string
}

const isSizeGroup = (title: string) => /^(size|taille|pointure)$/i.test(title)

const Filter = ({
  categories,
  selectedCategory,
  onCategoryChange,
  optionGroups,
  selectedOptions,
  onOptionChange,
  priceBounds,
  priceRange,
  onPriceRangeChange,
  resultCount,
  onClearAll,
  "data-testid": dataTestId,
}: FilterProps) => {
  const { t } = useTranslation()
  const [isOpen, setIsOpen] = useState(false)

  const activeCount =
    Object.values(selectedOptions).filter(Boolean).length +
    (selectedCategory ? 1 : 0) +
    (priceRange.min !== undefined || priceRange.max !== undefined ? 1 : 0)

  const validPriceBounds =
    priceBounds && priceBounds.min < priceBounds.max ? priceBounds : undefined
  const hasPriceFilter = !!validPriceBounds

  // Size is what shoppers of used shoes filter by first: list it first and
  // open it; Brand/Colour start collapsed to keep the panel short.
  const orderedGroups = [...optionGroups].sort(
    (a, b) => Number(isSizeGroup(b.title)) - Number(isSizeGroup(a.title))
  )

  const sectionValues = [
    ...(categories.length > 0 ? ["Category"] : []),
    ...(hasPriceFilter ? ["Price"] : []),
    ...orderedGroups
      .filter(
        (group) => isSizeGroup(group.title) || selectedOptions[group.title]
      )
      .map((group) => group.title),
  ]

  // Sections (Price, Brand, Size, ...) appear asynchronously once product data
  // loads, after Accordion's initial mount — merge them into the open set as
  // they show up instead of relying on defaultValue, which only reads once.
  const [openSections, setOpenSections] = useState<string[]>(sectionValues)
  useEffect(() => {
    setOpenSections((prev) => [
      ...prev,
      ...sectionValues.filter((value) => !prev.includes(value)),
    ])
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [sectionValues.join("|")])

  if (categories.length === 0 && optionGroups.length === 0 && !hasPriceFilter) {
    return null
  }

  const sections = (
    <Accordion
      type="multiple"
      value={openSections}
      onValueChange={setOpenSections}
    >
      {categories.length > 0 && (
        <Accordion.Item
          title={t("Category")}
          value="Category"
          className="first:border-t-0"
        >
          <div className="pb-3">
            <FilterChipGroup
              items={[
                { value: "all", label: t("All Categories") },
                ...categories,
              ]}
              value={selectedCategory || "all"}
              handleChange={(value) =>
                onCategoryChange(value === "all" ? "" : value)
              }
              data-testid="category-filter"
            />
          </div>
        </Accordion.Item>
      )}
      {validPriceBounds && (
        <Accordion.Item
          title={t("Price")}
          value="Price"
          className={categories.length === 0 ? "first:border-t-0" : undefined}
        >
          <div className="pb-3">
            <PriceFilter
              bounds={validPriceBounds}
              value={priceRange}
              onChange={onPriceRangeChange}
              data-testid="price-filter"
            />
          </div>
        </Accordion.Item>
      )}
      {orderedGroups.map((group) => (
        <Accordion.Item
          key={group.title}
          title={t(group.title)}
          value={group.title}
        >
          <div className="pb-3">
            <FilterChipGroup
              items={[
                // "Toutes" agrees with the option names in French (Marque, Taille, Couleur).
                { value: "all", label: t("All") },
                ...group.items,
              ]}
              value={selectedOptions[group.title] || "all"}
              handleChange={(value) =>
                onOptionChange(group.title, value === "all" ? "" : value)
              }
              data-testid={`${group.title.toLowerCase()}-filter`}
            />
          </div>
        </Accordion.Item>
      ))}
    </Accordion>
  )

  const badge =
    activeCount > 0 ? (
      <span className="inline-flex h-5 min-w-5 items-center justify-center rounded-full bg-primary-container px-1.5 text-xs font-semibold text-primary-on-container">
        {activeCount}
      </span>
    ) : null

  return (
    <>
      {/* Mobile: a button that opens a bottom sheet, so products stay above the fold */}
      <button
        type="button"
        onClick={() => setIsOpen(true)}
        className="small:hidden mb-4 flex min-h-[44px] w-full items-center justify-center gap-x-2 rounded-full border border-outline-variant bg-surface-container-low text-sm font-semibold text-surface-on focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-focus"
        data-testid="mobile-filters-button"
      >
        <Funnel className="w-4 h-4" />
        {t("Filters")}
        {badge}
      </button>
      <Dialog
        open={isOpen}
        onClose={() => setIsOpen(false)}
        className="relative z-[80] small:hidden"
      >
        <DialogBackdrop
          className="fixed inset-0 bg-black/60 transition-opacity duration-200 data-[closed]:opacity-0"
          transition
        />
        <div className="fixed inset-x-0 bottom-0 flex max-h-[85dvh]">
          <DialogPanel
            transition
            className="flex w-full flex-col rounded-t-large border-t border-outline-variant bg-surface transition-transform duration-300 ease-out data-[closed]:translate-y-full"
            data-testid={dataTestId}
          >
            <div className="flex items-center justify-between border-b border-outline-variant px-4 py-2">
              <DialogTitle className="flex items-center gap-x-2 text-base font-semibold text-surface-on">
                {t("Filters")}
                {badge}
              </DialogTitle>
              <button
                type="button"
                onClick={() => setIsOpen(false)}
                aria-label={t("Close")}
                className="flex h-11 w-11 items-center justify-center rounded-full text-surface-on hover:bg-surface-container-high"
              >
                <X className="h-5 w-5" />
              </button>
            </div>
            <div className="flex-1 overflow-y-auto overscroll-contain px-4 py-2">{sections}</div>
            <div className="flex gap-3 border-t border-outline-variant px-4 pt-3 pb-[max(0.75rem,env(safe-area-inset-bottom))]">
              {activeCount > 0 && onClearAll && (
                <Button variant="secondary" size="large" onClick={onClearAll}>
                  {t("Clear all")}
                </Button>
              )}
              <Button
                size="large"
                className="flex-1"
                onClick={() => setIsOpen(false)}
                data-testid="apply-filters-button"
              >
                {resultCount === undefined
                  ? t("Show products")
                  : t(
                      resultCount === 1
                        ? "Show {n} product"
                        : "Show {n} products"
                    ).replace("{n}", `${resultCount}`)}
              </Button>
            </div>
          </DialogPanel>
        </div>
      </Dialog>

      {/* Desktop: sticky sidebar */}
      <div
        className="hidden small:flex flex-col gap-y-1 p-5 rounded-large border border-outline-variant bg-surface-container-low w-64 flex-shrink-0 sticky top-24"
        data-testid={dataTestId}
      >
        <div className="flex items-center gap-x-2 pb-4 text-surface-on">
          <Funnel className="w-4 h-4" />
          <Text className="text-sm font-semibold">{t("Filters")}</Text>
          {badge}
        </div>
        {sections}
      </div>
    </>
  )
}

export default Filter
