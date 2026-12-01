"use client"

import { convertToLocale } from "@lib/util/money"
import ButtonLink from "@modules/common/components/button-link"
import { useTranslation } from "@lib/context/translation-context"

type CartSummaryFooterProps = {
  subtotal: number
  currencyCode: string
  onNavigate: () => void
}

const CartSummaryFooter = ({
  subtotal,
  currencyCode,
  onNavigate,
}: CartSummaryFooterProps) => {
  const { t } = useTranslation()

  return (
    <div className="p-4 sm:p-6 flex flex-col gap-y-4 text-small-regular border-t border-outline-variant bg-surface-container-low">
      <div className="flex items-center justify-between gap-2">
        <span className="text-base font-semibold text-surface-on">
          {t("Subtotal")}{" "}
          <span className="font-normal text-surface-on-variant">
            ({t("excl. taxes")})
          </span>
        </span>
        <span
          className="text-lg font-bold text-surface-on"
          data-testid="cart-subtotal"
          data-value={subtotal}
        >
          {convertToLocale({ amount: subtotal, currency_code: currencyCode })}
        </span>
      </div>
      <ButtonLink
        href="/cart"
        onClick={onNavigate}
        size="large"
        className="w-full"
        data-testid="go-to-cart-button"
      >
        {t("Go to cart")}
      </ButtonLink>
    </div>
  )
}

export default CartSummaryFooter
