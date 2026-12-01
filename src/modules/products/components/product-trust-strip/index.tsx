import { MessageCircle, RotateCcw, Truck } from "lucide-react"

import { getLocale } from "@lib/data/locale-actions"
import { RETURN_POLICY, SHIPPING_POLICY } from "@lib/util/store-policy"
import { WHATSAPP_URL } from "@lib/util/seo"
import { getTranslation } from "@lib/util/translations"

/** Delivery, returns and help, right under the buy button — these decide the sale. */
export default async function ProductTrustStrip() {
  const locale = await getLocale()
  const t = (key: string) => getTranslation(locale, key)

  const items = [
    {
      icon: Truck,
      title: t("Delivery in {days} days").replace(
        "{days}",
        `${SHIPPING_POLICY.deliveryDays}`
      ),
      body: t("Anywhere in Tunisia · {fee} {currency}")
        .replace("{fee}", `${SHIPPING_POLICY.fee}`)
        .replace("{currency}", SHIPPING_POLICY.currencyLabel),
    },
    {
      icon: RotateCcw,
      title: t("{days} working days to return your item").replace(
        "{days}",
        `${RETURN_POLICY.windowWorkingDays}`
      ),
      body: t("Refund within {days} working days").replace(
        "{days}",
        `${RETURN_POLICY.refundWorkingDays}`
      ),
    },
    {
      icon: MessageCircle,
      title: t("A question about this item?"),
      body: t("Ask us on WhatsApp for extra photos"),
      href: WHATSAPP_URL,
    },
  ]

  return (
    <ul
      // One stacked list: the info column is at most 420px, too narrow for
      // three side-by-side cards without wrapping every title.
      className="flex flex-col divide-y divide-outline-variant overflow-hidden rounded-rounded border border-outline-variant"
      data-testid="product-trust-strip"
    >
      {items.map(({ icon: Icon, title, body, href }) => {
        const content = (
          <>
            <Icon className="mt-0.5 h-4 w-4 shrink-0 text-accent-fg" aria-hidden />
            <div className="flex flex-col">
              <span className="text-small-semi text-surface-on">{title}</span>
              <span className="text-small-regular text-surface-on-variant">
                {body}
              </span>
            </div>
          </>
        )
        const className =
          "flex items-start gap-x-3 px-4 py-3"

        return (
          <li key={title}>
            {href ? (
              <a
                href={href}
                target="_blank"
                rel="noopener noreferrer"
                className={`${className} transition-colors hover:bg-surface-container-low focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-focus`}
              >
                {content}
              </a>
            ) : (
              <div className={className}>{content}</div>
            )}
          </li>
        )
      })}
    </ul>
  )
}
