"use client"

import { HttpTypes } from "@medusajs/types"
import { useTranslation } from "@lib/context/translation-context"
import { Text } from "@modules/common/components/ui"

type LineItemOptionsProps = {
  variant: HttpTypes.StoreProductVariant | undefined
  "data-testid"?: string
  "data-value"?: HttpTypes.StoreProductVariant
}

// Brand is already part of the product title, so it isn't repeated here.
const HIDDEN_OPTIONS = ["brand"]

const LineItemOptions = ({
  variant,
  "data-testid": dataTestid,
  "data-value": dataValue,
}: LineItemOptionsProps) => {
  const { t } = useTranslation()

  const options = (variant?.options ?? [])
    .filter((o) => o.value && o.option?.title)
    .filter((o) => !HIDDEN_OPTIONS.includes(o.option!.title!.toLowerCase()))

  // Option titles aren't always expanded on line items; fall back to the
  // variant title without the English "Variant:" prefix.
  const label = options.length
    ? options.map((o) => `${t(o.option!.title!)} : ${o.value}`).join(" · ")
    : variant?.title

  if (!label) {
    return null
  }

  return (
    <Text
      data-testid={dataTestid}
      data-value={dataValue}
      className="inline-block text-surface-on-variant w-full overflow-hidden text-ellipsis"
    >
      {label}
    </Text>
  )
}

export default LineItemOptions
