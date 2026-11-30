"use client"

import { usePathname, useRouter, useSearchParams } from "next/navigation"
import { Listbox, ListboxButton, ListboxOption, ListboxOptions, Transition } from "@headlessui/react"
import { ArrowUpDown, ChevronDown } from "lucide-react"
import { clx } from "@modules/common/components/ui"
import { Fragment } from "react"
import { useTranslation } from "@lib/context/translation-context"

export type SortOptions = "price_asc" | "price_desc" | "created_at"

type SortProductsProps = {
  sortBy: SortOptions
  "data-testid"?: string
}

const sortOptions = [
  {
    value: "created_at",
    label: "Latest Arrivals",
  },
  {
    value: "price_asc",
    label: "Price: Low -> High",
  },
  {
    value: "price_desc",
    label: "Price: High -> Low",
  },
] as const

const ProductSort = ({ sortBy, "data-testid": dataTestId }: SortProductsProps) => {
  const { t } = useTranslation()
  const router = useRouter()
  const pathname = usePathname()
  const searchParams = useSearchParams()

  const setQueryParams = (name: string, value: string) => {
    const params = new URLSearchParams(searchParams)
    if (value === "all" || !value) {
      params.delete(name)
    } else {
      params.set(name, value)
    }
    params.delete("page") // Reset page when filtering
    router.push(`${pathname}?${params.toString()}`, { scroll: false })
  }

  const activeSortOption = sortOptions.find((o) => o.value === sortBy) || sortOptions[0]

  return (
    <div className="relative inline-block text-left" data-testid={dataTestId}>
      <Listbox value={sortBy} onChange={(value) => setQueryParams("sortBy", value)}>
        {({ open }) => (
          <>
            <ListboxButton
              className="flex items-center gap-x-2 px-4 py-2 text-base-regular text-surface-on-variant bg-surface-container-low hover:bg-surface-container border border-outline-variant hover:text-surface-on rounded-full transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-primary-container select-none"
              data-testid="sort-button"
            >
              <ArrowUpDown className="w-4 h-4" />
              <span>{t("Sort by:")} {t(activeSortOption.label)}</span>
              <ChevronDown className={clx("w-4 h-4 transition-transform duration-200", open && "rotate-180")} />
            </ListboxButton>
            <Transition
              as={Fragment}
              leave="transition ease-in duration-100"
              leaveFrom="opacity-100 scale-100"
              leaveTo="opacity-0 scale-95"
            >
              <ListboxOptions className="absolute right-0 mt-2 w-56 origin-top-right rounded-rounded bg-surface-container-low border border-outline-variant shadow-lg focus:outline-none z-50 overflow-hidden">
                <div className="py-1">
                  {sortOptions.map((option) => (
                    <ListboxOption
                      key={option.value}
                      value={option.value}
                      className={({ active, selected }) =>
                        clx(
                          "cursor-pointer select-none relative py-2.5 px-4 text-sm transition-colors",
                          selected ? "font-semibold text-surface-on" : "text-surface-on-variant",
                          active ? "bg-surface-container-high text-surface-on" : ""
                        )
                      }
                    >
                      {({ selected }) => (
                        <div className="flex items-center justify-between font-sans">
                          <span>{t(option.label)}</span>
                          {selected && (
                            <span className="w-1.5 h-1.5 rounded-full bg-primary-container" />
                          )}
                        </div>
                      )}
                    </ListboxOption>
                  ))}
                </div>
              </ListboxOptions>
            </Transition>
          </>
        )}
      </Listbox>
    </div>
  )
}

export default ProductSort
