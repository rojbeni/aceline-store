"use client"

import { useCallback, useMemo } from "react"
import { usePathname, useSearchParams } from "next/navigation"

import { PriceRange } from "@modules/store/components/filter/price-filter"

const OPTION_PREFIX = "opt_"

/**
 * Store/category filters kept in the URL, so filtered views can be shared,
 * bookmarked and restored with Back. Updates go through history.replaceState
 * (which Next keeps in sync with useSearchParams) — filtering is client-side,
 * so there is no need for a server round-trip.
 */
export const useProductFilters = () => {
  const pathname = usePathname()
  const searchParams = useSearchParams()

  const selectedCategory = searchParams.get("category") ?? ""
  const query = searchParams.get("q") ?? ""

  const selectedOptions = useMemo(() => {
    const options: Record<string, string> = {}
    searchParams.forEach((value, key) => {
      if (key.startsWith(OPTION_PREFIX) && value) {
        options[key.slice(OPTION_PREFIX.length)] = value
      }
    })
    return options
  }, [searchParams])

  const priceRange = useMemo<PriceRange>(() => {
    const min = Number(searchParams.get("min"))
    const max = Number(searchParams.get("max"))
    return {
      ...(searchParams.has("min") && !Number.isNaN(min) && { min }),
      ...(searchParams.has("max") && !Number.isNaN(max) && { max }),
    }
  }, [searchParams])

  const update = useCallback(
    (mutate: (params: URLSearchParams) => void) => {
      const params = new URLSearchParams(searchParams.toString())
      mutate(params)
      params.delete("page")
      const qs = params.toString()
      window.history.replaceState(null, "", qs ? `${pathname}?${qs}` : pathname)
    },
    [pathname, searchParams]
  )

  const clearFilters = (params: URLSearchParams) => {
    Array.from(params.keys())
      .filter((key) => key.startsWith(OPTION_PREFIX))
      .forEach((key) => params.delete(key))
    params.delete("min")
    params.delete("max")
  }

  const setCategory = useCallback(
    (value: string) =>
      update((params) => {
        // Option values differ per category, so start fresh
        clearFilters(params)
        if (value) params.set("category", value)
        else params.delete("category")
      }),
    [update]
  )

  const setOption = useCallback(
    (title: string, value: string) =>
      update((params) => {
        if (value) params.set(`${OPTION_PREFIX}${title}`, value)
        else params.delete(`${OPTION_PREFIX}${title}`)
      }),
    [update]
  )

  const setPriceRange = useCallback(
    (range: PriceRange) =>
      update((params) => {
        if (range.min !== undefined) params.set("min", `${range.min}`)
        else params.delete("min")
        if (range.max !== undefined) params.set("max", `${range.max}`)
        else params.delete("max")
      }),
    [update]
  )

  const clearAll = useCallback(
    () =>
      update((params) => {
        clearFilters(params)
        params.delete("q")
        params.delete("category")
      }),
    [update]
  )

  const clearQuery = useCallback(
    () => update((params) => params.delete("q")),
    [update]
  )

  return {
    query,
    selectedCategory,
    selectedOptions,
    priceRange,
    setCategory,
    setOption,
    setPriceRange,
    clearAll,
    clearQuery,
  }
}
