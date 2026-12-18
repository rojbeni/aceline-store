"use client"

import { HttpTypes } from "@medusajs/types"
import { useTranslation } from "@lib/context/translation-context"

import Item from "@modules/order/components/item"

type ItemsProps = {
  order: HttpTypes.StoreOrder
}

const Items = ({ order }: ItemsProps) => {
  const { t } = useTranslation()
  // Copy before sorting: the order object is shared with sibling sections
  const items = [...(order.items ?? [])].sort((a, b) =>
    (a.created_at ?? "") > (b.created_at ?? "") ? -1 : 1
  )
  const count = items.reduce((sum, item) => sum + item.quantity, 0)

  return (
    <section
      className="rounded-large border border-outline-variant bg-surface-container-low p-4 small:p-6"
      aria-labelledby="order-items"
    >
      <h2 id="order-items" className="text-lg font-semibold text-surface-on">
        {t("Items ({n})").replace("{n}", `${count}`)}
      </h2>
      <ul
        className="mt-2 divide-y divide-outline-variant"
        data-testid="products-table"
      >
        {items.map((item) => (
          <Item key={item.id} item={item} currencyCode={order.currency_code} />
        ))}
      </ul>
    </section>
  )
}

export default Items
