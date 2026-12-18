"use client"

import { XMark } from "@medusajs/icons"
import { HttpTypes } from "@medusajs/types"
import LocalizedClientLink from "@modules/common/components/localized-client-link"
import Help from "@modules/order/components/help"
import Items from "@modules/order/components/items"
import OrderDetails from "@modules/order/components/order-details"
import OrderProgress from "@modules/order/components/order-progress"
import OrderSummary from "@modules/order/components/order-summary"
import ShippingDetails from "@modules/order/components/shipping-details"
import React from "react"
import { useTranslation } from "@lib/context/translation-context"

type OrderDetailsTemplateProps = {
  order: HttpTypes.StoreOrder
}

const OrderDetailsTemplate: React.FC<OrderDetailsTemplateProps> = ({
  order,
}) => {
  const { t } = useTranslation()
  return (
    <div className="flex flex-col justify-center gap-y-4">
      <div className="flex gap-2 justify-between items-center">
        <h1 className="heading-1">{t("Order details")}</h1>
        <LocalizedClientLink
          href="/account/orders"
          className="flex gap-2 items-center text-surface-on-variant hover:text-surface-on"
          data-testid="back-to-overview-button"
        >
          <XMark /> {t("Back to overview")}
        </LocalizedClientLink>
      </div>
      <div
        className="flex flex-col gap-4 h-full bg-surface-container-lowest dark:bg-transparent w-full"
        data-testid="order-details-container"
      >
        <OrderDetails order={order} showStatus />
        <OrderProgress order={order} />
        <Items order={order} />
        <ShippingDetails order={order} />
        <OrderSummary order={order} />
        <Help />
      </div>
    </div>
  )
}

export default OrderDetailsTemplate
