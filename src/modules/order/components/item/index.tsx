import { HttpTypes } from "@medusajs/types"

import { convertToLocale } from "@lib/util/money"
import LineItemOptions from "@modules/common/components/line-item-options"
import Thumbnail from "@modules/products/components/thumbnail"

type ItemProps = {
  item: HttpTypes.StoreCartLineItem | HttpTypes.StoreOrderLineItem
  currencyCode: string
}

// Prices are formatted here rather than with LineItemPrice/LineItemUnitPrice:
// those are sized for the cart and force text-base, which breaks this row.
const Item = ({ item, currencyCode }: ItemProps) => {
  const total = item.total ?? 0
  const originalTotal = item.original_total ?? 0
  const hasReducedPrice = total < originalTotal
  const format = (amount: number) =>
    convertToLocale({ amount, currency_code: currencyCode })

  return (
    <li className="flex items-center gap-x-4 py-4" data-testid="product-row">
      <div className="w-16 shrink-0 overflow-hidden rounded-base">
        <Thumbnail thumbnail={item.thumbnail} size="square" />
      </div>

      <div className="flex min-w-0 flex-1 flex-col gap-y-0.5">
        <span
          className="truncate text-sm font-medium text-surface-on"
          data-testid="product-name"
        >
          {item.product_title}
        </span>
        {/* LineItemOptions renders a text-base <Text>; shrink it to match */}
        <div className="[&>p]:text-xs">
          <LineItemOptions
            variant={item.variant}
            data-testid="product-variant"
          />
        </div>
        <span className="text-xs tabular-nums text-surface-on-variant">
          <span data-testid="product-quantity">{item.quantity}</span> ×{" "}
          <span data-testid="product-unit-price">
            {format(total / item.quantity)}
          </span>
        </span>
      </div>

      <div className="flex shrink-0 flex-col items-end text-sm tabular-nums">
        {hasReducedPrice && (
          <span
            className="text-xs text-surface-on-variant line-through"
            data-testid="product-original-price"
          >
            {format(originalTotal)}
          </span>
        )}
        <span
          className={
            hasReducedPrice
              ? "font-semibold text-accent-fg"
              : "font-semibold text-surface-on"
          }
          data-testid="product-price"
        >
          {format(total)}
        </span>
      </div>
    </li>
  )
}

export default Item
