"use client"

import { FormEvent, useEffect, useState } from "react"
import { useParams, useRouter, useSearchParams } from "next/navigation"
import { Search, X } from "lucide-react"

import { useTranslation } from "@lib/context/translation-context"
import { clx } from "@modules/common/components/ui"

const SearchField = ({
  autoFocus,
  onSubmitted,
  className,
}: {
  autoFocus?: boolean
  onSubmitted?: () => void
  className?: string
}) => {
  const { t } = useTranslation()
  const router = useRouter()
  const { countryCode } = useParams()
  const searchParams = useSearchParams()
  const [value, setValue] = useState(searchParams.get("q") ?? "")

  const onSubmit = (e: FormEvent) => {
    e.preventDefault()
    const q = value.trim()
    router.push(
      q ? `/${countryCode}/store?q=${encodeURIComponent(q)}` : `/${countryCode}/store`
    )
    onSubmitted?.()
  }

  return (
    <form
      role="search"
      onSubmit={onSubmit}
      className={clx("relative flex items-center", className)}
    >
      <label htmlFor="site-search" className="sr-only">
        {t("Search products")}
      </label>
      <Search
        className="pointer-events-none absolute left-3 h-4 w-4 text-surface-on-variant"
        aria-hidden
      />
      <input
        id="site-search"
        type="search"
        value={value}
        onChange={(e) => setValue(e.target.value)}
        placeholder={t("Search a shoe, a brand, a size…")}
        autoFocus={autoFocus}
        enterKeyHint="search"
        className="h-11 w-full rounded-full border border-outline-variant bg-surface-container-low pl-9 pr-4 text-sm text-surface-on placeholder:text-surface-on-variant transition-colors focus:border-focus focus:outline-none focus:ring-1 focus:ring-focus"
        data-testid="search-input"
      />
    </form>
  )
}

/** Inline field on desktop; an icon that opens a full-width row on mobile. */
const SearchForm = () => {
  const { t } = useTranslation()
  const [open, setOpen] = useState(false)

  useEffect(() => {
    if (!open) return
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false)
    document.addEventListener("keydown", onKey)
    return () => document.removeEventListener("keydown", onKey)
  }, [open])

  return (
    <>
      <SearchField className="hidden small:flex w-64 medium:w-80" />

      <button
        type="button"
        onClick={() => setOpen((v) => !v)}
        aria-expanded={open}
        aria-controls="mobile-search"
        aria-label={t(open ? "Close search" : "Search products")}
        className="small:hidden flex h-11 w-11 items-center justify-center rounded-full text-surface-on hover:bg-surface-container-high focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-focus"
        data-testid="mobile-search-button"
      >
        {open ? <X size={20} /> : <Search size={20} />}
      </button>

      {open && (
        <div
          id="mobile-search"
          className="small:hidden absolute inset-x-0 top-full z-40 border-b border-outline-variant bg-surface px-4 py-3 shadow-lg"
        >
          <SearchField autoFocus onSubmitted={() => setOpen(false)} />
        </div>
      )}
    </>
  )
}

export default SearchForm
