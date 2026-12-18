import { SiWhatsapp } from "@icons-pack/react-simple-icons"
import { CheckCircle2 } from "lucide-react"

import { getLocale } from "@lib/data/locale-actions"
import { WHATSAPP_URL } from "@lib/util/seo"
import { getTranslation } from "@lib/util/translations"
import ButtonLink from "@modules/common/components/button-link"
import CartTotals from "@modules/common/components/cart-totals"
import { buttonClasses } from "@modules/common/components/ui"
import Items from "@modules/order/components/items"
import OrderProgress from "@modules/order/components/order-progress"
import ShippingDetails from "@modules/order/components/shipping-details"
import PaymentDetails from "@modules/order/components/payment-details"
import { HttpTypes } from "@medusajs/types"

type OrderCompletedTemplateProps = {
  order: HttpTypes.StoreOrder
}

export default async function OrderCompletedTemplate({
  order,
}: OrderCompletedTemplateProps) {
  const locale = await getLocale()
  const t = (key: string) => getTranslation(locale, key)

  const orderDate = new Date(order.created_at).toLocaleDateString(
    locale ?? "fr-TN",
    { day: "numeric", month: "long", year: "numeric" }
  )
  const whatsappHref = `${WHATSAPP_URL}?text=${encodeURIComponent(
    t("Hello, I have a question about my order #{id}").replace(
      "{id}",
      `${order.display_id}`
    )
  )}`

  return (
    <div className="content-container py-10 small:py-16">
      <header
        className="mx-auto flex max-w-2xl flex-col items-center text-center"
        data-testid="order-complete-container"
      >
        <CheckCircle2 className="h-12 w-12 text-accent-fg" aria-hidden />
        <h1 className="mt-4 heading-display text-surface-on">
          {t("Thank you!")}
        </h1>
        <p className="mt-3 text-base text-surface-on">
          {t("Your order was placed successfully.")}
        </p>
        <p className="mt-2 text-sm text-surface-on-variant">
          {t("Order")}{" "}
          <span
            className="font-semibold text-surface-on"
            data-testid="order-id"
          >
            #{order.display_id}
          </span>{" "}
          · <span data-testid="order-date">{orderDate}</span>
        </p>
        <p className="mt-1 text-sm text-surface-on-variant">
          {t("A confirmation was sent to")}{" "}
          <span
            className="font-semibold text-surface-on"
            data-testid="order-email"
          >
            {order.email}
          </span>
        </p>
      </header>

      <div className="mx-auto mt-10 max-w-3xl rounded-large border border-outline-variant bg-surface-container-low p-4 small:p-6">
        <OrderProgress order={order} />
      </div>

      <div className="mt-12 grid grid-cols-1 gap-8 small:grid-cols-[1fr_380px]">
        <div className="flex flex-col gap-y-8">
          <section aria-labelledby="order-items">
            <h2
              id="order-items"
              className="mb-4 text-xl font-semibold text-surface-on"
            >
              {t("Summary")}
            </h2>
            <Items order={order} />
          </section>
          <ShippingDetails order={order} />
          <PaymentDetails order={order} />
        </div>

        <aside className="flex flex-col gap-y-4 small:sticky small:top-24 small:self-start">
          <div className="rounded-large border border-outline-variant bg-surface-container-low p-4 small:p-6">
            <CartTotals totals={order} />
          </div>
          <a
            href={whatsappHref}
            target="_blank"
            rel="noopener noreferrer"
            className={`${buttonClasses({
              variant: "secondary",
              size: "large",
            })} w-full`}
          >
            <SiWhatsapp className="h-4 w-4" aria-hidden />
            {t("A question about my order")}
          </a>
          <ButtonLink href="/store" size="large" className="w-full">
            {t("Continue shopping")}
          </ButtonLink>
        </aside>
      </div>
    </div>
  )
}
