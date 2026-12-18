import { Suspense } from "react"
import Image from "next/image"

import { listCategories } from "@lib/data/categories"
import { getLocale } from "@lib/data/locale-actions"
import { listLocales } from "@lib/data/locales"
import { listRegions } from "@lib/data/regions"
import { getTranslation } from "@lib/util/translations"
import LocalizedClientLink from "@modules/common/components/localized-client-link"
import CartButton from "@modules/layout/components/cart-button"
import MegaMenu from "@modules/layout/components/mega-menu"
import MobileMenu from "@modules/layout/components/mobile-menu"
import SearchForm from "@modules/layout/components/search-form"
import ThemeToggle from "@modules/layout/components/theme-toggle"
import TopBar from "@modules/layout/components/top-bar"
import LocaleSelectors from "@modules/layout/components/top-bar/locale-selectors"
import { CircleUser, Search, ShoppingCart } from "lucide-react"

const iconLinkClassName =
  "flex h-11 w-11 items-center justify-center rounded-full text-surface-on transition-colors hover:bg-surface-container-high focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-focus"

export default async function Nav() {
  const [categories, regions, locales, currentLocale] = await Promise.all([
    listCategories(),
    listRegions(),
    listLocales(),
    getLocale(),
  ])
  const t = (key: string) => getTranslation(currentLocale, key)
  const topLevelCategories = categories.filter(
    (category) => !category.parent_category
  )

  return (
    <>
      <TopBar
        regions={regions}
        locales={locales}
        currentLocale={currentLocale}
        t={t}
      />
      {/* Sticky so the cart and search stay reachable on long listings */}
      <header className="sticky top-0 z-40 h-16 border-b border-outline-variant bg-surface">
        <nav className="content-container relative flex items-center justify-between gap-x-4 w-full h-full">
          <div className="flex items-center h-full gap-x-6">
            <LocalizedClientLink
              className="flex items-center gap-x-2.5 rounded-md focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-focus"
              href="/"
              data-testid="nav-logo-link"
              aria-label="Match Point Store"
            >
              {/* Navy line-art mark — sits on a white disc so it reads in dark mode too */}
              {/* eslint-disable-next-line no-restricted-syntax -- the logo disc is white in both themes */}
              <span className="flex h-9 w-9 items-center justify-center overflow-hidden rounded-full bg-white">
                <Image
                  src="/aceline.png"
                  alt=""
                  width={36}
                  height={36}
                  priority
                />
              </span>
              <span className="font-display text-2xl font-bold uppercase leading-none tracking-wide text-surface-on">
                Match Point
                <span className="text-accent-fg">.</span>
              </span>
            </LocalizedClientLink>
            <MegaMenu categories={topLevelCategories} />
          </div>

          <div className="flex items-center gap-x-1 h-full justify-end">
            <Suspense
              fallback={
                <span className={`small:hidden ${iconLinkClassName}`}>
                  <Search size={20} aria-hidden />
                </span>
              }
            >
              <SearchForm />
            </Suspense>
            <ThemeToggle className="hidden small:flex" />
            <LocalizedClientLink
              className={`hidden small:flex ${iconLinkClassName}`}
              href="/account"
              data-testid="nav-account-link"
              aria-label={t("Account")}
            >
              <CircleUser size={20} aria-hidden />
            </LocalizedClientLink>
            <Suspense
              fallback={
                <LocalizedClientLink
                  className={iconLinkClassName}
                  href="/cart"
                  data-testid="nav-cart-link"
                  aria-label={t("Cart")}
                >
                  <ShoppingCart size={20} aria-hidden />
                </LocalizedClientLink>
              }
            >
              <CartButton />
            </Suspense>
            <MobileMenu
              categories={topLevelCategories}
              footer={
                <LocaleSelectors
                  regions={regions}
                  locales={locales}
                  currentLocale={currentLocale}
                  inMenu
                />
              }
            />
          </div>
        </nav>
      </header>
    </>
  )
}
