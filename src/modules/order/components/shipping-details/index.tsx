"use client"

import { MapPin, Phone, Truck } from "lucide-react"

import { convertToLocale } from "@lib/util/money"
import { HttpTypes } from "@medusajs/types"
import { useTranslation } from "@lib/context/translation-context"

type ShippingDetailsProps = {
  order: HttpTypes.StoreOrder
}

const ShippingDetails = ({ order }: ShippingDetailsProps) => {
  const { t, locale } = useTranslation()
  const address = order.shipping_address
  const method = order.shipping_methods?.[0]

  const countryName = (code?: string | null) => {
    if (!code) return null
    try {
      return (
        new Intl.DisplayNames([locale ?? "fr-TN"], { type: "region" }).of(
          code.toUpperCase()
        ) ?? code.toUpperCase()
      )
    } catch {
      return code.toUpperCase()
    }
  }

  // Skip empty parts so a missing postal code or address line leaves no gap
  const addressLines = [
    [address?.first_name, address?.last_name].filter(Boolean).join(" "),
    address?.address_1,
    address?.address_2,
    [address?.postal_code, address?.city].filter(Boolean).join(" "),
    countryName(address?.country_code),
  ].filter(Boolean)

  const sections = [
    {
      icon: MapPin,
      title: t("Shipping Address"),
      testId: "shipping-address-summary",
      lines: addressLines,
    },
    {
      icon: Phone,
      title: t("Contact"),
      testId: "shipping-contact-summary",
      lines: [address?.phone, order.email].filter(Boolean),
    },
    {
      icon: Truck,
      title: t("Method"),
      testId: "shipping-method-summary",
      lines: method
        ? [
            (method as { name?: string }).name,
            method.total
              ? convertToLocale({
                  amount: method.total,
                  currency_code: order.currency_code,
                })
              : t("Free"),
          ].filter(Boolean)
        : [],
    },
  ]

  return (
    <section
      className="rounded-large border border-outline-variant bg-surface-container-low p-4 small:p-6"
      aria-labelledby="order-delivery"
    >
      <h2 id="order-delivery" className="text-lg font-semibold text-surface-on">
        {t("Delivery")}
      </h2>
      <div className="mt-4 grid grid-cols-1 gap-5 xsmall:grid-cols-3">
        {sections.map(({ icon: Icon, title, testId, lines }) => (
          <div key={testId} className="flex gap-x-3" data-testid={testId}>
            <Icon
              size={16}
              className="mt-0.5 shrink-0 text-accent-fg"
              aria-hidden
            />
            <div className="flex min-w-0 flex-col text-sm">
              <span className="mb-1 font-medium text-surface-on">{title}</span>
              {lines.map((line, i) => (
                <span key={i} className="break-words text-surface-on-variant">
                  {line}
                </span>
              ))}
            </div>
          </div>
        ))}
      </div>
    </section>
  )
}

export default ShippingDetails
