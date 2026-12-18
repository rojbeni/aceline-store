"use client"

import { HttpTypes } from "@medusajs/types"
import { Check, CircleX } from "lucide-react"

import { useTranslation } from "@lib/context/translation-context"
import { SHIPPING_POLICY } from "@lib/util/store-policy"
import { clx } from "@modules/common/components/ui"

type OrderProgressProps = {
  order: HttpTypes.StoreOrder
}

type Step = {
  label: string
  date: Date | string | null
  reached: boolean
  /** What to expect, shown until the step is reached */
  hint?: string
}

// Earliest non-null value of a fulfillment date across all fulfillments
const earliest = (
  fulfillments: HttpTypes.StoreOrderFulfillment[],
  key: "created_at" | "shipped_at" | "delivered_at"
) =>
  fulfillments
    .map((f) => f[key])
    .filter((d): d is Date => !!d)
    .sort((a, b) => new Date(a).getTime() - new Date(b).getTime())[0] ?? null

const OrderProgress = ({ order }: OrderProgressProps) => {
  const { t, locale } = useTranslation()

  const formatDate = (date: Date | string | null) =>
    date
      ? new Date(date).toLocaleDateString(locale ?? "fr-TN", {
          day: "numeric",
          month: "short",
        })
      : null

  if (order.status === "canceled") {
    return (
      <div
        className="flex items-center gap-3 rounded-large border border-outline-variant bg-surface-container-low p-4 text-surface-on"
        data-testid="order-progress"
      >
        <CircleX size={20} className="shrink-0 text-surface-on-variant" />
        <span className="text-sm">{t("This order has been canceled.")}</span>
      </div>
    )
  }

  const fulfillments = (order.fulfillments ?? []).filter((f) => !f.canceled_at)
  const status = order.fulfillment_status

  // Dates come from the fulfillments; the status is a fallback for when a
  // step was recorded without a date (e.g. marked delivered directly)
  const deliveredAt = earliest(fulfillments, "delivered_at")
  const delivered = !!deliveredAt || status === "delivered"
  const shippedAt = earliest(fulfillments, "shipped_at")
  const shipped =
    delivered ||
    !!shippedAt ||
    ["shipped", "partially_shipped", "partially_delivered"].includes(status)
  const preparingAt = earliest(fulfillments, "created_at")
  const preparing =
    shipped || fulfillments.length > 0 || status === "partially_fulfilled"

  const steps: Step[] = [
    { label: t("Order placed"), date: order.created_at, reached: true },
    {
      label: t("Preparing"),
      date: preparingAt,
      reached: preparing,
      hint: t("Within {days} business day").replace(
        "{days}",
        `${SHIPPING_POLICY.handlingDays.max}`
      ),
    },
    {
      label: t("Shipped"),
      date: shippedAt,
      reached: shipped,
      hint: t("We send you the tracking details"),
    },
    {
      label: t("Delivered"),
      date: deliveredAt,
      reached: delivered,
      hint: t("Delivery in {days} days").replace(
        "{days}",
        `${SHIPPING_POLICY.deliveryDays}`
      ),
    },
  ]

  const current = steps.filter((s) => s.reached).length - 1

  return (
    <ol
      className="flex flex-col gap-y-0 small:grid small:grid-cols-4"
      aria-label={t("Order progress")}
      data-testid="order-progress"
    >
      {steps.map((step, i) => {
        const isLast = i === steps.length - 1
        const lineDone = i < current

        return (
          <li
            key={step.label}
            className="relative flex gap-x-3 pb-6 last:pb-0 small:flex-col small:items-center small:gap-y-2 small:pb-0 small:text-center"
            aria-current={i === current ? "step" : undefined}
          >
            {/* Connector to the next step: vertical on mobile, horizontal from small up */}
            {!isLast && (
              <span
                aria-hidden
                className={clx(
                  "absolute left-[13px] top-7 h-[calc(100%-28px)] w-0.5 small:left-[calc(50%+18px)] small:top-[13px] small:h-0.5 small:w-[calc(100%-36px)]",
                  lineDone ? "bg-accent-fg" : "bg-outline-variant"
                )}
              />
            )}

            <span
              className={clx(
                "relative z-10 flex h-7 w-7 shrink-0 items-center justify-center rounded-full border-2 text-xs font-semibold",
                step.reached
                  ? "border-accent-fg bg-accent-fg text-surface"
                  : "border-outline-variant bg-surface text-surface-on-variant"
              )}
            >
              {step.reached ? <Check size={14} strokeWidth={3} /> : i + 1}
            </span>

            <div className="flex flex-col">
              <span
                className={clx(
                  "text-sm font-medium",
                  step.reached ? "text-surface-on" : "text-surface-on-variant"
                )}
              >
                {step.label}
              </span>
              {/* Date once reached; until then, the expected timing — the
                  next step's in accent so it reads as what's coming */}
              <span
                className={clx(
                  "text-xs",
                  !step.reached && i === current + 1
                    ? "text-accent-fg"
                    : "text-surface-on-variant"
                )}
              >
                {step.reached ? formatDate(step.date) : step.hint}
              </span>
            </div>
          </li>
        )
      })}
    </ol>
  )
}

export default OrderProgress
