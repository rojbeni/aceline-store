"use client"

import { HttpTypes } from "@medusajs/types"
import { Text } from "@modules/common/components/ui"
import { Fragment } from "react"
import { useTranslation } from "@lib/context/translation-context"

type OrderDetailsProps = {
  order: HttpTypes.StoreOrder
  showStatus?: boolean
}

const OrderDetails = ({ order, showStatus }: OrderDetailsProps) => {
  const { t, locale } = useTranslation()
  const formatStatus = (str: string) => {
    const formatted = str.split("_").join(" ")

    return formatted.slice(0, 1).toUpperCase() + formatted.slice(1)
  }

  return (
    <div>
      <Text>
        {t("We have sent the order confirmation details to {email}.").split("{email}").map((part, index) => (
          <Fragment key={index}>
            {index > 0 && (
              <span
                className="text-surface-on font-semibold"
                data-testid="order-email"
              >
                {order.email}
              </span>
            )}
            {part}
          </Fragment>
        ))}
      </Text>
      <Text className="mt-2">
        {t("Order date: ")}
        <span data-testid="order-date">
          {new Date(order.created_at).toLocaleDateString(locale ?? "fr-TN")}
        </span>
      </Text>
      <Text className="mt-2 text-accent-fg">
        {t("Order number: ")}<span data-testid="order-id">{order.display_id}</span>
      </Text>

      <div className="flex items-center text-sm gap-x-4 mt-4">
        {showStatus && (
          <>
            <Text>
              {t("Order status: ")}
              <span className="text-surface-on-variant " data-testid="order-status">
                {t(formatStatus(order.fulfillment_status))}
              </span>
            </Text>
            <Text>
              {t("Payment status: ")}
              <span
                className="text-surface-on-variant "
                sata-testid="order-payment-status"
              >
                {t(formatStatus(order.payment_status))}
              </span>
            </Text>
          </>
        )}
      </div>
    </div>
  )
}

export default OrderDetails
