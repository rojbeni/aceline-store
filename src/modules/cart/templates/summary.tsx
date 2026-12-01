"use client"

import { Heading } from "@modules/common/components/ui"

import CartTotals from "@modules/common/components/cart-totals"
import Divider from "@modules/common/components/divider"
import DiscountCode from "@modules/checkout/components/discount-code"
import ButtonLink from "@modules/common/components/button-link"
import LocalizedClientLink from "@modules/common/components/localized-client-link"
import { SUPPORT_PAGES } from "@lib/util/site-pages"
import { Lock, RotateCcw, Truck } from "lucide-react"
import { RETURN_POLICY, SHIPPING_POLICY } from "@lib/util/store-policy"
import { HttpTypes } from "@medusajs/types"
import { useTranslation } from "@lib/context/translation-context"

type SummaryProps = {
  cart: HttpTypes.StoreCart
}

function getCheckoutStep(cart: HttpTypes.StoreCart) {
  if (!cart?.shipping_address?.address_1 || !cart.email) {
    return "address"
  } else if (cart?.shipping_methods?.length === 0) {
    return "delivery"
  } else {
    return "payment"
  }
}

const Summary = ({ cart }: SummaryProps) => {
  const { t } = useTranslation()
  const step = getCheckoutStep(cart)

  return (
    <div className="flex flex-col gap-y-4">
      <Heading level="h2" className="text-xl font-semibold text-surface-on">
        {t("Summary")}
      </Heading>
      <DiscountCode cart={cart} />
      <Divider />
      <CartTotals totals={cart} />
      <ButtonLink
        href={"/checkout?step=" + step}
        size="large"
        className="w-full"
        data-testid="checkout-button"
      >
        <Lock className="h-4 w-4" aria-hidden />
        {t("Go to checkout")}
      </ButtonLink>
      <ul className="flex flex-col gap-y-2 text-small-regular text-surface-on-variant">
        <li className="flex items-center gap-x-2">
          <Truck className="h-4 w-4 shrink-0 text-accent-fg" aria-hidden />
          {t("Delivered anywhere in Tunisia within {days} business days, for a flat fee of {fee} {currency}.")
            .replace("{days}", `${SHIPPING_POLICY.deliveryDays}`)
            .replace("{fee}", `${SHIPPING_POLICY.fee}`)
            .replace("{currency}", SHIPPING_POLICY.currencyLabel)}
        </li>
        <li className="flex items-center gap-x-2">
          <RotateCcw className="h-4 w-4 shrink-0 text-accent-fg" aria-hidden />
          <LocalizedClientLink
            href={SUPPORT_PAGES.shippingReturns}
            className="underline underline-offset-2 hover:text-surface-on"
          >
            {t("{days} working days to return your item").replace(
              "{days}",
              `${RETURN_POLICY.windowWorkingDays}`
            )}
          </LocalizedClientLink>
        </li>
      </ul>
    </div>
  )
}

export default Summary
