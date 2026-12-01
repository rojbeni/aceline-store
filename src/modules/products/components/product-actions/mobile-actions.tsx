"use client"

import { Dialog, Transition } from "@headlessui/react"
import { Button, clx } from "@modules/common/components/ui"
import React, { Fragment, useMemo } from "react"
import { useTranslation } from "@lib/context/translation-context"

import useToggleState from "@lib/hooks/use-toggle-state"
import ChevronDown from "@modules/common/icons/chevron-down"
import X from "@modules/common/icons/x"

import { getProductPrice } from "@lib/util/get-product-price"
import OptionSelect from "./option-select"
import { HttpTypes } from "@medusajs/types"
import { isSimpleProduct } from "@lib/util/product"

type MobileActionsProps = {
  product: HttpTypes.StoreProduct
  variant?: HttpTypes.StoreProductVariant
  options: Record<string, string | undefined>
  updateOptions: (title: string, value: string) => void
  inStock?: boolean
  handleAddToCart: () => void
  isAdding?: boolean
  show: boolean
  optionsDisabled: boolean
}

const MobileActions: React.FC<MobileActionsProps> = ({
  product,
  variant,
  options,
  updateOptions,
  inStock,
  handleAddToCart,
  isAdding,
  show,
  optionsDisabled,
}) => {
  const { t } = useTranslation()
  const { state, open, close } = useToggleState()

  const price = getProductPrice({
    product: product,
    variantId: variant?.id,
  })

  const selectedPrice = useMemo(() => {
    if (!price) {
      return null
    }
    const { variantPrice, cheapestPrice } = price

    return variantPrice || cheapestPrice || null
  }, [price])

  const isSimple = isSimpleProduct(product)

  return (
    <>
      <div
        className={clx("lg:hidden inset-x-0 bottom-0 fixed z-50", {
          "pointer-events-none": !show,
        })}
      >
        <Transition
          as={Fragment}
          show={show}
          enter="ease-in-out duration-300"
          enterFrom="opacity-0"
          enterTo="opacity-100"
          leave="ease-out duration-200"
          leaveFrom="opacity-100"
          leaveTo="opacity-0"
        >
          <div
            className="bg-surface-container-high text-surface-on flex flex-col gap-y-3 px-4 pt-3 pb-[max(0.75rem,env(safe-area-inset-bottom))] w-full border-t border-outline-variant shadow-[0_-8px_24px_rgba(0,0,0,0.12)]"
            data-testid="mobile-actions"
          >
            <div className="flex items-center justify-between gap-x-3">
              <span
                className="truncate text-sm font-medium"
                data-testid="mobile-title"
              >
                {product.title}
              </span>
              {selectedPrice ? (
                <div className="flex shrink-0 items-baseline gap-x-2">
                  {selectedPrice.price_type === "sale" && (
                    <span className="line-through text-small-regular text-surface-on-variant">
                      {selectedPrice.original_price}
                    </span>
                  )}
                  <span className="text-base font-bold">
                    {selectedPrice.calculated_price}
                  </span>
                </div>
              ) : null}
            </div>
            <div className={clx("grid grid-cols-2 w-full gap-x-3", {
              "!grid-cols-1": isSimple
            })}>
              {!isSimple && <Button
                onClick={open}
                variant="secondary"
                size="large"
                className="w-full min-w-0 px-3 text-sm [&>span]:w-full [&>span]:min-w-0"
                data-testid="mobile-actions-button"
              >
                <div className="flex items-center justify-between gap-x-2 w-full min-w-0">
                  <span className="truncate">
                    {variant
                      ? (product.options ?? [])
                          .filter((o) => (o.values?.length ?? 0) > 1)
                          .map((o) => options[o.id])
                          .filter(Boolean)
                          .join(" / ")
                      : t("Choose options")}
                  </span>
                  <ChevronDown className="shrink-0" />
                </div>
              </Button>}
              {/* The options button already prompts for a choice, so this
                  one stays "Add to cart" (disabled) until a variant is set. */}
              <Button
                onClick={handleAddToCart}
                disabled={!inStock || !variant}
                size="large"
                className="w-full min-w-0 px-3 text-sm"
                isLoading={isAdding}
                data-testid="mobile-cart-button"
              >
                <span className="truncate">
                  {variant && !inStock ? t("Out of stock") : t("Add to cart")}
                </span>
              </Button>
            </div>
          </div>
        </Transition>
      </div>
      <Transition appear show={state} as={Fragment}>
        <Dialog as="div" className="relative z-[75]" onClose={close}>
          <Transition.Child
            as={Fragment}
            enter="ease-out duration-300"
            enterFrom="opacity-0"
            enterTo="opacity-100"
            leave="ease-out duration-150"
            leaveFrom="opacity-100"
            leaveTo="opacity-0"
          >
            <div className="fixed inset-0 bg-black/60 backdrop-blur-sm" />
          </Transition.Child>

          <div className="fixed bottom-0 inset-x-0">
            <div className="flex min-h-full h-full items-center justify-center text-center">
              <Transition.Child
                as={Fragment}
                enter="ease-out duration-300"
                enterFrom="opacity-0"
                enterTo="opacity-100"
                leave="ease-out duration-150"
                leaveFrom="opacity-100"
                leaveTo="opacity-0"
              >
                <Dialog.Panel
                  className="w-full h-full transform overflow-hidden text-left flex flex-col gap-y-3"
                  data-testid="mobile-actions-modal"
                >
                  <div className="w-full flex justify-end pr-6">
                    <button
                      onClick={close}
                      className="bg-surface-container-lowest w-12 h-12 rounded-full text-surface-on flex justify-center items-center"
                      data-testid="close-modal-button"
                      aria-label={t("Close")}
                    >
                      <X />
                    </button>
                  </div>
                  <div className="bg-surface-container-lowest rounded-t-large px-6 pt-8 pb-[max(3rem,env(safe-area-inset-bottom))]">
                    {(product.variants?.length ?? 0) > 1 && (
                      <div className="flex flex-col gap-y-6">
                        {(product.options || [])
                          .filter((o) => (o.values?.length ?? 0) > 1)
                          .map((option) => {
                          return (
                            <div key={option.id}>
                              <OptionSelect
                                option={option}
                                current={options[option.id]}
                                updateOption={updateOptions}
                                title={option.title ?? ""}
                                disabled={optionsDisabled}
                              />
                            </div>
                          )
                        })}
                      </div>
                    )}
                  </div>
                </Dialog.Panel>
              </Transition.Child>
            </div>
          </div>
        </Dialog>
      </Transition>
    </>
  )
}

export default MobileActions
