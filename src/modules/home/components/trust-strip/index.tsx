import { BadgePercent, RotateCcw, ShieldCheck, Truck } from "lucide-react"

import { getLocale } from "@lib/data/locale-actions"
import { RETURN_POLICY, SHIPPING_POLICY } from "@lib/util/store-policy"
import { getTranslation } from "@lib/util/translations"

/** Four proof points directly under the hero. */
export default async function TrustStrip() {
  const locale = await getLocale()
  const t = (key: string) => getTranslation(locale, key)

  const items = [
    { icon: ShieldCheck, label: t("20-point inspected") },
    { icon: BadgePercent, label: t("Save Up To 60% vs. Retail") },
    {
      icon: Truck,
      label: t("Delivery in {days} days").replace(
        "{days}",
        `${SHIPPING_POLICY.deliveryDays}`
      ),
    },
    {
      icon: RotateCcw,
      label: t("{days} working days to return your item").replace(
        "{days}",
        `${RETURN_POLICY.windowWorkingDays}`
      ),
    },
  ]

  return (
    <section
      className="border-b border-outline-variant bg-surface-container-low"
      aria-label={t("Why shop with us")}
    >
      <ul className="content-container grid grid-cols-2 gap-x-4 gap-y-5 py-6 small:grid-cols-4">
        {items.map(({ icon: Icon, label }) => (
          <li key={label} className="flex items-center gap-x-3">
            <Icon className="h-5 w-5 shrink-0 text-accent-fg" aria-hidden />
            <span className="text-small-semi text-surface-on">{label}</span>
          </li>
        ))}
      </ul>
    </section>
  )
}
