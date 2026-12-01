"use client"

import { ShoppingCart } from "lucide-react"
import { useTranslation } from "@lib/context/translation-context"

type CartTriggerButtonProps = {
  itemCount: number
  onClick: () => void
}

const CartTriggerButton = ({ itemCount, onClick }: CartTriggerButtonProps) => {
  const { t } = useTranslation()
  return (
    <button
      onClick={onClick}
      className="relative flex h-11 w-11 items-center justify-center rounded-full text-surface-on hover:bg-surface-container-high transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-focus"
      data-testid="nav-cart-link"
      aria-label={
        itemCount > 0
          ? `${t("Open cart")} (${itemCount})`
          : t("Open cart")
      }
    >
      <div className="relative">
        <ShoppingCart size={20} />
        {itemCount > 0 && (
          <span className="absolute -top-2 -right-2 bg-primary text-primary-foreground dark:bg-primary-container dark:text-primary-foreground text-[11px] font-bold rounded-full min-w-[18px] h-[18px] flex items-center justify-center px-1 border-2 border-surface"
            aria-hidden>
            {itemCount}
          </span>
        )}
      </div>
    </button>
  )
}

export default CartTriggerButton
