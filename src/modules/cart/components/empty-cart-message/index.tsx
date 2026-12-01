"use client"

import { ArrowRightMini } from "@medusajs/icons"
import { ShoppingBag } from "lucide-react"

import { Heading, Text } from "@modules/common/components/ui"
import ButtonLink from "@modules/common/components/button-link"
import { useTranslation } from "@lib/context/translation-context"

const EmptyCartMessage = () => {
  const { t } = useTranslation()

  return (
    <div
      className="py-32 small:py-48 px-2 flex flex-col justify-center items-center text-center"
      data-testid="empty-cart-message"
    >
      <div className="mb-6 rounded-full border border-outline-variant bg-surface-container-low p-5 text-surface-on-variant">
        <ShoppingBag className="h-8 w-8" aria-hidden />
      </div>
      <Heading level="h1" className="heading-1 text-surface-on">
        {t("Your shopping bag is empty.")}
      </Heading>
      <Text className="text-base-regular text-surface-on-variant mt-3 mb-8 max-w-[32rem]">
        {t("Tennis shoes and gear, inspected and ready for their second life.")}
      </Text>
      <ButtonLink
        href="/store"
        size="large"
        className="group px-8"
        data-testid="empty-cart-explore-link"
      >
        {t("Explore products")}
        <ArrowRightMini className="group-hover:translate-x-1 transition-transform" />
      </ButtonLink>
    </div>
  )
}

export default EmptyCartMessage
