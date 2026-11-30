import { Text, clx } from "@modules/common/components/ui"
import { VariantPrice } from "types/global"

export default function PreviewPrice({ price }: { price: VariantPrice }) {
  if (!price) {
    return null
  }

  return (
    <div className="flex items-baseline gap-x-2">
      {price.price_type === "sale" && (
        <Text
          className="text-xs text-surface-on-variant line-through"
          data-testid="original-price"
        >
          {price.original_price}
        </Text>
      )}
      <Text
        className={clx(
          "text-sm font-semibold whitespace-nowrap",
          price.price_type === "sale"
            ? "text-primary-on-container dark:text-primary-container"
            : "text-surface-on"
        )}
        data-testid="price"
      >
        {price.calculated_price}
      </Text>
    </div>
  )
}
