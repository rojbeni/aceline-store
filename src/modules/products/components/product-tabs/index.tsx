"use client"

import Back from "@modules/common/icons/back"
import FastDelivery from "@modules/common/icons/fast-delivery"

import Accordion from "@modules/common/components/accordion"
import { HttpTypes } from "@medusajs/types"
import { useTranslation } from "@lib/context/translation-context"
import { RETURN_POLICY, SHIPPING_POLICY } from "@lib/util/store-policy"

type ProductTabsProps = {
  product: HttpTypes.StoreProduct
}

const ProductTabs = ({ product }: ProductTabsProps) => {
  const { t } = useTranslation()
  const tabs = [
    {
      label: t("Product Information"),
      component: <ProductInfoTab product={product} />,
    },
    {
      label: t("Shipping & Returns"),
      component: <ShippingInfoTab />,
    },
  ]

  return (
    <div className="w-full">
      <Accordion type="multiple">
        {tabs.map((tab, i) => (
          <Accordion.Item
            key={i}
            title={tab.label}
            headingSize="medium"
            value={tab.label}
          >
            {tab.component}
          </Accordion.Item>
        ))}
      </Accordion>
    </div>
  )
}

// Specs are read from product metadata (set in the Medusa admin), so each
// category shows what matters for it: rackets get head size/balance/pattern,
// shoes get size and court surface. Only filled-in fields are rendered.
const SPEC_FIELDS: { key: string; label: string; unit?: string }[] = [
  { key: "head_size", label: "Head size", unit: "in²" },
  { key: "unstrung_weight", label: "Unstrung weight", unit: "g" },
  { key: "balance", label: "Balance", unit: "mm" },
  { key: "string_pattern", label: "String pattern" },
  { key: "grip_size", label: "Grip size" },
  { key: "strings", label: "Strings" },
  { key: "court_surface", label: "Court surface" },
  { key: "shoe_size", label: "Size (EU)" },
  { key: "outsole_wear", label: "Outsole wear" },
  { key: "insole_wear", label: "Insole wear" },
  { key: "model_year", label: "Model year" },
]

const ProductInfoTab = ({ product }: ProductTabsProps) => {
  const { t } = useTranslation()
  const metadata = (product.metadata ?? {}) as Record<string, unknown>

  const specs = [
    ...(product.type?.value
      ? [{ label: t("Type"), value: product.type.value }]
      : []),
    ...SPEC_FIELDS.filter(
      ({ key }) => metadata[key] !== undefined && metadata[key] !== ""
    ).map(({ key, label, unit }) => ({
      label: t(label),
      value: unit ? `${metadata[key]} ${unit}` : String(metadata[key]),
    })),
    ...(product.weight && metadata.unstrung_weight === undefined
      ? [{ label: t("Weight"), value: `${product.weight} g` }]
      : []),
    ...(product.material
      ? [{ label: t("Material"), value: product.material }]
      : []),
  ]

  if (!specs.length) {
    return (
      <p className="py-4 text-sm text-surface-on-variant">
        {t("Ask us on WhatsApp for extra photos")}
      </p>
    )
  }

  return (
    <dl className="grid grid-cols-2 gap-x-6 gap-y-3 py-4 text-sm">
      {specs.map(({ label, value }) => (
        <div key={label} className="flex flex-col">
          <dt className="text-surface-on-variant">{label}</dt>
          <dd className="font-medium text-surface-on">{value}</dd>
        </div>
      ))}
    </dl>
  )
}

const ShippingInfoTab = () => {
  const { t } = useTranslation()
  return (
    <div className="text-sm py-4">
      <div className="grid grid-cols-1 gap-y-5">
        <div className="flex items-start gap-x-2.5 text-surface-on-variant">
          <FastDelivery
            size={16}
            className="text-accent-fg flex-shrink-0"
          />
          <div>
            <span className="font-semibold text-surface-on">
              {t("Delivery in {days} days").replace(
                "{days}",
                `${SHIPPING_POLICY.deliveryDays}`
              )}
            </span>
            <p className="max-w-sm">
              {t(
                "Delivered anywhere in Tunisia within {days} business days, for a flat fee of {fee} {currency}."
              )
                .replace("{days}", `${SHIPPING_POLICY.deliveryDays}`)
                .replace("{fee}", `${SHIPPING_POLICY.fee}`)
                .replace("{currency}", SHIPPING_POLICY.currencyLabel)}
            </p>
          </div>
        </div>
        <div className="flex items-start gap-x-2.5 text-surface-on-variant">
          <Back
            size={16}
            className="text-accent-fg flex-shrink-0"
          />
          <div>
            <span className="font-semibold text-surface-on">
              {t("Right of withdrawal")}
            </span>
            <p className="max-w-sm">
              {t(
                "Under Tunisian Law No. {law}, you have {days} working days from receipt to return your item. Return shipping is at your expense; we refund you within {refundDays} working days of receiving it."
              )
                .replace("{law}", RETURN_POLICY.lawReference)
                .replace("{days}", `${RETURN_POLICY.windowWorkingDays}`)
                .replace("{refundDays}", `${RETURN_POLICY.refundWorkingDays}`)}
            </p>
          </div>
        </div>
      </div>
    </div>
  )
}

export default ProductTabs
