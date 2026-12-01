import { HttpTypes } from "@medusajs/types"

/** Values of the product option with this title (case-insensitive), e.g. "size". */
export const getOptionValues = (
  product: HttpTypes.StoreProduct,
  title: string
) =>
  product.options
    ?.find((o) => o.title?.toLowerCase() === title)
    ?.values?.map((v) => v.value)
    .filter(Boolean) ?? []

/** Brand from the product's "Brand" option, falling back to its collection. */
export const getProductBrand = (product: HttpTypes.StoreProduct) =>
  getOptionValues(product, "brand")[0] || product.collection?.title || undefined

/**
 * Condition grades, set per product as `metadata.condition` in the Medusa
 * admin. Labels and descriptions are translation keys.
 */
export const CONDITION_GRADES = {
  new: {
    label: "New",
    description: "Never used, with or without original packaging.",
  },
  like_new: {
    label: "Like new",
    description: "Used once or twice. No visible signs of wear.",
  },
  very_good: {
    label: "Very good",
    description: "Light signs of use that do not affect performance.",
  },
  good: {
    label: "Good",
    description: "Visible wear (scuffs, paint chips) — fully playable.",
  },
  fair: {
    label: "Fair",
    description: "Marked wear, priced accordingly. See photos for details.",
  },
} as const

export type ConditionGrade = keyof typeof CONDITION_GRADES

export const getProductCondition = (product: HttpTypes.StoreProduct) => {
  const value = product.metadata?.condition
  if (typeof value !== "string") return undefined
  const key = value.trim().toLowerCase().replace(/[\s-]+/g, "_")
  return key in CONDITION_GRADES ? (key as ConditionGrade) : undefined
}

/** Every variant tracks stock and none is left (or can be backordered). */
export const isProductSoldOut = (product: HttpTypes.StoreProduct) => {
  const variants = product.variants ?? []
  return (
    variants.length > 0 &&
    variants.every(
      (v) =>
        v.manage_inventory &&
        !v.allow_backorder &&
        (v.inventory_quantity ?? 0) <= 0
    )
  )
}
