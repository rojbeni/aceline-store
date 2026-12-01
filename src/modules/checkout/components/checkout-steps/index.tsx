"use client"

import { Check } from "lucide-react"
import { useSearchParams } from "next/navigation"

import { useTranslation } from "@lib/context/translation-context"
import { clx } from "@modules/common/components/ui"

const STEPS = [
  { id: "address", label: "Address" },
  { id: "delivery", label: "Delivery" },
  { id: "payment", label: "Payment" },
  { id: "review", label: "Review" },
] as const

/** Progress indicator mirroring the ?step= param the checkout sections use. */
const CheckoutSteps = () => {
  const { t } = useTranslation()
  const step = useSearchParams().get("step") ?? "address"
  const current = Math.max(
    STEPS.findIndex((s) => s.id === step),
    0
  )

  return (
    <nav aria-label={t("Checkout steps")} data-testid="checkout-steps">
      <ol className="grid grid-cols-4 gap-2">
        {STEPS.map((s, i) => {
          const done = i < current
          const active = i === current
          return (
            <li
              key={s.id}
              className="flex flex-col gap-y-2"
              aria-current={active ? "step" : undefined}
            >
              <span
                className={clx(
                  "h-1 rounded-full",
                  done || active ? "bg-accent-fg" : "bg-surface-container-highest"
                )}
              />
              <span
                className={clx(
                  "flex items-center gap-x-1 text-small-semi",
                  active ? "text-surface-on" : "text-surface-on-variant"
                )}
              >
                {done && <Check className="h-3.5 w-3.5 text-accent-fg" aria-hidden />}
                {t(s.label)}
              </span>
            </li>
          )
        })}
      </ol>
    </nav>
  )
}

export default CheckoutSteps
