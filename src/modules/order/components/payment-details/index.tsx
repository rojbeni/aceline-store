"use client"

import { isStripeLike, paymentInfoMap } from "@lib/constants"
import { convertToLocale } from "@lib/util/money"
import { HttpTypes } from "@medusajs/types"
import { useTranslation } from "@lib/context/translation-context"

type PaymentDetailsProps = {
  order: HttpTypes.StoreOrder
}

const PaymentDetails = ({ order }: PaymentDetailsProps) => {
  const { t, locale } = useTranslation()
  const payment = order.payment_collections?.[0]?.payments?.[0]

  if (!payment) {
    return null
  }

  // Unknown providers fall back to a generic label instead of crashing
  const info = paymentInfoMap[payment.provider_id]
  const formatDate = (date?: Date | string | null) =>
    date
      ? new Date(date).toLocaleDateString(locale ?? "fr-TN", {
          day: "numeric",
          month: "long",
          year: "numeric",
        })
      : ""
  const status = payment.captured_at
    ? t("Paid on {date}").replace("{date}", formatDate(payment.captured_at))
    : t("Authorized on {date}").replace(
        "{date}",
        formatDate(payment.created_at)
      )

  return (
    <section
      className="rounded-large border border-outline-variant bg-surface-container-low p-4 small:p-6"
      aria-labelledby="order-payment"
    >
      <h2 id="order-payment" className="text-lg font-semibold text-surface-on">
        {t("Payment")}
      </h2>
      <div className="mt-4 flex items-center gap-x-4">
        <span className="flex h-10 w-14 shrink-0 items-center justify-center rounded-base border border-outline-variant bg-surface-container-high text-surface-on">
          {info?.icon}
        </span>
        <div className="flex min-w-0 flex-1 flex-col text-sm">
          <span
            className="font-medium text-surface-on"
            data-testid="payment-method"
          >
            {t(info?.title ?? "Payment")}
            {isStripeLike(payment.provider_id) && payment.data?.card_last4
              ? ` •••• ${payment.data.card_last4}`
              : null}
          </span>
          <span className="text-surface-on-variant">{status}</span>
        </div>
        <span
          className="shrink-0 text-sm font-semibold text-surface-on"
          data-testid="payment-amount"
        >
          {convertToLocale({
            amount: payment.amount,
            currency_code: order.currency_code,
          })}
        </span>
      </div>
    </section>
  )
}

export default PaymentDetails
