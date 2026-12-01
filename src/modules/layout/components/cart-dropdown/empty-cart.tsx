"use client"

import { ShoppingCart } from "lucide-react"
import ButtonLink from "@modules/common/components/button-link"
import { useTranslation } from "@lib/context/translation-context"

const EmptyCart = ({ onNavigate }: { onNavigate: () => void }) => {
  const { t } = useTranslation()

  return (
    <div className="flex-1 flex flex-col items-center justify-center p-6 text-center">
      <div className="bg-surface-container text-surface-on flex items-center justify-center w-12 h-12 rounded-full mb-4">
        <ShoppingCart size={24} />
      </div>
      <span className="text-surface-on font-semibold mb-1">
        {t("Your shopping bag is empty.")}
      </span>
      <p className="text-surface-on-variant text-small-regular mb-6 max-w-[240px]">
        {t("Add products to your cart to see them here.")}
      </p>
      <ButtonLink href="/store" onClick={onNavigate}>
        {t("Explore products")}
      </ButtonLink>
    </div>
  )
}

export default EmptyCart
