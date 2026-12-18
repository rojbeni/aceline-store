import { SiFacebook, SiWhatsapp } from "@icons-pack/react-simple-icons"
import { Phone, RotateCcw, ShieldCheck, Truck } from "lucide-react"

import { listCategories } from "@lib/data/categories"
import { getLocale } from "@lib/data/locale-actions"
import {
  FACEBOOK_URL,
  PHONE_DISPLAY,
  PHONE_E164,
  WHATSAPP_URL,
} from "@lib/util/seo"
import { SUPPORT_PAGES } from "@lib/util/site-pages"
import { RETURN_POLICY, SHIPPING_POLICY } from "@lib/util/store-policy"
import { getTranslation } from "@lib/util/translations"
import LocalizedClientLink from "@modules/common/components/localized-client-link"
import FooterBottomBar from "@modules/layout/components/footer-bottom-bar"

const linkClassName =
  "inline-flex min-h-[32px] items-center gap-x-2 text-sm text-surface-on-variant transition-colors hover:text-accent-fg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-focus rounded-sm"

const FooterColumn = ({
  title,
  children,
}: {
  title: string
  children: React.ReactNode
}) => (
  <div className="flex flex-col gap-y-3">
    <h2 className="text-small-semi uppercase tracking-wider text-surface-on">
      {title}
    </h2>
    <ul className="flex flex-col gap-y-1">{children}</ul>
  </div>
)

export default async function Footer() {
  const [currentLocale, categories] = await Promise.all([
    getLocale(),
    listCategories({ fields: "id,name,handle,parent_category_id" }).catch(
      () => []
    ),
  ])
  const t = (key: string) => getTranslation(currentLocale, key)
  const topLevelCategories = categories
    .filter((c) => !c.parent_category_id)
    .slice(0, 6)

  return (
    // While the PDP's fixed mobile buy bar (MobileActions, lg:hidden) is on
    // screen it covers the bottom of the page — pad the footer to clear it.
    <footer
      className="w-full border-t border-outline-variant bg-surface-container-lowest [body:has([data-testid=mobile-actions])_&]:pb-32 lg:[body:has([data-testid=mobile-actions])_&]:pb-0"
      data-testid="footer"
    >
      <div className="content-container grid grid-cols-2 gap-x-6 gap-y-10 py-12 small:grid-cols-[1.4fr_1fr_1fr_1fr] small:py-16">
        <div className="col-span-2 flex flex-col gap-y-4 small:col-span-1">
          <span className="font-display text-3xl font-bold uppercase leading-none text-surface-on">
            Match Point<span className="text-accent-fg">.</span>
          </span>
          <p className="max-w-xs text-sm text-surface-on-variant">
            {t(
              "Every pair and every piece of gear is checked by our team before it is listed."
            )}
          </p>
          <ul className="flex flex-col gap-y-2 text-small-regular text-surface-on-variant">
            <li className="flex items-center gap-x-2">
              <ShieldCheck className="h-4 w-4 text-accent-fg" aria-hidden />
              {t("20-point inspected")}
            </li>
            <li className="flex items-center gap-x-2">
              <Truck className="h-4 w-4 text-accent-fg" aria-hidden />
              {t("Delivery in {days} days").replace(
                "{days}",
                `${SHIPPING_POLICY.deliveryDays}`
              )}
            </li>
            <li className="flex items-center gap-x-2">
              <RotateCcw className="h-4 w-4 text-accent-fg" aria-hidden />
              {t("{days} working days to return your item").replace(
                "{days}",
                `${RETURN_POLICY.windowWorkingDays}`
              )}
            </li>
          </ul>
        </div>

        <FooterColumn title={t("Shop")}>
          <li>
            <LocalizedClientLink href="/store" className={linkClassName}>
              {t("View all")}
            </LocalizedClientLink>
          </li>
          {topLevelCategories.map((category) => (
            <li key={category.id}>
              <LocalizedClientLink
                href={`/categories/${category.handle}`}
                className={linkClassName}
              >
                {category.name}
              </LocalizedClientLink>
            </li>
          ))}
        </FooterColumn>

        <FooterColumn title={t("Help")}>
          <li>
            <LocalizedClientLink
              href={SUPPORT_PAGES.contact}
              className={linkClassName}
              data-testid="footer-contact-link"
            >
              {t("Contact")}
            </LocalizedClientLink>
          </li>
          <li>
            <LocalizedClientLink
              href={SUPPORT_PAGES.shippingReturns}
              className={linkClassName}
              data-testid="footer-shipping-returns-link"
            >
              {t("Shipping & Returns")}
            </LocalizedClientLink>
          </li>
          <li>
            <LocalizedClientLink href="/account" className={linkClassName}>
              {t("Account")}
            </LocalizedClientLink>
          </li>
        </FooterColumn>

        <FooterColumn title={t("Contact")}>
          <li>
            <a href={`tel:${PHONE_E164}`} className={linkClassName}>
              <Phone className="h-4 w-4" aria-hidden />
              {PHONE_DISPLAY}
            </a>
          </li>
          <li>
            <a
              href={WHATSAPP_URL}
              target="_blank"
              rel="noopener noreferrer"
              className={linkClassName}
            >
              <SiWhatsapp className="h-4 w-4" aria-hidden />
              WhatsApp
            </a>
          </li>
          <li>
            <a
              href={FACEBOOK_URL}
              target="_blank"
              rel="noopener noreferrer"
              className={linkClassName}
            >
              <SiFacebook className="h-4 w-4" aria-hidden />
              Facebook
            </a>
          </li>
        </FooterColumn>
      </div>

      <div className="border-t border-outline-variant">
        <div className="content-container py-5">
          <FooterBottomBar
            rightsLabel={t("All rights reserved.")}
            locationLabel={t("Second-hand tennis gear · Tunisia")}
            links={[
              {
                href: SUPPORT_PAGES.privacy,
                label: t("Privacy policy"),
                "data-testid": "footer-privacy-link",
              },
            ]}
          />
        </div>
      </div>
    </footer>
  )
}
