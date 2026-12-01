"use client"

import OrderCard from "../order-card"
import ButtonLink from "@modules/common/components/button-link"
import { HttpTypes } from "@medusajs/types"
import { useTranslation } from "@lib/context/translation-context"

const OrderOverview = ({ orders }: { orders: HttpTypes.StoreOrder[] }) => {
  const { t } = useTranslation()

  if (orders?.length) {
    return (
      <div className="flex flex-col gap-y-8 w-full">
        {orders.map((o) => (
          <div
            key={o.id}
            className="border-b border-outline-variant pb-6 last:pb-0 last:border-none"
          >
            <OrderCard order={o} />
          </div>
        ))}
      </div>
    )
  }

  return (
    <div
      className="w-full flex flex-col items-center gap-y-4"
      data-testid="no-orders-container"
    >
      <h2 className="text-large-semi">{t("No orders yet")}</h2>
      <p className="text-base-regular text-surface-on-variant">
        {t("Your orders will appear here once you place one.")}
      </p>
      <div className="mt-4">
        <ButtonLink href="/store" data-testid="continue-shopping-button">
          {t("Continue shopping")}
        </ButtonLink>
      </div>
    </div>
  )
}

export default OrderOverview
