import Link from "next/link"
import { SearchX } from "lucide-react"

import { listCategories } from "@lib/data/categories"
import { getLocale } from "@lib/data/locale-actions"
import { getTranslation } from "@lib/util/translations"
import { buttonClasses } from "@modules/common/components/ui"
import ButtonLink from "@modules/common/components/button-link"
import LocalizedClientLink from "@modules/common/components/localized-client-link"

/**
 * 404 body shared by the root and per-country not-found routes. The root one
 * renders outside [countryCode], so it can't build localized links: it sends
 * shoppers to "/" (the middleware adds the country) and skips the shortcuts.
 */
export default async function NotFoundContent({
  localized = true,
}: {
  localized?: boolean
}) {
  const locale = await getLocale()
  const t = (key: string) => getTranslation(locale, key)
  const categories = localized
    ? (await listCategories({ fields: "id,name,handle,parent_category_id" }).catch(
        () => []
      )).filter((c) => !c.parent_category_id)
    : []

  return (
    <div className="content-container flex min-h-[60vh] flex-col items-center justify-center py-24 text-center">
      <div className="mb-6 rounded-full border border-outline-variant bg-surface-container-low p-5 text-surface-on-variant">
        <SearchX className="h-8 w-8" aria-hidden />
      </div>
      <p className="font-display text-6xl font-bold leading-none text-accent-fg">404</p>
      <h1 className="mt-3 heading-1 text-surface-on">
        {t("Page not found")}
      </h1>
      <p className="mt-3 mb-8 max-w-md text-base-regular text-surface-on-variant">
        {t("This page doesn't exist or the item has been sold. Our stock changes every week.")}
      </p>
      {localized ? (
        <ButtonLink href="/store" size="large" className="px-8">
          {t("Explore products")}
        </ButtonLink>
      ) : (
        <Link href="/" className={`${buttonClasses({ size: "large" })} px-8`}>
          {t("Go to frontpage")}
        </Link>
      )}
      {categories.length > 0 && (
        <ul
          className="mt-8 flex flex-wrap justify-center gap-2"
          aria-label={t("Shop by category")}
        >
          {categories.map((c) => (
            <li key={c.id}>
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
    </div>
  )
}
