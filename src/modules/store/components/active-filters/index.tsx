"use client"

import { X } from "lucide-react"

import { useTranslation } from "@lib/context/translation-context"
import { PriceRange } from "@modules/store/components/filter/price-filter"

type Chip = { key: string; label: string; onRemove: () => void }

type ActiveFiltersProps = {
  query?: string
  categoryLabel?: string
  selectedOptions: Record<string, string>
  priceRange: PriceRange
  currencyCode?: string
  onClearQuery: () => void
  onClearCategory?: () => void
  onOptionChange: (title: string, value: string) => void
  onPriceRangeChange: (range: PriceRange) => void
  onClearAll: () => void
}

/** Removable chips for every active filter, plus "Clear all". */
const ActiveFilters = ({
  query,
  categoryLabel,
  selectedOptions,
  priceRange,
  currencyCode = "",
  onClearQuery,
  onClearCategory,
  onOptionChange,
  onPriceRangeChange,
  onClearAll,
}: ActiveFiltersProps) => {
  const { t } = useTranslation()

  const chips: Chip[] = [
    ...(query
      ? [{ key: "q", label: `« ${query} »`, onRemove: onClearQuery }]
      : []),
    ...(categoryLabel && onClearCategory
      ? [{ key: "category", label: categoryLabel, onRemove: onClearCategory }]
      : []),
    ...Object.entries(selectedOptions).map(([title, value]) => ({
      key: `opt-${title}`,
      label: `${t(title)}: ${value}`,
      onRemove: () => onOptionChange(title, ""),
    })),
    ...(priceRange.min !== undefined || priceRange.max !== undefined
      ? [
          {
            key: "price",
            label: `${priceRange.min ?? 0} – ${priceRange.max ?? "∞"} ${currencyCode.toUpperCase()}`.trim(),
            onRemove: () => onPriceRangeChange({}),
          },
        ]
      : []),
  ]

  if (!chips.length) {
    return null
  }

  return (
    <div
      className="mb-4 flex flex-wrap items-center gap-2"
      data-testid="active-filters"
    >
      {chips.map((chip) => (
        <button
          key={chip.key}
          type="button"
          onClick={chip.onRemove}
          className="inline-flex min-h-[36px] items-center gap-x-1.5 rounded-full border border-outline-variant bg-surface-container-low px-3 text-small-regular text-surface-on transition-colors hover:border-outline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-focus"
          aria-label={`${t("Remove filter")}: ${chip.label}`}
        >
          {chip.label}
          <X className="h-3.5 w-3.5" aria-hidden />
        </button>
      ))}
      <button
        type="button"
        onClick={onClearAll}
        className="min-h-[36px] px-2 text-small-semi text-surface-on underline underline-offset-2 hover:text-accent-fg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-focus rounded-sm"
      >
        {t("Clear all")}
      </button>
    </div>
  )
}

export default ActiveFilters
