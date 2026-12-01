"use client"

import { addToCart } from "@lib/data/cart"
import { useIntersection } from "@lib/hooks/use-in-view"
import { HttpTypes } from "@medusajs/types"
import { Button } from "@modules/common/components/ui"
import Divider from "@modules/common/components/divider"
import OptionSelect from "@modules/products/components/product-actions/option-select"
import { isEqual } from "lodash"
import { useParams, usePathname, useSearchParams } from "next/navigation"
import { useEffect, useMemo, useRef, useState, useCallback } from "react"
import ProductPrice from "../product-price"
import MobileActions from "./mobile-actions"
import { useRouter } from "next/navigation"
import { useTranslation } from "@lib/context/translation-context"
import LocalizedClientLink from "@modules/common/components/localized-client-link"
import { Check } from "lucide-react"

const ADDED_MESSAGE_MS = 5000

type ProductActionsProps = {
  product: HttpTypes.StoreProduct
  region: HttpTypes.StoreRegion
  disabled?: boolean
}

const optionsAsKeymap = (
  variantOptions: HttpTypes.StoreProductVariant["options"]
) => {
  return variantOptions?.reduce((acc: Record<string, string>, varopt) => {
    if (varopt.option_id) acc[varopt.option_id] = varopt.value
    return acc
  }, {})
}

/**
 * Starting selection: the variant in `?v_id=` if any; the only variant when
 * there is one; otherwise every option with a single value (e.g. Brand),
 * since that isn't a choice.
 */
const getInitialOptions = (
  product: HttpTypes.StoreProduct,
  variantId: string | null
): Record<string, string | undefined> => {
  const fromUrl = variantId
    ? product.variants?.find((v) => v.id === variantId)
    : undefined
  if (fromUrl) {
    return optionsAsKeymap(fromUrl.options) ?? {}
  }
  if (product.variants?.length === 1) {
    return optionsAsKeymap(product.variants[0].options) ?? {}
  }
  return Object.fromEntries(
    (product.options ?? [])
      .filter((o) => o.values?.length === 1)
      .map((o) => [o.id, o.values![0].value])
  )
}

export default function ProductActions({
  product,
  disabled,
}: ProductActionsProps) {
  const { t } = useTranslation()
  const router = useRouter()
  const pathname = usePathname()
  const searchParams = useSearchParams()

  // Chosen during the first render (not in an effect) so the server HTML
  // already shows "Add to cart" for a one-variant product.
  const [options, setOptions] = useState(() =>
    getInitialOptions(product, searchParams.get("v_id"))
  )
  const [isAdding, setIsAdding] = useState(false)
  const [addStatus, setAddStatus] = useState<"idle" | "added" | "error">("idle")
  const countryCode = useParams().countryCode as string

  // Same component instance can be reused for another product
  const [optionsFor, setOptionsFor] = useState(product.id)
  if (optionsFor !== product.id) {
    setOptionsFor(product.id)
    setOptions(getInitialOptions(product, null))
  }

  const choosableOptions = useMemo(
    () => (product.options ?? []).filter((o) => (o.values?.length ?? 0) > 1),
    [product.options]
  )
  const fixedOptions = useMemo(
    () => (product.options ?? []).filter((o) => o.values?.length === 1),
    [product.options]
  )

  const selectedVariant = useMemo(() => {
    if (!product.variants || product.variants.length === 0) {
      return
    }

    return product.variants.find((v) => {
      const variantOptions = optionsAsKeymap(v.options)
      return isEqual(variantOptions, options)
    })
  }, [product.variants, options])

  // update the options when a variant is selected
  const setOptionValue = (optionId: string, value: string) => {
    setOptions((prev) => ({
      ...prev,
      [optionId]: value,
    }))
  }

  //check if the selected options produce a valid variant
  const isValidVariant = useMemo(() => {
    return product.variants?.some((v) => {
      const variantOptions = optionsAsKeymap(v.options)
      return isEqual(variantOptions, options)
    })
  }, [product.variants, options])

  useEffect(() => {
    const params = new URLSearchParams(searchParams.toString())
    const value = isValidVariant ? selectedVariant?.id : null

    if (params.get("v_id") === value) {
      return
    }

    if (value) {
      params.set("v_id", value)
    } else {
      params.delete("v_id")
    }

    router.replace(pathname + "?" + params.toString())
  }, [selectedVariant, isValidVariant])

  // check if the selected variant is in stock
  const inStock = useMemo(() => {
    // If we don't manage inventory, we can always add to cart
    if (selectedVariant && !selectedVariant.manage_inventory) {
      return true
    }

    // If we allow back orders on the variant, we can add to cart
    if (selectedVariant?.allow_backorder) {
      return true
    }

    // If there is inventory available, we can add to cart
    if (
      selectedVariant?.manage_inventory &&
      (selectedVariant?.inventory_quantity || 0) > 0
    ) {
      return true
    }

    // Otherwise, we can't add to cart
    return false
  }, [selectedVariant])

  // Check if a specific option value is out of stock given the current selections of other options
  const isOptionValueDisabled = useCallback(
    (optionId: string, value: string) => {
      // Construct hypothetical selections
      const hypotheticalOptions = {
        ...options, [optionId]: value,
      }

      // Find all variants that match the hypothetical options
      const matchingVariants = product.variants?.filter((v) => {
        const variantOptions = optionsAsKeymap(v.options)
        if (!variantOptions) return false

        // Every option that is selected in hypotheticalOptions must match the variant option
        return Object.entries(hypotheticalOptions).every(([optId, optVal]) => {
          if (optVal === undefined) return true // skip if not selected
          return variantOptions[optId] === optVal
        })
      })

      // If there are no matching variants, it means this combination doesn't exist
      if (!matchingVariants || matchingVariants.length === 0) {
        return true
      }

      // Disabled if NONE of the matching variants are in stock
      const hasAnyInStock = matchingVariants.some((v) => {
        if (!v.manage_inventory) return true
        if (v.allow_backorder) return true
        return (v.inventory_quantity || 0) > 0
      })

      return !hasAnyInStock
    },
    [options, product.variants]
  )

  const actionsRef = useRef<HTMLDivElement>(null)

  const inView = useIntersection(actionsRef, "0px")

  // add the selected variant to the cart
  const handleAddToCart = async () => {
    if (!selectedVariant?.id) return null
    setIsAdding(true)
    setAddStatus("idle")
    try {
      await addToCart({ variantId: selectedVariant.id, quantity: 1, countryCode })
      setAddStatus("added")
    } catch {
      setAddStatus("error")
    } finally {
      setIsAdding(false)
    }
  }

  // The success confirmation is non-critical (the cart badge also updates),
  // so it clears itself; errors stay until the next attempt.
  useEffect(() => {
    if (addStatus !== "added") return
    const timeout = setTimeout(() => setAddStatus("idle"), ADDED_MESSAGE_MS)
    return () => clearTimeout(timeout)
  }, [addStatus])

  return (
    <>
      <div className="flex flex-col gap-y-3" ref={actionsRef}>
        <div>
          {product.variants && (
            <div className="flex flex-col gap-y-3">
              {fixedOptions.length > 0 && (
                <dl className="flex flex-wrap gap-x-4 gap-y-1 text-small-regular">
                  {fixedOptions.map((option) => (
                    <div key={option.id} className="flex gap-x-1">
                      <dt className="text-surface-on-variant">
                        {t(option.title ?? "")} :
                      </dt>
                      <dd className="font-medium text-surface-on">
                        {option.values?.[0]?.value}
                      </dd>
                    </div>
                  ))}
                </dl>
              )}
              {choosableOptions.map((option) => {
                return (
                  <div key={option.id}>
                    <OptionSelect
                      option={option}
                      current={options[option.id]}
                      updateOption={setOptionValue}
                      title={option.title ?? ""}
                      data-testid="product-options"
                      disabled={!!disabled || isAdding}
                      isValDisabled={(val) =>
                        isOptionValueDisabled(option.id, val)
                      }
                    />
                  </div>
                )
              })}
              <Divider />
            </div>
          )}
        </div>

        <ProductPrice product={product} variant={selectedVariant} />

        <Button
          onClick={handleAddToCart}
          disabled={
            !inStock ||
            !selectedVariant ||
            !!disabled ||
            isAdding ||
            !isValidVariant
          }
          variant="primary"
          size="large"
          className="w-full text-small-semi uppercase tracking-wider"
          isLoading={isAdding}
          data-testid="add-product-button"
        >
          {!selectedVariant
            ? t("Select variant")
            : !inStock || !isValidVariant
              ? t("Out of stock")
              : t("Add to cart")}
        </Button>
        <div aria-live="polite" className="min-h-[1.25rem]">
          {addStatus === "added" && (
            <p className="flex items-center gap-x-2 text-small-regular text-surface-on">
              <Check className="h-4 w-4 text-accent-fg" aria-hidden />
              {t("Added to your cart")}
              <span aria-hidden>·</span>
              <LocalizedClientLink
                href="/cart"
                className="font-semibold underline underline-offset-2"
              >
                {t("View cart")}
              </LocalizedClientLink>
            </p>
          )}
          {addStatus === "error" && (
            <p role="alert" className="text-small-regular text-danger">
              {t("Could not add this item to your cart. Please try again.")}
            </p>
          )}
        </div>
        <MobileActions
          product={product}
          variant={selectedVariant}
          options={options}
          updateOptions={setOptionValue}
          inStock={inStock}
          handleAddToCart={handleAddToCart}
          isAdding={isAdding}
          show={!inView}
          optionsDisabled={!!disabled || isAdding}
        />
      </div>
    </>
  )
}
