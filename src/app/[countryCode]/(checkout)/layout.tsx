import LocalizedClientLink from "@modules/common/components/localized-client-link"
import ChevronDown from "@modules/common/icons/chevron-down"
import { Lock } from "lucide-react"
import { getLocale } from "@lib/data/locale-actions"
import { getTranslation } from "@lib/util/translations"

export default async function CheckoutLayout({
  children,
}: {
  children: React.ReactNode
}) {
  const locale = await getLocale()
  const t = (key: string) => getTranslation(locale, key)

  return (
    <div className="w-full bg-surface relative small:min-h-screen">
      <div className="h-16 bg-surface border-b border-outline-variant">
        <nav className="relative grid h-full grid-cols-[1fr_auto_1fr] items-center content-container">
          <LocalizedClientLink
            href="/cart"
            className="flex min-h-[44px] items-center gap-x-2 justify-self-start text-small-semi uppercase text-surface-on-variant transition-colors hover:text-surface-on focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-focus rounded-sm"
            data-testid="back-to-cart-link"
          >
            <ChevronDown className="rotate-90" size={16} />
            <span className="mt-px hidden small:block">
              {t("Back to shopping cart")}
            </span>
            <span className="mt-px block small:hidden">{t("Back")}</span>
          </LocalizedClientLink>
          <LocalizedClientLink
            href="/"
            className="font-display text-2xl font-bold uppercase leading-none text-surface-on focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-focus rounded-sm"
            aria-label="Aceline Store"
          >
            Aceline<span className="text-accent-fg">.</span>
          </LocalizedClientLink>
          <span className="flex items-center gap-x-1.5 justify-self-end text-small-semi text-surface-on-variant">
            <Lock className="h-4 w-4 text-accent-fg" aria-hidden />
            <span className="hidden xsmall:inline">{t("Secure checkout")}</span>
          </span>
        </nav>
      </div>
      <div className="relative" data-testid="checkout-container">{children}</div>
    </div>
  )
}
